import FormulaireParametres from "@/components/FormulaireParametres";
import { getSettings } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function AdminContactPage() {
  const settings = await getSettings();

  return (
    <>
      <div className="mb-8">
        <p className="eyebrow">Configuración</p>
        <h1 className="mt-2 text-[30px] font-bold">Datos de contacto del sitio</h1>
        <p className="mt-2 max-w-[56ch] text-[15px] text-ink/60">
          Actualiza el teléfono, el correo electrónico, la dirección y la configuración del simulador.
        </p>
      </div>
      <FormulaireParametres initiales={settings} />
    </>
  );
}
