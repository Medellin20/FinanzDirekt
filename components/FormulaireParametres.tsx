"use client";

import { formatDate } from "@/lib/content";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Check, CircleAlert, Save } from "lucide-react";
import type { Settings } from "@/lib/types";
import { enregistrerParametres } from "@/lib/settings-client";

export default function FormulaireParametres({
  initiales,
}: {
  initiales: Settings;
}) {
  const router = useRouter();
  const [form, setForm] = useState<Settings>(initiales);
  const [envoi, setEnvoi] = useState(false);
  const [etat, setEtat] = useState<"idle" | "ok" | "erreur">("idle");
  const [message, setMessage] = useState("");

  const set =
    (name: keyof Settings) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setEtat("idle");
      setForm((f) => ({ ...f, [name]: e.target.value }));
    };

  async function enregistrer() {
    setEnvoi(true);
    setEtat("idle");
    try {
      const settings = await enregistrerParametres(form);
      setForm(settings);
      setEtat("ok");
      setMessage("Datos de contacto actualizados.");
      router.refresh();
    } catch (e) {
      setEtat("erreur");
      setMessage(
        e instanceof Error ? e.message : "No se han podido guardar los cambios."
      );
    } finally {
      setEnvoi(false);
    }
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
      <div className="space-y-5">
        <Section
          titre="Presentación"
          description="El eslogan aparece en la portada y en el pie de página."
        >
          <div className="text-sm font-medium text-ink">{form.societe}</div>
          <Champ label="Eslogan" value={form.baseline} onChange={set("baseline")} />
        </Section>

        <Section
          titre="Datos de contacto"
          description="Estos datos aparecen en la cabecera, el pie de página y la página de contacto."
        >
          <Champ label="Teléfono" value={form.telephone} onChange={set("telephone")} />
          <Champ label="WhatsApp" value={form.whatsapp} onChange={set("whatsapp")} />
          <Champ label="Correo electrónico" type="email" value={form.email} onChange={set("email")} />
          <Champ label="Horario de atención" value={form.horaires} onChange={set("horaires")} />
          <Champ
            label="Dirección"
            value={form.adresse}
            onChange={set("adresse")}
            large
          />
        </Section>

        <Section
          titre="Redes sociales"
          description="Deja el campo vacío para ocultar el icono correspondiente."
        >
          <Champ label="Facebook" value={form.facebook} onChange={set("facebook")} placeholder="https://…" />
          <Champ label="LinkedIn" value={form.linkedin} onChange={set("linkedin")} placeholder="https://…" />
          <Champ label="YouTube" value={form.youtube} onChange={set("youtube")} placeholder="https://…" />
        </Section>

        <Section
          titre="Configuración del simulador"
          description="Define los límites y el tipo de interés para calcular la cuota mensual estimada."
        >
          <Champ
            label="Tipo de interés anual (%)"
            type="number"
            step="0.1"
            value={String(form.tauxAnnuel)}
            onChange={set("tauxAnnuel")}
          />
          <Champ
            label="Importe mínimo"
            type="number"
            value={String(form.montantMin)}
            onChange={set("montantMin")}
          />
          <Champ
            label="Importe máximo"
            type="number"
            value={String(form.montantMax)}
            onChange={set("montantMax")}
          />
          <Champ
            label="Plazo mínimo (meses)"
            type="number"
            value={String(form.dureeMin)}
            onChange={set("dureeMin")}
          />
          <Champ
            label="Plazo máximo (meses)"
            type="number"
            value={String(form.dureeMax)}
            onChange={set("dureeMax")}
          />
        </Section>
      </div>

      <div className="card sticky top-24 p-6">
        <h2 className="text-[16px] font-bold">Publicar cambios</h2>
        <p className="mt-2 text-[13.5px] leading-relaxed text-ink/60">
          Los cambios se aplican de inmediato en todas las páginas públicas.
        </p>

        <button
          type="button"
          onClick={enregistrer}
          disabled={envoi}
          className="btn-primary mt-5 w-full"
        >
          <Save size={16} />
          {envoi ? "Guardando…" : "Guardar"}
        </button>

        <AnimatePresence>
          {etat !== "idle" && (
            <motion.p
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              role="status"
              className={`mt-4 flex items-start gap-2.5 rounded-xl px-4 py-3 text-[13px] ${
                etat === "ok"
                  ? "bg-ivory text-crimson-deep"
                  : "bg-red-50 text-red-800"
              }`}
            >
              {etat === "ok" ? (
                <Check size={15} className="mt-0.5 shrink-0" />
              ) : (
                <CircleAlert size={15} className="mt-0.5 shrink-0" />
              )}
              {message}
            </motion.p>
          )}
        </AnimatePresence>

        <p className="mt-5 border-t border-line pt-4 font-mono text-[11.5px] text-ink/40">
          Última modificación
          <br />
          {formatDate(form.updatedAt)}
        </p>
      </div>
    </div>
  );
}

function Section({
  titre,
  description,
  children,
}: {
  titre: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="card p-7">
      <h2 className="text-[17px] font-bold">{titre}</h2>
      <p className="mt-1.5 text-[13.5px] text-ink/55">{description}</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">{children}</div>
    </section>
  );
}

function Champ({
  label,
  large = false,
  ...rest
}: {
  label: string;
  large?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <div className={large ? "sm:col-span-2" : ""}>
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      <input id={id} className="field" {...rest} />
    </div>
  );
}
