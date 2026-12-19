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
        <p className="eyebrow">Gestión de solicitudes</p>
        <h1 className="mt-2 text-[30px] font-bold">Solicitudes recibidas</h1>
        <p className="mt-2 max-w-[56ch] text-[15px] text-ink/60">
          Haz clic en una fila para abrir la solicitud, cambiar su estado y registrar las conversaciones con el solicitante.
        </p>
      </div>
      <TableauDemandes initiales={demandes} settings={settings} />
    </>
  );
}
