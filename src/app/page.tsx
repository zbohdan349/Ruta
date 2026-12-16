import Link from "next/link";
import { ArrowRight, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return <main className="page">
    <div className="surface placeholder">
      <span className="eyebrow">Ruta · MVP skeleton</span>
      <h1>Restaurant app</h1>
      <p className="muted">Initial structure for the guest menu and the staff workspace. Data, sign-in and order actions will be connected in the next stage.</p>
      <div className="section-links">
        <Button asChild><Link href="/staff/tables">Workspace <ArrowRight size={18} /></Link></Button>
        <Button asChild variant="secondary"><Link href="/t/preview"><Utensils size={18} /> Guest preview</Link></Button>
      </div>
    </div>
  </main>;
}
