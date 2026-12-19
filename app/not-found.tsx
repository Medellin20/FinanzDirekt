import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="grid-paper flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <p className="font-mono text-[13px] uppercase tracking-[0.2em] text-crimson">
        Error 404
      </p>
      <h1 className="mt-4 max-w-[18ch] text-[36px] font-bold leading-[1.1] sm:text-[46px]">
        Página no encontrada.
      </h1>
      <p className="mt-5 max-w-[44ch] text-[15.5px] leading-relaxed text-ink/60">
        Es posible que el enlace haya caducado. Vuelve al inicio o solicita tu préstamo.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">
          <ArrowLeft size={16} />
          Volver al inicio
        </Link>
        <Link href="/demande" className="btn-ghost">
          Solicitar un préstamo
        </Link>
      </div>
    </main>
  );
}
