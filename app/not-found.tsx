import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="grid-paper flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <p className="font-mono text-[13px] uppercase tracking-[0.2em] text-crimson">
        Fehler 404
      </p>
      <h1 className="mt-4 max-w-[18ch] text-[36px] font-bold leading-[1.1] sm:text-[46px]">
        Diese Seite wurde nicht gefunden.
      </h1>
      <p className="mt-5 max-w-[44ch] text-[15.5px] leading-relaxed text-ink/60">
        Der Link ist möglicherweise veraltet. Rufen Sie die Startseite auf oder stellen Sie direkt Ihren Kreditantrag.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">
          <ArrowLeft size={16} />
          Zur Startseite
        </Link>
        <Link href="/demande" className="btn-ghost">
          Kreditantrag stellen
        </Link>
      </div>
    </main>
  );
}
