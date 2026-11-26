import TableauDemandes from "@/components/TableauDemandes";
import { getSettings, listDemandes } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function AdminDemandesPage() {
  const [demandes, settings] = await Promise.all([
    listDemandes(),
    getSettings(),
  ]);

  return (
    <>
      <div className="mb-8">
        <p className="eyebrow">Antragsverwaltung</p>
        <h1 className="mt-2 text-[30px] font-bold">Eingegangene Anträge</h1>
        <p className="mt-2 max-w-[56ch] text-[15px] text-ink/60">
          Klicken Sie auf eine Zeile, um den Antrag zu öffnen, seinen Status zu ändern und den Kontakt mit der antragstellenden Person zu dokumentieren.
        </p>
      </div>
      <TableauDemandes initiales={demandes} settings={settings} />
    </>
  );
}
