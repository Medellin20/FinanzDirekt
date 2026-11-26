import FormulaireParametres from "@/components/FormulaireParametres";
import { getSettings } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function AdminContactPage() {
  const settings = await getSettings();

  return (
    <>
      <div className="mb-8">
        <p className="eyebrow">Einstellungen</p>
        <h1 className="mt-2 text-[30px] font-bold">Kontaktdaten der Website</h1>
        <p className="mt-2 max-w-[56ch] text-[15px] text-ink/60">
          Hier können Sie Telefonnummer, E-Mail-Adresse, Anschrift und die Einstellungen des Kreditrechners ändern.
        </p>
      </div>
      <FormulaireParametres initiales={settings} />
    </>
  );
}
