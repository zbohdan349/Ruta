import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/placeholder-page";

export const metadata: Metadata = { title: "Menu" };
export default function GuestMenu() {
  return <main className="page"><PlaceholderPage title="Table menu" description="Categories, dishes, the cart and the waiter call will appear here. The QR token will be verified by the server." backHref="/" backLabel="Home" /></main>;
}
