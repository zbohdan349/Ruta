import { notFound } from "next/navigation";
import { PlaceholderPage } from "@/components/placeholder-page";

type Screen = { title: string; description: string; backHref?: string };

function screenFor(slug: string[]): Screen | null {
  const [section, id, action] = slug;
  if (section === "tables") {
    if (!id) return { title: "Tables", description: "Table grid, states, search, filters and waiter assignment." };
    if (action === "orders" && slug[3] === "new") return { title: "New order", description: "Manual order for an open unpaid visit.", backHref: `/staff/tables/${id}` };
    if (!action) return { title: "Table and visit", description: "Table details, team, orders, requests, bill and QR.", backHref: "/staff/tables" };
  }
  if (section === "orders") {
    if (!id) return { title: "Orders", description: "Queue with stages, ETA, delays and a separate payment state." };
    if (action === "reopen" && slug.length === 3) return { title: "Reopen order", description: "Admin action with a reason and a new ETA, following the transition rules.", backHref: `/staff/orders/${id}` };
    if (!action) return { title: "Order details", description: "Items, stage, ETA, timeline and action history.", backHref: "/staff/orders" };
  }
  if (section === "requests" && slug.length === 1) return { title: "Requests and ready orders", description: "Waiter worklist for serving, calls and bills.", backHref: "/staff/tables" };
  if (section === "menu") {
    if (!id) return { title: "Menu", description: "Categories and dishes, availability, order and guest preview." };
    if (id === "categories" && !action) return { title: "Categories", description: "Create, edit, hide and reorder categories.", backHref: "/staff/menu" };
    if (id === "items" && action && slug.length === 3) return { title: action === "new" ? "New dish" : "Edit dish", description: "Dish form with a live guest preview.", backHref: "/staff/menu" };
  }
  if (section === "areas") {
    if (!id) return { title: "Restaurant areas", description: "Manage areas and tables without a graphical floor plan." };
    if (id === "tables" && action && slug[3] === "qr" && slug.length === 4) return { title: "Table QR", description: "Print and rotate the QR code for a table.", backHref: `/staff/tables/${action}` };
  }
  if (section === "users" && slug.length === 1) return { title: "Staff", description: "Waiters, access, status and assignments.", backHref: "/staff/tables" };
  return null;
}

export default async function StaffScreen({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const screen = screenFor(slug);
  if (!screen) notFound();
  return <PlaceholderPage {...screen} />;
}
