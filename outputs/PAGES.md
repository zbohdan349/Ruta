# MVP routes and screens

Next.js App Router routes are indicative. Invariants and transition permissions are in the [data model](DATA_MODEL.md).

## Guest

| Route | Screen |
| --- | --- |
| `/t/[qrToken]` | The menu for a specific table without sign-in: categories, available dishes with photos, prices, a cart with quantities and a total, sending, and calling a waiter even before ordering. An invalid QR code or a deactivated table shows an error. |
| `/t/[qrToken]/visit` | Visit overview: all orders with their stage, the total excluding cancelled orders, and payment status. Actions: ask for the bill (the button is disabled after the request) and order more. After payment and visit closure it is read-only: no waiter call and no actions. Each order links to its receipt. |
| `/t/[qrToken]/order/[trackingToken]` | Order number, stage, dishes and total, ETA, a timeline to serving, minutes remaining or over plan, a delay explanation and the next step. For an open visit: order more, call a waiter, ask for the bill. |

**Guest UX additions** (schema changes are in the [data model](DATA_MODEL.md)):

- **Language.** A UA/EN switch in the header; the choice is stored in the browser. Where an English menu text is missing, the menu shows the Ukrainian one.
- **Cart.** Stored in the browser by table token, restored after a reload with a "Cart restored" label, and cleared after sending or QR rotation. Before **Place order** there is one line: the waiter confirms the order, and payment is at the table. An optional order comment of up to 200 characters.
- **Menu.** Search by name together with categories and the price filter. The dish card shows portion, tags and allergens; if the data is not provided, it says so. An unavailable dish is not shown to new visitors.
- **A dish became unavailable.** Sending does not create the order; it shows which items are unavailable, with **Remove unavailable** and **Send the rest** buttons.
- **Tracking.** The order and visit screens poll the server (about every 10 s in an active tab), show "Updated just now" and, when the connection is lost, "Offline, retrying".
- **Waiter call.** An optional reason (`Need help`, `Water`, `Napkins`). While the request is open the button is disabled and shows "Waiter called at 14:36"; a repeat does not create a new request.
- **Bill.** When asking, the guest can state `Cash` or `Card` (a preference; payment stays a test payment); after the request the button is disabled.
- **Cancelled order.** Shows a short explanation if staff provided one, and an **Order again** button that fills the cart with the same items; the server rejects unavailable items by the rule above.
- **Resending.** **Try again** uses the same idempotency key and does not create a duplicate.

Table validation and the cart are menu states. A dish quantity changes in `−` / `+` steps; `−` at quantity 1 removes the dish. A failed send keeps the cart and shows an error with a **Try again** button. An invalid QR is a separate screen without a menu or a call, advising to scan the code again or contact staff. Once an order is ready, delay is no longer counted. After sending, the receipt of that order opens; after the visit closes it is read-only. A call and a bill request are confirmed by toasts, and the server limits repeats. The menu mockup also shows the `Under 100 UAH` price filter and empty results.

## Staff

Apart from sign-in, `/staff/*` requires authentication. The server checks permissions for every action. Queues, tables and requests refresh by short polling. A notification switch in the profile menu turns on a sound or vibration alert for a new order or call while the page is open; the user must enable it with a gesture because of browser restrictions, and the setting is stored in the browser. `/staff` leads to `/staff/tables`.

| Route | Role | Screen |
| --- | --- | --- |
| `/staff/login` | Guest | Staff sign-in through Better Auth. |
| `/staff/tables` | Both | Grid and table of tables, search by number, area, availability, new orders, open calls, sorting, chips and reset. Counters for four states. The administrator manages tables and assignments. The waiter sees **My tables** without a switch to all tables. |
| `/staff/tables/[tableId]` | Both | Table state, current and closed visits, the team with avatars and the lead, orders with contents and ETA, calls, the bill request, total, payment and QR. Visits are opened, closed and, by the rules, voided here. The administrator manages table assignments and the visit team separately, including during opening. |
| `/staff/tables/[tableId]/orders/new` | Both | A manual `NEW` order in a specific open, unpaid visit. Table and visit context, items, quantity, total. Without a visit, show **Open visit**. |
| `/staff/requests` | Waiter | Ready orders and open requests; the call reason and payment preference are shown in the request. Readiness leads to the order, a call to **Resolve request**, and a bill to the visit's bill. Return to **My tables**. Records stay until served or handled. |
| `/staff/orders` | Both | A queue with send time, table, stage, ETA, delay and separate payment. Search by order or table, filters by stage, delay and time, sorting by need for action, time or ETA, chips. ETA update and a jump to the visit. |
| `/staff/orders/[orderId]` | Both | Dishes, stage, ETA, timeline and history. Actions **Accept**, **Reject**, **Mark ready**, **Mark served**; for the administrator also **Cancel order** and **Reopen order** in an allowed state. |
| `/staff/orders/[orderId]/reopen` | Admin | One order, its table and visit, current and target stages, the reason, a new ETA for a submitted order, and an explanation of the consequences for the queue, history and total. |
| `/staff/menu` | Admin | Categories and dishes, search, availability filter, order, photo or a neutral placeholder, price, state and links to forms. |
| `/staff/menu/availability` | Both | Stop list: a list of dishes with search and one **Available** / **Sold out** switch per row, without opening a form. Every change is logged. A waiter changes nothing else in the menu. |
| `/staff/menu/items/new`, `/staff/menu/items/[itemId]` | Admin | One form: name, category, price, description, photo and availability; English name and description, portion, allergens (14), tags and confirmation that the allergen list is complete. A live client preview from the current values; published after saving. Without a photo it can be saved hidden. Removing from the menu is confirmed and keeps historical orders. |
| `/staff/menu/categories` | Admin | Create, edit, hide and reorder. Move dishes before deleting. |
| `/staff/areas` | Admin | Areas and tables: create, edit, deactivate. A graphical floor plan is out of MVP; the area screens in Penpot are deferred. |
| `/staff/areas/tables/[tableId]/qr` | Admin | QR for printing and rotation, with a warning that the old code becomes invalid. |
| `/staff/users` | Admin | List, search and status. Name, an automatic unique login and temporary password, editing, password reset, deactivation and restoration. Update active visit teams before deactivating. |
