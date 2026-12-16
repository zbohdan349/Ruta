import Link from "next/link";
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Staff sign-in" };
export default function StaffLogin() {
  return <main className="page"><section className="surface placeholder">
    <span className="eyebrow">Ruta · staff</span>
    <h1>Staff sign-in</h1>
    <p className="muted">The sign-in form will be connected after Better Auth and staff accounts are set up.</p>
    <Button asChild variant="secondary"><Link href="/">Home</Link></Button>
  </section></main>;
}
