# MVP data model

A logical schema for PostgreSQL and Prisma. Common fields are `id` (UUID), `createdAt`, `updatedAt`, with exceptions for join tables and logs. Amounts are integer kopecks of UAH. The product scope is defined by the [brief](PRODUCT_BRIEF.md).

## Entities

| Entity | Fields |
| --- | --- |
| `StaffUser` | `id`, `name`, `username` (unique), `email?` (technical adapter field), `role` (`ADMIN`, `WAITER`), `isActive` |
| `DiningArea` | `id`, `name` (unique), `sortOrder`, `isActive` |
| `DiningTable` | `id`, `areaId`, `label`, `seats`, `isActive`, `sortOrder` |
| `TableWaiterAssignment` | `tableId`, `waiterId`, `assignedById`, `createdAt` |
| `TableQrCredential` | `id`, `tableId` (unique), `token` (unique), `rotatedAt` |
| `MenuCategory` | `id`, `name`, `nameEn?`, `description?`, `descriptionEn?`, `sortOrder`, `isActive` |
| `MenuItem` | `id`, `categoryId`, `name`, `nameEn?`, `description?`, `descriptionEn?`, `portionLabel?`, `priceKop`, `imageUrl?`, `isAvailable`, `sortOrder`, `allergens[]`, `dietaryTags[]`, `allergenInfoConfirmed` |
| `MenuItemAvailabilityEvent` | `id`, `menuItemId`, `isAvailable`, `changedById`, `createdAt` (immutable stop-list log) |
| `Visit` | `id`, `tableId`, `status` (`PENDING`, `OPEN`, `CLOSED`, `VOID`), `leadWaiterId?`, `openedAt?`, `openedById?`, `closedAt?`, `closedById?`, `voidReason?` |
| `VisitWaiter` | `visitId`, `waiterId`, `assignedAt`, `assignedById` |
| `VisitWaiterEvent` | `id`, `visitId`, `waiterId`, `action` (`ADDED`, `REMOVED`, `LEAD_SET`), `changedById`, `createdAt` |
| `Order` | `id`, `visitId`, `source` (`QR`, `STAFF`), `createdById?`, `status` (`NEW`, `ACCEPTED`, `READY`, `SERVED`, `CANCELLED`), `trackingTokenHash` (unique), `submittedAt`, `acceptedAt?`, `initialEstimatedServeAt?`, `estimatedServeAt?`, `delayNotedAt?`, `delayNote?`, `readyAt?`, `servedAt?`, `cancelledAt?`, `cancelledById?`, `comment?`, `guestCancelNote?`, `idempotencyKey?` (unique) |
| `OrderStatusEvent` | `id`, `orderId`, `fromStatus?`, `toStatus`, `reason?`, `changedById?`, `createdAt` |
| `OrderItem` | `id`, `orderId`, `menuItemId`, `nameSnapshot`, `nameEnSnapshot?`, `unitPriceKop`, `quantity` |
| `ServiceRequest` | `id`, `tableId`, `visitId?`, `type` (`CALL_WAITER`, `REQUEST_BILL`), `reason?` (`NEED_HELP`, `WATER`, `NAPKINS`; calls only), `paymentPreference?` (`CASH`, `CARD`; bills only), `status` (`OPEN`, `RESOLVED`), `resolvedById?`, `resolvedAt?` |
| `Payment` | `id`, `visitId` (unique), `amountKop`, `status` (`SUCCEEDED`), `method` (`TEST`), `paidAt`, `performedById` |

- `StaffUser` is aligned with the Better Auth adapter without duplicating credentials. The adapter manages passwords, sessions and sign-in checks. Deactivation blocks sign-in and new actions. How to fill the required email when signing in by login still has to be decided.
- At least one `DiningArea` with a unique name. `DiningTable.label` is unique within an area. Occupancy is derived from visit state. A table can be deactivated when there is no unfinished visit, and its history is kept.
- The server reads the current random QR token for reprinting. Rotation immediately invalidates the old QR code. A tracking token is issued for both `QR` and `STAFF` orders, stored as a hash, and grants read-only access to that specific order.
- An available menu item needs a name, a category, a non-negative price and a photo. A historical item can be hidden or made unavailable. `OrderItem` stores an immutable snapshot of the name (Ukrainian and, if present, English) and the server price at the time of sending.
- **Localization.** Ukrainian is the primary data language. The English `nameEn` and `descriptionEn` are optional; without them a guest using EN sees the Ukrainian value. The language is chosen in the guest's browser and is not stored on the server. Staff notes (`delayNote`, `guestCancelNote`) are not translated.
- **Allergens and tags.** `allergens` (the 14 EU allergens), `dietaryTags` (`VEGETARIAN`, `VEGAN`, `SPICY`), `portionLabel` (free text, for example "250 g"). An empty `allergens` without `allergenInfoConfirmed = true` means "data not provided" and is shown that way, not as "no allergens". An item can be published without these fields.
- **Stop list.** The administrator and the waiter quickly toggle `MenuItem.isAvailable`; every change writes a `MenuItemAvailabilityEvent`. Other menu fields are edited only by the administrator. An unavailable item is not shown in the guest menu to new visitors.
- **Comment and cancellation.** `Order.comment` is a single free-text field per order (up to 200 characters); it does not change the price and is visible to staff and the guest; it is not a dish modifier. `guestCancelNote` is an optional short explanation for the guest (up to 200 characters) on cancellation; the internal reason stays in `OrderStatusEvent.reason` and is not shown to the guest. **Order again** on the client repeats the contents of the cancelled order in the cart, and the server checks availability and prices again.
- **Idempotency.** The client sends an `idempotencyKey` (UUID) with the order. A retry with the same key, including **Try again** after a network failure, returns the already created order instead of a duplicate.
- A `ServiceRequest` belongs to a table; `visitId` is optional for a call before the first order. `REQUEST_BILL` requires `OPEN`. Staff mark a request resolved. For each table and type there can be only one `OPEN` request (a partial unique index): a repeat while a request is open does not create a new one but returns the existing one with its `createdAt`, which the guest sees as "Waiter called at …". `reason` is allowed only for `CALL_WAITER`, `paymentPreference` only for `REQUEST_BILL`; it is only a guest preference and the payment stays `TEST`. The server additionally rate-limits requests.
- `VisitWaiterEvent` and `OrderStatusEvent` are immutable. For the initial guest QR order the event author is absent.

## Visits and waiters

- A partial unique index guarantees one `PENDING` or `OPEN` visit per table. The first `QR/NEW` order creates a `PENDING` visit when there is no active visit. The first acceptance moves it to `OPEN`. If all orders are cancelled before acceptance, it becomes `VOID`.
- A manual `OPEN` immediately occupies an active free table. The administrator chooses the team and the lead. A waiter can open a table assigned to them and becomes the first member and the lead. A `STAFF` order starts as `NEW`; in a transaction check the role, item availability, that `visitId` belongs to the table, the `OPEN` state and the absence of a payment.
- An `OPEN` visit has at least one member and exactly one `leadWaiterId` from the team. A `PENDING` visit may be empty: at first acceptance the waiter automatically becomes the lead, or the administrator first picks a team. An existing team is not changed automatically.
- The administrator changes the team of `PENDING` and `OPEN` visits, including replacing the lead when they are removed. Check and change the activity and `WAITER` role, the members, the lead and the log atomically. Before deactivating a waiter, remove them from these teams and assign a replacement if needed.
- **My tables** = active tables with the waiter's `TableWaiterAssignment` or with their participation in an active visit. The administrator changes table assignments. An assignment persists between visits, does not reassign the current team and does not restrict visibility or permitted actions on orders and requests for other staff.

## Orders and ETA

| Transition | Condition |
| --- | --- |
| `NEW → ACCEPTED → READY → SERVED` | Both staff roles. On acceptance set a future ETA and write it to `initialEstimatedServeAt` and `estimatedServeAt`. On ready and served write `readyAt` and `servedAt`. |
| `NEW → CANCELLED` | Both roles. |
| `ACCEPTED/READY → CANCELLED` | Administrator, with a reason. |
| `SERVED → READY` / `CANCELLED → NEW` | Administrator, `OPEN` without a payment, a reason is required. In the first case set a new ETA; in the second check that the items still exist. If they do not, create a new order. Reopening keeps the historical `servedAt` and `cancelledAt` and does not create a new charge. |

Every transition is written to `OrderStatusEvent`; the current state is defined by `status`. For `ACCEPTED` and `READY` the time progress is `(now − acceptedAt) / (estimatedServeAt − acceptedAt)`, clamped to 0–100%. Show the serving ETA and the minutes to it or over plan. The timeline does not change the stage. The server records `delayNotedAt` on the first overrun of an unserved order or when the ETA is moved later. Active staff can update the ETA and `delayNote`, keeping the initial forecast and the delay mark.

## Payment, closure and validation

- The bill = the sum of `unitPriceKop × quantity` for `ACCEPTED`, `READY`, `SERVED`. Staff take the payment after a bill request in `OPEN`, when all orders are `SERVED` or `CANCELLED`, at least one is `SERVED` and the sum is positive. Record the amount and the single `TEST/SUCCEEDED` payment in one transaction. A repeated request does not duplicate the payment, and after payment the visit no longer accepts orders.
- After payment staff close the visit, resolve open requests and free the table. The administrator voids an unpaid visit after cancelling active orders, if none has been served. An empty visit can be voided immediately with a reason. `CLOSED` and `VOID` are irreversible and keep the history.
- The server checks the staff role and activity, the QR code, table and menu activity, and quantities and prices from the database. It rate-limits QR requests. The client does not change the stage and sees only their own order by token.
- Sending an order is atomic. If an item became unavailable after being added to the cart, the server does not create the order but returns an error with the list of `menuItemId` for the unavailable items; the guest removes them and sends the rest. The guest cart is kept only in the browser, tied to the table token, and cleared after a successful send or QR rotation; prices in it are indicative, the final ones come from the database.

## Indexes and constraints

- `DiningTable(areaId, label)` is unique; `TableQrCredential(token)` and `Order(trackingTokenHash)` are unique.
- `TableWaiterAssignment(tableId, waiterId)` is unique. `TableWaiterAssignment(waiterId, tableId)` serves "My tables".
- `Visit(tableId)` is unique only for the statuses `PENDING`, `OPEN`; `Visit(tableId, createdAt)` serves history.
- `Order(visitId, status, submittedAt)` serves active orders; `Order(status, estimatedServeAt)` serves the serving queue and overdue forecasts; `ServiceRequest(tableId, status)` and `ServiceRequest(visitId, status)` serve unresolved calls.
- `Visit(leadWaiterId, status)` and `VisitWaiter(waiterId, visitId)` serve a waiter's active visits; the unique pair `VisitWaiter(visitId, waiterId)` and the index `VisitWaiterEvent(visitId, createdAt)` serve team composition and change history.
- `ServiceRequest(tableId, type)` is unique only for the `OPEN` status; `Order(idempotencyKey)` is unique; `MenuItemAvailabilityEvent(menuItemId, createdAt)` serves stop-list history. `Order.comment` and `guestCancelNote` are no longer than 200 characters.
- `Payment(visitId)` is unique. `priceKop`, `unitPriceKop` and `amountKop` are non-negative; `quantity` and `seats` are positive.
- Deleting a table, menu item, user or area must not cascade-delete historical visits, orders and payments.
