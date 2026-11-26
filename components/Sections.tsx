"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  FileCheck2,
  Gauge,
  Pause,
  Play,
  ShieldCheck,
  Star,
} from "lucide-react";
import Reveal from "./Reveal";
import Simulateur from "./Simulateur";
import { ETAPES, FAQ, SOLUTIONS, TEMOIGNAGES } from "@/lib/content";
import type { Settings } from "@/lib/types";

/* ------------------------------------------------------------------ Hero */

export function Hero({ settings }: { settings: Settings }) {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.09 } },
  };
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section className="hero-surface relative overflow-hidden">
      <div aria-hidden className="hero-light pointer-events-none absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 border-l border-amber/15 bg-crimson/10 lg:block" />
      <div className="container-page relative grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16 lg:py-20">
        <motion.div variants={container} initial={reduce ? false : "hidden"} animate="show">
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 border-l-2 border-amber pl-3 font-mono text-[11.5px] font-semibold uppercase tracking-[0.14em] text-amber"
          >
            Vorläufige Rückmeldung am selben Tag
          </motion.p>

          <motion.h1
            variants={item}
            className="editorial-heading mt-5 max-w-[13ch] text-[clamp(2.75rem,7vw,5.5rem)] font-normal leading-[0.98] text-ivory"
          >
            Finanzierung für Ihr Vorhaben.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-[48ch] text-[16px] leading-relaxed text-ivory/80"
          >
            {settings.societe} vergleicht die Angebote seiner Finanzierungspartner. Sie sehen Monatsrate, Gesamtkosten und Laufzeit bereits vor der Antragstellung.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap gap-3">
            <Link href="/demande" className="btn-accent">
              Kreditantrag stellen
              <ArrowRight size={17} />
            </Link>
            <Link href="#solutions" className="btn border border-ivory/35 text-ivory hover:border-amber hover:text-amber">
              Finanzierungen ansehen
            </Link>
          </motion.div>

          <motion.dl
            variants={item}
            className="mt-9 grid max-w-lg grid-cols-3 gap-3 border-t border-ivory/20 pt-6 sm:gap-6"
          >
            {[
              { k: "72 h", v: "bis zur Veranlassung der Auszahlung" },
              { k: "3 Nachweise", v: "für die Antragstellung" },
              { k: "Online", v: "Kreditantrag für Deutschland" },
            ].map((s) => (
              <div key={s.k}>
                <dt className="font-display text-[clamp(0.95rem,3vw,1.35rem)] font-bold text-amber">
                  {s.k}
                </dt>
                <dd className="mt-1 text-[12px] leading-snug text-ivory/75">
                  {s.v}
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 32, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <Simulateur settings={settings} />
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Atouts */

const ATOUTS = [
  {
    Icon: Gauge,
    titre: "Schnelle Rückmeldung",
    texte:
      "Wir prüfen Ihren Antrag noch am selben Tag und informieren Sie über den Stand.",
  },
  {
    Icon: ShieldCheck,
    titre: "Individuelle Konditionen",
    texte:
      "Wir holen Angebote unserer Partner ein, um einen zu Ihrem Vorhaben passenden Zinssatz zu finden.",
  },
  {
    Icon: FileCheck2,
    titre: "Übersichtliche Kosten",
    texte:
      "Sie sehen den festen Zinssatz, die feste Monatsrate und die Gesamtkosten. Nach Vertragsabschluss kommen keine weiteren Gebühren hinzu.",
  },
];

export function Atouts() {
  return (
    <section className="container-page py-20 lg:py-24">
      <Reveal>
        <p className="eyebrow">Ihre Vorteile</p>
        <h2 className="mt-3 max-w-[18ch] text-[32px] font-bold leading-[1.1] sm:text-[40px]">
          Kreditvermittlung mit transparenten Konditionen.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {ATOUTS.map((a, i) => (
          <Reveal key={a.titre} delay={i * 0.09}>
            <div className="group h-full rounded-card border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-crimson/30 hover:shadow-lift">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ivory text-crimson transition-colors duration-300 group-hover:bg-crimson group-hover:text-ivory">
                <a.Icon size={21} />
              </span>
              <h3 className="mt-6 text-[19px] font-bold">{a.titre}</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-ink/65">
                {a.texte}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Étapes */

export function Etapes() {
  return (
    <section className="border-y border-line bg-white/85 py-20 backdrop-blur-[2px] lg:py-24">
      <div className="container-page grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <p className="eyebrow">Ablauf</p>
          <h2 className="mt-3 text-[32px] font-bold leading-[1.1] sm:text-[40px]">
            In vier Schritten zur Finanzierung
          </h2>
          <p className="mt-5 max-w-[40ch] text-[15.5px] leading-relaxed text-ink/65">
            Sie sehen den aktuellen Stand im Antragsbereich und werden bei Änderungen per E-Mail informiert.
          </p>
          <Link href="/demande" className="btn-primary mt-8">
            Jetzt starten
            <ArrowRight size={17} />
          </Link>
        </Reveal>

        <ol className="relative">
          <span
            aria-hidden
            className="absolute left-[27px] top-2 h-[calc(100%-2rem)] w-px bg-line"
          />
          {ETAPES.map((e, i) => (
            <Reveal key={e.titre} delay={i * 0.08}>
              <li className="relative flex gap-6 pb-9 last:pb-0">
                <span className="z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-line bg-paper font-mono text-[15px] font-semibold text-crimson">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="pt-2">
                  <h3 className="text-[18px] font-bold">{e.titre}</h3>
                  <p className="mt-2 max-w-[52ch] text-[14.5px] leading-relaxed text-ink/65">
                    {e.texte}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Solutions */

export function Solutions() {
  return (
    <section id="solutions" className="container-page scroll-mt-24 py-16 lg:py-20">
      <Reveal>
        <p className="eyebrow">Unsere Finanzierungen</p>
        <h2 className="editorial-heading mt-3 max-w-[24ch] text-[38px] font-normal leading-[1.04] sm:text-[52px]">
          Drei Kreditarten und eine Anlaufstelle.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {SOLUTIONS.map((s, i) => (
          <Reveal key={s.slug} delay={i * 0.09}>
            <Link
              href={`/solutions/${s.slug}`}
              className="group flex h-full flex-col rounded-card border border-line border-t-4 border-t-crimson bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="min-w-0 text-[21px] font-bold hyphens-auto [overflow-wrap:anywhere]">{s.titre}</h3>
                <ArrowUpRight
                  size={20}
                  className="mt-1 shrink-0 text-ink/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-crimson"
                />
              </div>
              <p className="mt-3 text-[14.5px] leading-relaxed text-ink/65">
                {s.resume}
              </p>
              <p className="mt-auto pt-6 text-[13px] font-semibold text-crimson">{s.montant}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Témoignages */

export function Temoignages() {
  const [paused, setPaused] = useState(false);
  const liste = [...TEMOIGNAGES, ...TEMOIGNAGES];

  return (
    <section className="overflow-hidden border-y border-line bg-white/85 py-20 backdrop-blur-[2px] lg:py-24">
      <div className="container-page">
        <Reveal>
          <p className="eyebrow">Erfahrungen mit der Antragstellung</p>
          <h2 className="mt-3 text-[32px] font-bold leading-[1.1] sm:text-[40px]">
            Stimmen unserer Kundinnen und Kunden
          </h2>
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-controls="kundenstimmen"
            className="btn-ghost mt-5 motion-reduce:hidden"
          >
            {paused ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
            {paused ? "Weiterlaufen lassen" : "Bewegung anhalten"}
          </button>
        </Reveal>
      </div>

      <div
        id="kundenstimmen"
        className="group relative mt-8 flex overflow-hidden motion-reduce:overflow-x-auto"
        role="region"
        aria-label="Kundenstimmen"
      >
        <div
          className="flex shrink-0 animate-marquee gap-5 pr-5 group-hover:[animation-play-state:paused] motion-reduce:animate-none"
          style={paused ? { animationPlayState: "paused" } : undefined}
        >
          {liste.map((t, i) => (
            <figure
              key={`${t.nom}-${i}`}
              aria-hidden={i >= TEMOIGNAGES.length || undefined}
              className={`flex w-[min(330px,85vw)] shrink-0 flex-col rounded-card border border-line bg-paper p-6 ${i >= TEMOIGNAGES.length ? "motion-reduce:hidden" : ""}`}
            >
              <div className="flex gap-0.5 text-amber" aria-label="5 von 5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} size={14} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-[14.5px] leading-relaxed text-ink/75">
                {t.texte}
              </blockquote>
              <figcaption className="mt-5 border-t border-line pt-4">
                <p className="text-[14px] font-semibold">{t.nom}</p>
                <p className="font-mono text-[12px] text-ink/45">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- FAQ */

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="container-page py-20 lg:py-24">
      <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
        <Reveal>
          <p className="eyebrow">Häufig gestellte Fragen</p>
          <h2 className="mt-3 text-[32px] font-bold leading-[1.1] sm:text-[40px]">
            Fragen zur Finanzierung
          </h2>
          <p className="mt-5 max-w-[36ch] text-[15.5px] leading-relaxed text-ink/65">
            Haben Sie weitere Fragen? Schreiben Sie uns. Wir antworten innerhalb von 24 Arbeitsstunden.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="divide-y divide-line border-y border-line">
            {FAQ.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.question}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left"
                    >
                      <span
                        className={`text-[16.5px] font-semibold transition-colors ${
                          isOpen ? "text-crimson" : "text-ink"
                        }`}
                      >
                        {f.question}
                      </span>
                      <ChevronDown
                        size={19}
                        className={`shrink-0 text-ink/40 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-crimson" : ""
                        }`}
                      />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.3,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[62ch] pb-6 pr-8 text-[14.5px] leading-relaxed text-ink/65">
                          {f.reponse}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Bandeau CTA */

export function BandeauCta() {
  return (
    <section className="container-page pb-4">
      <Reveal>
        <div className="relative overflow-hidden rounded-card bg-crimson-deep border-l-4 border-amber px-8 py-14 text-ivory sm:px-14">
          <div className="grid-paper pointer-events-none absolute inset-0 opacity-[0.35]" />
          <div className="relative max-w-[54ch]">
            <h2 className="text-[30px] font-bold leading-[1.12] sm:text-[38px]">
              Der Antrag dauert etwa fünf Minuten. Eine erste Rückmeldung erhalten Sie am selben Tag.
            </h2>
            <p className="mt-5 text-[15.5px] leading-relaxed text-ivory/75">
              Sie können den Vorgang jederzeit abbrechen.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/demande" className="btn-accent">
                Kreditantrag stellen
                <ArrowRight size={17} />
              </Link>
              <Link
                href="/contact"
                className="btn border border-ivory/25 text-ivory transition-colors hover:border-ivory hover:bg-ivory/10"
              >
                Beratung kontaktieren
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
