import Link from "next/link";
import { Bell, BookOpen, ClipboardList, LayoutGrid, MapPinned, Users } from "lucide-react";

const navigation = [
  { href: "/staff/tables", label: "Tables", icon: LayoutGrid },
  { href: "/staff/orders", label: "Orders", icon: ClipboardList },
  { href: "/staff/requests", label: "Requests", icon: Bell },
  { href: "/staff/menu", label: "Menu", icon: BookOpen },
  { href: "/staff/areas", label: "Areas", icon: MapPinned },
  { href: "/staff/users", label: "Staff", icon: Users },
];

export default function StaffWorkspaceLayout({ children }: { children: React.ReactNode }) {
  return <div className="staff-shell">
    <aside className="staff-sidebar">
      <Link href="/" className="staff-brand">RUTA</Link>
      <nav className="staff-nav" aria-label="Staff sections">
        {navigation.map(({ href, label, icon: Icon }) => <Link key={href} href={href} className="staff-link"><Icon size={20} aria-hidden="true" />{label}</Link>)}
      </nav>
    </aside>
    <main className="staff-main page">{children}</main>
  </div>;
}
