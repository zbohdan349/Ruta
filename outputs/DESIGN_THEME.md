# Ruta theme

A light theme for guests and staff. A pink background, white surfaces, coral accents, dark text. Staff lists are denser. "Ruta" is a working name.

## Penpot

- [Style foundations](https://design.penpot.app/?screen=workspace&team-id=91105550-651e-80c4-8009-1232e2956b51&file-id=5069b22d-64de-8125-8009-123317717cb8&page-id=f4f581ac-3722-8046-8009-1247e41c1122&layout=layers): palette, fonts, components, Lucide, filters and toasts.
- [Admin](https://design.penpot.app/?screen=workspace&team-id=91105550-651e-80c4-8009-1232e2956b51&file-id=5069b22d-64de-8125-8009-123317717cb8&page-id=f4f581ac-3722-8046-8009-12503ad67e89&layout=layers): tables, visits, orders, staff access and menu.
- [Waiter](https://design.penpot.app/?screen=workspace&team-id=91105550-651e-80c4-8009-1232e2956b51&file-id=5069b22d-64de-8125-8009-123317717cb8&page-id=13ff8f25-9491-808e-8009-14a887059d6c&layout=layers): My tables, orders and requests.
- [Guest](https://design.penpot.app/?screen=workspace&team-id=91105550-651e-80c4-8009-1232e2956b51&file-id=5069b22d-64de-8125-8009-123317717cb8&page-id=13ff8f25-9491-808e-8009-14b8cc3fbf53&layout=layers): QR menu, categories, price filter, cart, status, call and bill.

One Page per role, with English labels. Scenario steps run in a single horizontal row from left to right, with desktop and mobile side by side. One entry point per scenario; success is shown by a toast. Keep visit, table, order and menu data consistent across related screens. Guest additionally has the screens "Your visit" (before the bill, bill requested, paid and closed), "QR · Invalid code", "Cart · Order not sent" and a quantity step in the cart. Admin has "11 · Void visit" (desktop and mobile), with the cancelling action highlighted in dark red. For Guest the category and filter mockups are kept; whether their prototype transitions work is not confirmed.

## Tokens

In code these tokens live as CSS variables and Tailwind theme colors in `src/app/globals.css`; keep that file and this table in sync.

| Token | Value | Use |
| --- | --- | --- |
| `background` | `#FCE9E8` | The main page background. |
| `surface` | `#FFFFFF` | Cards, forms, navigation. |
| `surface-soft` | `#FFF8F7` | Nested blocks, the backing under filters. |
| `primary` | `#F49B9F` | Main buttons, active elements, soft accents. Button text is dark. |
| `primary-strong` | `#8E4A54` | Text links and accents on a light background. |
| `text` | `#242126` | Body text and text on a coral button. |
| `text-muted` | `#6B5D62` | Captions and helper text. |
| `border` | `#E9D8D8` | Decorative dividers and card outlines. |
| `border-control` | `#9A858B` | Outlines of fields, filters and checkboxes; contrast 3.44:1 on white (WCAG 1.4.11). |
| `info-bg` / `info-text` | `#EAF2FB` / `#1F5F9E` | The "Accepted" status and the informational toast; distinct from an error. |
| `success-bg` / `success-text` | `#E2F3EA` / `#275D42` | Paid, served, done. |
| `warning-bg` / `warning-text` | `#FFF0DA` / `#75501C` | A new order, waiting for confirmation. |
| `danger-bg` / `danger-text` | `#FBE5E6` / `#8C3039` | Cancellation, error, invalid QR. |
| `delay-bg` / `delay-text` | `#FBE5E6` / `#8C3039` | An overdue serving forecast; the label "Delayed" is always shown beside it. |
| `occupied-bg` / `occupied-text` / `occupied-accent` | `#F6CDD5` / `#7D3445` / `#B85E73` | An occupied table and its counter. |
| `unavailable-bg` / `unavailable-text` | `#E8E8EC` / `#4E4B52` | A table the administrator made unavailable. |

- **Inter**, with a system sans-serif fallback; the product is localized in Ukrainian by default. Heading 28/34 px on phone, 32/40 px on desktop; card 18/24, body 16/24, caption 14/20. Price is semibold, from 16 px. The size scale in Penpot: 12 (reference captions only), 14, 16, 18, 24, 28 (phone heading only), 32, 40; do not use other sizes. In Penpot these sizes and the 8/16/24/32 radii are exposed as the `ruta` token set.
- Spacing step is 4 px; cards 16–20, sections 24–32. Typical radii are 24 px for large cards and 16 px for fields and buttons; chips are fully rounded. A soft shadow for raised surfaces.
- [Lucide](https://lucide.dev/icons), `lucide-react` in code, 24 px with a 2 px stroke. Menu `Utensils`, cart `ShoppingCart`, call `Bell`, bill `ReceiptText`, success `CircleCheck`, add `Plus`. Critical icons have a label. Tap target from 44 × 44 px. Body text contrast from 4.5:1; dark text on coral; statuses carry text labels.
- A photo on every guest card: 4:3 and `cover` recommended, comparable light and scale, the important part in the center. Name, description, price, availability and action read separately from the photo. In the staff list a hidden item without a photo gets a neutral placeholder.

## Responsiveness and navigation

| Width | Guest | Staff |
| --- | --- | --- |
| Up to 639 px | One column of dishes, horizontal categories, a pinned cart with the total. | Lists become labelled cards. The administrator has a top bar and bottom navigation `Tables`, `Orders`, `Menu`, `Waiters`; forms have their own back and actions. |
| 640–1023 px | Two columns, the cart in a panel. | Two columns or a compact list, a side menu with icons and labels. |
| From 1024 px | Up to three columns of compact cards, content width limited, the cart may sit on the right. | Permanent side navigation and a separate table details page. |

The admin sidebar **RUTA** is dark, 220 px, with a coral active item. A nested screen keeps the active section and the back button; a dialog dims the sidebar. An avatar or initials on the right open the name, role, **Settings** and **Log out**. Navigation depends on the role. Main actions need no horizontal scrolling.

Filters from the [screen map](PAGES.md) show active conditions as chips that can be removed individually, with a reset for all. Additional filters open on a phone as a vertical panel with apply and reset actions, on a tablet in two columns, and on desktop in one row.

## States and toasts

A skeleton with fixed photo proportions while loading. For an empty state or an error: a short explanation and the next action. An invalid QR is shown without technical tokens. During a request the button is disabled and the result is reported in text. New orders and calls have a status and a counter.

`Toast/Success`, `Toast/Error`, `Toast/Warning`, `Toast/Info`: an icon, a short title, one explanation, a 44 × 44 px close button. Desktop: top right; mobile: above the bottom navigation. One toast at a time, the rest queued. Success and info disappear after 5 seconds, the others stay until closed. Add an action to an error where needed.

Dark mode and the financial screens from the reference are not specified for the MVP.

## Guest UX additions: screens and states to design

Approved in the [brief](PRODUCT_BRIEF.md) and the [page map](PAGES.md). **Drawn in Penpot (2026-12-16), guest mobile (desktop below):** on page 03, the section "07 · New in MVP: guest experience" (menu with language, search and allergens; a cart with "Cart restored", a comment and a payment note; the unavailable-dish state; tracking with "Updated just now" and "Offline, retrying"; a cancelled order with an explanation and **Order again**; the call reason choice; the "Waiter called at 14:36" state; the `Cash`/`Card` choice when asking for the bill). On page 01: "Stop list / mobile", "Edit dish · Translations and allergens / desktop", and the **Sound alerts** switch in the profile menu. **Also drawn:** guest desktop (menu, the unavailable-dish cart and the restored cart, tracking with update, offline and cancellation, and the call-reason and payment dialogs), "Stop list / desktop" and the mobile dish form for the admin, and on page 02 "Stop list / mobile", "Account menu / overlay" with sound, "Guest request · Reason Water" and "Bill request · Cash". **Not yet drawn:** the "Waiter called" state on desktop, the waiter's desktop stop list, the new states on tablet, and a UA variant of the screens. Prototype transitions have been added for only some of the new screens.

- **Menu:** a UA/EN switch in the header; a search field; on the dish card the portion, tag chips (`Vegetarian`, `Vegan`, `Spicy`) and a line of allergens or "Allergen info not provided".
- **Cart:** a "Cart restored" label; the line "The waiter confirms your order. You pay at the table"; a comment field (up to 200 characters); a "Some dishes are unavailable" state with the actions **Remove unavailable** and **Send the rest**.
- **Tracking:** an "Updated just now" label and an "Offline, retrying" banner; a cancelled order with an explanation and **Order again**.
- **Call and bill:** a reason choice (`Need help`, `Water`, `Napkins`); a disabled "Waiter called at 14:36" state; a `Cash` or `Card` choice when asking for the bill.
- **Staff:** a stop-list page with a per-row switch (both roles); a sound-alert switch in the profile menu; English fields, portion, allergens and tags in the dish form, reflected in the client preview; the call reason and payment preference in requests.
- Tokens: add warning states for "unavailable" and "offline" from the existing `warning-*` where needed, without introducing new colors without approval.

## Administrator design

Routes are in the [page map](PAGES.md). Data and QR codes in the mockups are demonstration values; a working QR is generated from the current token.

- **Tables.** The same data in the grid and the table. Summary: total, free, waiting, occupied, unavailable. Occupied tables have a coral stripe and a pink chip, unavailable ones a neutral gray accent. A card or row opens the details. Number, area, seats and activity are edited in one form. Creation generates a QR code. The details have a separate QR block with copy, download, print and rotation confirmation.
- **Table assignment.** The grid and the table show avatars and names of the assigned. **Assign** adds a team, **Manage** changes or removes an assignment. The **Table assignment** block is available even before a visit opens. The visit team is edited separately.
- **Visit.** A shared desktop/mobile order: title or number, state, payment for an open visit, table and area, time if present, the team or an explanation, and an action. **Available** belongs to the table heading. **No active visit** offers **Open visit**, **Pending** without a team offers **Assign waiters**, **Open** shows avatars, the lead's full name, the number of waiters and **Manage waiters**. The compact card in the form and in the jump from a notification keeps the same order. Reference example: #V-024, Table 12, Terrace, Emma Wilson (Lead), Alex Brown.
- **Team.** One modal for manual opening and editing. The lists **On this visit** and **Available waiters** sit side by side on desktop; on mobile the team comes first. **Add**, **Remove**, **Make lead**, **Save team**. An open visit needs a team and a lead.
- **Orders.** The visit details show orders and their dishes. The manual order form has a non-editable **Order for** with the visit and table; if the visit closed, return to the table. The queue and mobile cards show stage, time to serving, delay and payment separately. **Update ETA** takes a time and an explanation. **Reopen order** shows the current and target states, the reason, the required ETA and the consequence for the queue. **Close visit** after payment, **Void visit** by the voiding rules.
- **Waiter access.** The automatic login and temporary password are shown once after creation. A reset generates a new temporary password. A suggestion to change the password at first sign-in is part of the mockup.
- **Menu.** The client preview is to the right of the form on desktop and below it on mobile. It uses the same photo and text as the guest card. A successful save shows a toast.
- **Notifications concept.** A bell with a counter, a right-hand panel on desktop, a separate screen on mobile. Examples: a new QR order, a call, a bill, a delay. A jump leads to the specific order, and back leads to notifications. A standalone notification center remains a concept.

## Menu proposals

The approved CRUD and the client preview are described in the [page map](PAGES.md) and the [administrator section](#administrator-design).

- Proposed: a category filter in the admin list, a dish count in the category row, and cropping photos to 4:3. A hidden category removes all its dishes from the guest menu; the order of categories and dishes is changed from the list. An unavailable dish in the preview has a text label and a disabled add action.
- Preview variants: **Card / In menu** on desktop and **Edit / Preview** on mobile, keeping unsaved changes and keeping the buttons at the bottom reachable. The current mobile mockup places the preview below the form.
- A save variant: **Save as unavailable** and **Save and make available**, a toast and a return to the list with the new item visible. A save error keeps the entered data; hints appear next to the relevant fields.
