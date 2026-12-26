"use client";

import BrandLogo from "@/components/BrandLogo";
import { contactPhones } from "@/lib/contact";
import PhoneNumber from "@/components/PhoneNumber";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import type { Settings } from "@/lib/types";

const NAV = [
  { href: "/solutions/pret-personnel", label: "Préstamo personal" },
  { href: "/solutions/pret-professionnel", label: "Préstamo profesional" },
  { href: "/solutions/pret-immobilier", label: "Financiación hipotecaria" },
  { href: "/contact", label: "Contacto" },
];

export default function Header({ settings }: { settings: Settings }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`brand-edge sticky top-0 z-50 border-t-4 bg-paper/95 transition-shadow duration-300 ${
        scrolled
          ? "shadow-soft backdrop-blur-md"
          : ""
      }`}
    >
      <div className="container-page flex h-[72px] items-center justify-between gap-3">
        <Link
          href="/"
          className="flex items-center gap-2.5"
          onClick={() => setOpen(false)}
        >
          <BrandLogo name={settings.societe} />
        </Link>

        <nav className="hidden items-center gap-3 xl:flex 2xl:gap-5">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative text-[14px] font-medium text-ink/75 transition-colors hover:text-crimson"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 h-[2px] w-0 rounded-full bg-amber transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 xl:flex">
          <div className="grid gap-1">
            {contactPhones(settings.telephone).map((phone) => (
              <a key={phone.href}
                href={phone.href}
                className="flex shrink-0 items-center gap-2 whitespace-nowrap font-mono text-[13px] text-ink/70 transition-colors hover:text-crimson"
              >
                <Phone size={14} />
                <PhoneNumber value={phone.value} />
              </a>
            ))}
          </div>
          <Link href="/demande" className="btn-primary">
            Solicitar un préstamo
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-white xl:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-paper xl:hidden"
          >
            <div className="container-page flex flex-col gap-1 py-4">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 text-[15px] font-medium text-ink/80 transition-colors hover:bg-ivory hover:text-crimson"
                >
                  {item.label}
                </Link>
              ))}
              {contactPhones(settings.telephone).map((phone) => (
                <a key={phone.href}
                  href={phone.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 whitespace-nowrap rounded-xl px-3 py-3 font-mono text-[14px] font-medium text-crimson"
                >
                  <Phone size={16} />
                  <PhoneNumber value={phone.value} />
                </a>
              ))}
              <Link
                href="/demande"
                onClick={() => setOpen(false)}
                className="btn-primary mt-2 w-full"
              >
                Solicitar un préstamo
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
