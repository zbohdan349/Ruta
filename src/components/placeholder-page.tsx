import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PlaceholderPage({ title, description, backHref, backLabel = "Back" }: { title: string; description: string; backHref?: string; backLabel?: string }) {
  return <section className="surface placeholder">
    <span className="eyebrow">Screen structure</span>
    <h1>{title}</h1>
    <p className="muted">{description}</p>
    <p className="muted">For now this is a route and a placeholder for the future interface. Server data and actions are not connected yet.</p>
    {backHref && <div className="section-links"><Button asChild variant="secondary"><Link href={backHref}><ArrowLeft size={18} /> {backLabel}</Link></Button></div>}
  </section>;
}
