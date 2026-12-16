# Restaurant management MVP

A responsive web app for a single restaurant. Guests order from their phone browser through a QR code; staff work with tables and orders according to their role.

## Approved scope

| Role | Scenarios |
| --- | --- |
| Guest | The QR code opens the menu for a specific table with categories, photos, prices and descriptions of available dishes. The guest builds a cart, sends an order, sees its contents, total, stage, ETA and delay, calls a waiter and asks for the bill. Sign-in is optional and does not change the available actions yet. Also: the cart is kept in the browser and restored after a reload; before sending, the guest is told that payment happens at the table; order, ETA and visit status refresh automatically; a waiter call has an optional reason and a visible "Waiter called at …" state with no repeats; a dish that becomes unavailable between adding and sending can be removed so the rest is sent; a rejected order shows a short explanation and **Order again**; the dish card shows portion, allergens and dietary tags (or states that the data is not provided); search by name; UA/EN switch; an optional order comment; when asking for the bill the guest can state cash or card. |
| Waiter | **My tables**, the order queue, and a list of orders ready to serve and open requests. Opens a visit on an assigned free table, creates an order in an open visit, accepts or rejects new ones, marks ready and served, handles requests, takes the test payment and closes the visit. Quickly marks a dish sold out and available again (stop list), and can enable a sound or vibration alert in the browser for a new order or call. |
| Administrator | The same service operations, all tables and orders, dining areas, QR codes, categories and dishes with a guest preview, waiter access, table assignments and visit teams. Additionally voids an eligible visit, cancels an accepted order and corrects a wrongly completed order. The menu also has English names and descriptions, portion, allergens and tags; the stop list is available to the administrator too. |

- One active visit per table. The first QR order for a free table creates a `PENDING` visit; accepting it opens the visit. Additional dishes are ordered separately within the same visit. A manual order is tied to an open, unpaid visit.
- Order stage, serving forecast and payment are independent. Staff set the serving ETA shown to the guest. The timeline shows time to serving and delay; staff record readiness.
- An open visit has a team and one lead. A table assignment persists between visits and adds even a free table to **My tables**.
- One bill and one always-successful test payment per visit. Once orders are fulfilled and paid, staff close the visit and free the table.
- Out of MVP: branches, analytics, inventory and a kitchen screen. Deferred: editing an open order, external push notifications, reservations, a graphical floor plan, bill splitting, dish modifiers and real payment. Also deferred: rating and feedback after a visit, reordering from visit history, and tips. **Order again** applies only to a cancelled order.

## Technology direction

- Next.js App Router, React, TypeScript, Tailwind CSS, shadcn/ui. Server side in Next.js.
- Local PostgreSQL, Prisma for migrations and data access, Better Auth for staff, Zod for server-side validation.
- Business logic for `orders`, `tables`, `menu`, `payments` lives outside handlers and UI. The server checks permissions and data.
- Staff screens refresh by short polling. So do the guest order and visit screens: about every 10 s while the tab is active, less often in the background, with an "Updated just now" label and an "Offline, retrying" banner. A dedicated real-time mechanism will be evaluated later. Deployment is not yet decided.
- New guest UX is recorded in the [data model](DATA_MODEL.md) (fields, stop-list log, idempotency, constraints) and the [page map](PAGES.md).

## Where to find details

| Need | Document |
| --- | --- |
| Entities, transitions, permissions, payment, indexes | [Data model](DATA_MODEL.md) |
| Routes, screens and actions by role | [Page map](PAGES.md) |
| Penpot, tokens, responsiveness, toasts and admin mockups | [MVP design](DESIGN_THEME.md) |

The guest has a visit overview with all orders, the total, and the bill and payment state; after the visit is closed it is read-only. Changing cart quantity, an invalid QR and a send failure each have their own screens. Administrator voiding of a visit has a mockup.

The MVP design is approved. There are separate Penpot Pages for Admin, Waiter and Guest. Dining-area management is part of the product; its screens are deferred in the mockups. Labels in Penpot and all documentation are in English.

## Open questions

**Who can see a visit.** `/t/[qrToken]/visit` is open to anyone with the table's static QR code. A guest session bound to the visit is deliberately not introduced in the MVP; the question stays open.

Also open: the technical email field for Better Auth when a waiter is created by name, deployment, and whether a separate real-time update is needed. Unapproved menu interface options are collected in the [menu proposals section](DESIGN_THEME.md#menu-proposals).
