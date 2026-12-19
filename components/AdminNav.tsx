"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ExternalLink, Inbox, LogOut, Settings2, Landmark } from "lucide-react";

const LIENS = [
  { href: "/admin", label: "Solicitudes", Icon: Inbox },
  { href: "/admin/contact", label: "Datos de contacto", Icon: Settings2 },
  { href: "/admin/paiement", label: "Pago", Icon: Landmark },
];

export default function AdminNav({ societe }: { societe: string }) {
  const pathname = usePathname();
  const router = useRouter();

  // La page de connexion partage ce layout mais n'affiche pas la navigation
  if (pathname === "/admin/login") return null;

  async function deconnexion() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[1180px] flex-wrap items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <div className="flex w-full min-w-0 flex-wrap items-center gap-x-6 gap-y-2 lg:w-auto">
          <span className="flex items-center gap-2.5">
            <span
              aria-hidden
              className="grid h-8 w-8 place-items-center rounded-[9px] bg-crimson font-display text-[15px] font-bold text-ivory"
            >
              I
            </span>
            <span className="font-display text-[16px] font-bold">
              {societe}
              <span className="ml-2 rounded-pill bg-amber-soft px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink/70">
                Administración
              </span>
            </span>
          </span>

          <nav className="flex w-full flex-wrap items-center gap-1 sm:w-auto">
            {LIENS.map(({ href, label, Icon }) => {
              const actif = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-2 rounded-pill px-2.5 py-2 text-[13.5px] font-medium transition-colors sm:px-3.5 ${
                    actif
                      ? "bg-crimson text-ivory"
                      : "text-ink/60 hover:bg-ivory hover:text-crimson"
                  }`}
                >
                  <Icon size={15} />
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2 rounded-pill px-3.5 py-2 text-[13.5px] font-medium text-ink/60 transition-colors hover:text-crimson"
          >
            Volver al sitio
            <ExternalLink size={14} />
          </Link>
          <button
            type="button"
            onClick={deconnexion}
            className="flex items-center gap-2 rounded-pill border border-line px-3.5 py-2 text-[13.5px] font-medium text-ink/70 transition-colors hover:border-red-300 hover:text-red-700"
          >
            <LogOut size={14} />
            Cerrar sesión
          </button>
        </div>
      </div>
    </header>
  );
}
