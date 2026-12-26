import { contactPhones } from "@/lib/contact";
import PhoneNumber from "@/components/PhoneNumber";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { getPublicSettings } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacta por teléfono, correo electrónico o WhatsApp. Respondemos en un plazo de 24 horas laborables.",
};

export default async function ContactPage() {
  const settings = await getPublicSettings();

  const canaux = [
    ...contactPhones(settings.telephone).map(({ label, value, href }) => ({
      Icon: Phone,
      label,
      valeur: value,
      href,
    })),
    {
      Icon: MessageCircle,
      label: "WhatsApp",
      valeur: settings.whatsapp,
      href: `https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, "")}`,
    },
    {
      Icon: Mail,
      label: "Correo electrónico",
      valeur: settings.email,
      href: `mailto:${settings.email}`,
    },
  ].filter((c) => c.valeur);

  return (
    <>
      <Header settings={settings} />
      <main className="page-entrance relative">
        <div className="grid-paper pointer-events-none absolute inset-x-0 top-0 h-[320px] [mask-image:linear-gradient(black,transparent)]" />
        <section className="container-page relative py-12 lg:py-16">
          <Reveal>
            <p className="eyebrow">Contacto</p>
            <h1 className="mt-3 max-w-[20ch] text-[38px] font-bold leading-[1.06] sm:text-[48px]">
              Habla con un asesor.
            </h1>
            <p className="mt-6 max-w-[52ch] text-[16.5px] leading-relaxed text-ink/70">
              Resuelve tus dudas antes de enviar la solicitud. La consulta es sin compromiso.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-[repeat(auto-fit,minmax(250px,1fr))]">
            {canaux.length === 0 && <p className="text-ink/70">Los datos de contacto no están disponibles en este momento.</p>}
            {canaux.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.08}>
                <a
                  href={c.href}
                  target={c.label === "WhatsApp" ? "_blank" : undefined}
                  rel="noreferrer noopener"
                  className="group flex h-full flex-col rounded-card border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-crimson/30 hover:shadow-lift"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ivory text-crimson transition-colors group-hover:bg-crimson group-hover:text-ivory">
                    <c.Icon size={20} />
                  </span>
                  <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/45">
                    {c.label}
                  </p>
                  <p className="mt-2 min-w-0 text-[15px] font-semibold [overflow-wrap:anywhere] sm:text-[16px]">
                    {c.Icon === Phone ? <PhoneNumber value={c.valeur} /> : c.valeur}
                  </p>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15}>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <div className="rounded-card border border-line bg-white p-7">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ivory text-crimson">
                  <MapPin size={20} />
                </span>
                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/45">
                  Dirección
                </p>
                <p className="mt-2 text-[16px] font-semibold">
                  {settings.adresse}
                </p>
              </div>
              <div className="rounded-card border border-line bg-white p-7">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ivory text-crimson">
                  <Clock size={20} />
                </span>
                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/45">
                  Horario de atención
                </p>
                <p className="mt-2 text-[16px] font-semibold">
                  {settings.horaires}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-5 flex flex-col items-start justify-between gap-6 rounded-card bg-crimson px-8 py-9 text-ivory sm:flex-row sm:items-center">
              <div>
                <h2 className="text-[22px] font-bold">
                  ¿Quieres solicitar financiación ahora?
                </h2>
                <p className="mt-2 max-w-[48ch] text-[14.5px] text-ivory/70">
                  Envía tu solicitud y te llamaremos con una propuesta de financiación.
                </p>
              </div>
              <Link href="/demande" className="btn-accent shrink-0">
                Solicitar un préstamo
                <ArrowRight size={17} />
              </Link>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer settings={settings} />
    </>
  );
}
