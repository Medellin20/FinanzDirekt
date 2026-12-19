import FormulairePaiement from "@/components/FormulairePaiement";
import { getSettings } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function AdminPaiementPage() {
  const settings = await getSettings();
  return <>
    <div className="mb-8">
      <p className="eyebrow">Configuración</p>
      <h1 className="mt-2 text-[30px] font-bold">Pago</h1>
      <p className="mt-2 max-w-[56ch] text-[15px] text-ink/60">Edita los datos bancarios o el enlace de pago que aparece en el formulario de solicitud.</p>
    </div>
    <FormulairePaiement initiales={settings} />
  </>;
}
