import { Suspense } from "react";
import type { Metadata } from "next";
import { ShieldCheck, Clock, FileText } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FormulaireDemande from "@/components/FormulaireDemande";
import { getSettings } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kreditantrag stellen",
  description:
    "Stellen Sie Ihren Finanzierungsantrag online in wenigen Schritten und erhalten Sie innerhalb von 24 Arbeitsstunden eine vorläufige Rückmeldung.",
};

const REPERES = [
  { Icon: Clock, texte: "Etwa 5 Minuten" },
  { Icon: FileText, texte: "3 Nachweise" },
  { Icon: ShieldCheck, texte: "Verschlüsselte Daten" },
];

export default async function DemandePage() {
  const settings = await getSettings();

  return (
    <>
      <Header settings={settings} />
      <main className="page-entrance relative">
        <div className="grid-paper pointer-events-none absolute inset-x-0 top-0 h-[340px] [mask-image:linear-gradient(black,transparent)]" />
        <div className="container-page relative py-12 lg:py-16">
          <div className="max-w-[52ch]">
            <p className="eyebrow">Ihr Kreditantrag</p>
            <h1 className="mt-3 text-[36px] font-bold leading-[1.08] sm:text-[46px]">
              Stellen Sie Ihren Antrag online.
            </h1>
            <p className="mt-5 text-[16px] leading-relaxed text-ink/65">
              Stellen Sie Ihren Antrag unverbindlich. Nach dem Absenden erhalten Sie eine Vorgangsnummer und anschließend einen Rückruf.
            </p>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2.5">
            {REPERES.map(({ Icon, texte }) => (
              <li
                key={texte}
                className="flex items-center gap-2 rounded-pill border border-line bg-white px-3.5 py-2 text-[13px] font-medium text-ink/70"
              >
                <Icon size={14} className="text-crimson" />
                {texte}
              </li>
            ))}
          </ul>

          <div className="mt-10 max-w-[820px]">
            <Suspense
              fallback={
                <div className="card h-[560px] animate-pulse bg-white/60" />
              }
            >
              <FormulaireDemande settings={settings} />
            </Suspense>
          </div>
        </div>
      </main>
      <Footer settings={settings} />
    </>
  );
}
