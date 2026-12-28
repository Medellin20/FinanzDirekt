"use client";
import { whatsappUrl } from "@/lib/contact";

import { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, CircleAlert } from "lucide-react";
import {
  CIVILITES,
  DUREES,
  LOGEMENTS,
  SITUATIONS_FAMILIALES,
  SITUATIONS_PRO,
  TYPES_PRET,
  formatMontant,
  mensualite,
} from "@/lib/content";
import type { Settings } from "@/lib/types";

const ETAPES = ["Tu proyecto", "Tu situación económica", "Tus datos de contacto", "Gastos de gestión"];

const CHAMPS_REQUIS: Record<number, string[]> = {
  0: ["typePret", "montant", "duree"],
  1: ["pays", "ville", "logement", "situationPro", "revenuMensuel"],
  2: ["civilite", "nom", "prenom", "telephone", "email"],
};

type FormState = Record<string, string>;

export default function FormulaireDemande({
  settings,
}: {
  settings: Settings;
}) {
  const params = useSearchParams();
  const reduce = useReducedMotion();

  const [etape, setEtape] = useState(0);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);

  const [form, setForm] = useState<FormState>({
    typePret: TYPES_PRET[0],
    montant: params.get("montant") ?? "20000",
    duree: params.get("duree") ?? "48",
    pays: "España",
    ville: "",
    adresse: "",
    logement: LOGEMENTS[0],
    situationPro: SITUATIONS_PRO[0],
    revenuMensuel: "",
    situationFamiliale: SITUATIONS_FAMILIALES[0],
    civilite: CIVILITES[0],
    nom: "",
    prenom: "",
    dateNaissance: "",
    nationalite: "",
    telephone: "",
    email: "",
    message: "",
  });

  const set = (name: string) => (value: string) =>
    setForm((f) => ({ ...f, [name]: value }));

  const estimation = mensualite(
    Number(form.montant) || 0,
    settings.tauxAnnuel,
    Number(form.duree) || 1
  );

  function valider(index: number) {
    const manquants = CHAMPS_REQUIS[index].filter((c) => !form[c]?.trim());
    if (manquants.length) {
      setErreur("Completa todos los campos marcados con un asterisco.");
      return false;
    }
    if (index === 2 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setErreur("Introduce un correo electrónico válido.");
      return false;
    }
    setErreur(null);
    return true;
  }

  function suivant() {
    if (valider(etape)) setEtape((e) => Math.min(e + 1, 3));
  }

  const submission = useRef("");
  async function envoyer() {
    if (!valider(2)) return;
    setEnvoi(true);
    setErreur(null);
    try {
      submission.current ||= crypto.randomUUID();
      const res = await fetch("/api/demandes", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": submission.current },
        body: JSON.stringify(form),
      });
      const responseText = await res.text();
      let data: { id?: string; error?: string } = {};

      if (responseText) {
        try {
          data = JSON.parse(responseText) as { id?: string; error?: string };
        } catch {
          // Netlify peut renvoyer une page ou un corps non JSON si la fonction échoue.
        }
      }

      if (!res.ok) {
        throw new Error(
          data.error ||
            "El servidor no ha podido guardar tu solicitud. Inténtalo de nuevo más tarde."
        );
      }
      if (!data.id) {
        throw new Error("El servidor ha enviado una respuesta incompleta. Inténtalo de nuevo.");
      }
      setReference(data.id);
    } catch (e) {
      setErreur(
        e instanceof Error
          ? e.message
          : "No se ha podido enviar la solicitud. Inténtalo de nuevo más tarde."
      );
    } finally {
      setEnvoi(false);
    }
  }

  if (reference) {
    return (
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-10 text-center"
      >
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-ivory text-crimson">
          <Check size={30} />
        </span>
        <h2 className="mt-6 text-[26px] font-bold">Solicitud recibida</h2>
        <p className="mx-auto mt-3 max-w-[46ch] text-[15px] leading-relaxed text-ink/65">
          Revisaremos tu solicitud y te llamaremos en un plazo de 24 horas laborables al número {form.telephone}. Conserva tu número de referencia.
        </p>
        <PaymentContact number={settings.whatsapp} />
        <p className="mt-7 inline-block rounded-xl bg-paper px-5 py-3 font-mono text-[15px] font-semibold">
          {reference}
        </p>
      </motion.div>
    );
  }

  return (
    <div className="card overflow-hidden">
      {/* Progression */}
      <div className="border-b border-line px-6 py-5 sm:px-8">
        <ol className="flex items-center gap-3">
          {ETAPES.map((label, i) => (
            <li key={label} className="flex flex-1 items-center gap-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  className={`grid h-7 w-7 shrink-0 place-items-center rounded-full font-mono text-[12px] font-semibold transition-colors ${
                    i < etape
                      ? "bg-crimson text-ivory"
                      : i === etape
                        ? "bg-amber text-ink"
                        : "bg-paper text-ink/40"
                  }`}
                >
                  {i < etape ? <Check size={13} /> : i + 1}
                </span>
                <span
                  className={`hidden truncate text-[13.5px] font-medium sm:block ${
                    i === etape ? "text-ink" : "text-ink/45"
                  }`}
                >
                  {label}
                </span>
              </div>
              {i < ETAPES.length - 1 && (
                <span className="h-px flex-1 bg-line" aria-hidden />
              )}
            </li>
          ))}
        </ol>
      </div>

      <div className="px-6 py-8 sm:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={etape}
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: -24 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {etape === 0 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Select
                  label="Tipo de préstamo *"
                  value={form.typePret}
                  onChange={set("typePret")}
                  options={TYPES_PRET}
                  className="sm:col-span-2"
                />
                <Input
                  label={`Importe solicitado (${settings.devise}) *`}
                  type="number"
                  value={form.montant}
                  onChange={set("montant")}
                  min={settings.montantMin}
                  max={settings.montantMax}
                  step={1000}
                />
                <Select
                  label="Plazo *"
                  value={form.duree}
                  onChange={set("duree")}
                  options={DUREES.map(String)}
                  format={(v) => `${v} meses`}
                />
                <div className="rounded-2xl bg-ivory px-5 py-4 sm:col-span-2">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-crimson">
                    Cuota mensual estimada
                  </p>
                  <p className="mt-1 font-display text-[26px] font-bold tabular-nums text-crimson-deep">
                    {formatMontant(estimation, settings.devise)}
                  </p>
                </div>
              </div>
            )}

            {etape === 1 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Input label="País de residencia *" value={form.pays} onChange={set("pays")} />
                <Input label="Localidad *" value={form.ville} onChange={set("ville")} />
                <Input
                  label="Dirección"
                  value={form.adresse}
                  onChange={set("adresse")}
                  className="sm:col-span-2"
                />
                <Select
                  label="Situación de vivienda *"
                  value={form.logement}
                  onChange={set("logement")}
                  options={LOGEMENTS}
                />
                <Select
                  label="Situación laboral *"
                  value={form.situationPro}
                  onChange={set("situationPro")}
                  options={SITUATIONS_PRO}
                />
                <Input
                  label={`Ingresos netos mensuales (${settings.devise}) *`}
                  type="number"
                  value={form.revenuMensuel}
                  onChange={set("revenuMensuel")}
                  min={0}
                  step={100}
                />
                <Select
                  label="Estado civil"
                  value={form.situationFamiliale}
                  onChange={set("situationFamiliale")}
                  options={SITUATIONS_FAMILIALES}
                />
              </div>
            )}

            {etape === 2 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Select
                  label="Tratamiento *"
                  value={form.civilite}
                  onChange={set("civilite")}
                  options={CIVILITES}
                />
                <Input label="Apellidos *" value={form.nom} onChange={set("nom")} />
                <Input label="Nombre *" value={form.prenom} onChange={set("prenom")} />
                <Input
                  label="Fecha de nacimiento"
                  type="date"
                  value={form.dateNaissance}
                  onChange={set("dateNaissance")}
                />
                <Input
                  label="Nacionalidad"
                  value={form.nationalite}
                  onChange={set("nationalite")}
                />
                <div>
                  <label className="field-label" htmlFor="telephone">
                    Teléfono *
                  </label>
                  <input
                    id="telephone"
                    type="tel"
                    autoComplete="tel"
                    value={form.telephone}
                    onChange={(e) => set("telephone")(e.target.value)}
                    maxLength={40}
                    placeholder="Tu número de teléfono"
                    className="field"
                    aria-describedby="telephone-aide"
                  />
                  <p id="telephone-aide" className="mt-1.5 text-xs text-ink/55">
                    Incluye el prefijo internacional si es necesario.
                  </p>
                </div>
                <Input
                  label="Correo electrónico *"
                  type="email"
                  value={form.email}
                  onChange={set("email")}
                  className="sm:col-span-2"
                />
                <div className="sm:col-span-2">
                  <label className="field-label" htmlFor="message">
                    Más información sobre tu proyecto
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => set("message")(e.target.value)}
                    className="field resize-none"
                    placeholder="Describe brevemente para qué necesitas el préstamo."
                  />
                </div>
              </div>
            )}

            {etape === 3 && (
              <section aria-labelledby="paiement-title" className="space-y-5">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink/50">Último paso</p>
                  <h2 id="paiement-title" className="mt-2 text-[24px] font-bold">Gastos de gestión</h2>
                </div>
                <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[14px] font-semibold leading-relaxed text-red-700">
                  Para admitir y tramitar la solicitud se requiere el pago de los gastos de gestión.
                </p>
                <div className="rounded-2xl border border-line bg-paper/70 p-5">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-ink/55">Importe de los gastos</p>
                  <p className="mt-1 text-[24px] font-bold">{formatMontant(settings.fraisDossier, settings.devise)}</p>
                  {settings.paymentDisplay === "link" ? (
                    <div className="mt-5">
                      <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-ink/55">Enlace de pago</p>
                      {settings.paymentLink ? (
                        <a href={settings.paymentLink} target="_blank" rel="noreferrer" className="mt-2 inline-flex text-[15px] font-semibold text-crimson underline underline-offset-4">Abrir enlace de pago</a>
                      ) : <p className="mt-2 text-sm text-ink/60">Te facilitaremos el enlace de pago.</p>}
                    </div>
                  ) : (
                    <div className="mt-5">
                      <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-ink/55">Datos bancarios</p>
                      <div className="mt-2 space-y-2 font-mono text-[14px]">
                        {settings.iban && <p className="break-all"><span className="font-sans font-semibold">IBAN: </span>{settings.iban}</p>}
                        {settings.bic && <p className="break-all"><span className="font-sans font-semibold">BIC / SWIFT: </span>{settings.bic}</p>}
                        {settings.rib && <p className="whitespace-pre-wrap break-words">{settings.rib}</p>}
                        {!settings.iban && !settings.bic && !settings.rib && <p className="font-sans">Te facilitaremos los datos bancarios.</p>}
                      </div>
                      {settings.titulaireRib && <p className="mt-3 text-[13px] text-ink/65">Titular de la cuenta: {settings.titulaireRib}</p>}
                    </div>
                  )}
                </div>
                <PaymentContact number={settings.whatsapp} />
                <p className="text-[12px] leading-relaxed text-ink/55">
                  Antes de hacer una transferencia, verifica el destinatario y el importe con la entidad correspondiente. El envío del formulario no confirma la recepción del pago.
                </p>
              </section>
            )}
          </motion.div>
        </AnimatePresence>

        {erreur && (
          <p
            role="alert"
            className="mt-6 flex items-start gap-2.5 rounded-xl bg-red-50 px-4 py-3 text-[13.5px] text-red-800"
          >
            <CircleAlert size={16} className="mt-0.5 shrink-0" />
            {erreur}
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-line pt-6 sm:justify-between">
          <button
            type="button"
            onClick={() => setEtape((e) => Math.max(e - 1, 0))}
            disabled={etape === 0}
            className="btn-ghost mr-auto px-4 disabled:hidden sm:px-6 sm:disabled:flex sm:disabled:invisible"
          >
            <ArrowLeft size={16} />
            Atrás
          </button>

          {etape < 3 ? (
            <button type="button" onClick={suivant} className="btn-primary px-4 sm:px-6">
              Siguiente
              <ArrowRight size={16} />
            </button>
          ) : (
            <button
              type="button"
              onClick={envoyer}
              disabled={envoi}
              className="btn-accent px-4 sm:px-6"
            >
              {envoi ? "Enviando…" : "Enviar solicitud"}
              {!envoi && <ArrowRight size={16} />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ Sous-champs */

type InputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "onChange" | "value"
> & {
  label: string;
  value: string;
  onChange: (v: string) => void;
  className?: string;
};

function Input({ label, value, onChange, className = "", ...rest }: InputProps) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <div className={className}>
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="field"
        {...rest}
      />
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
  format,
  className = "",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  format?: (v: string) => string;
  className?: string;
}) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <div className={className}>
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23201C1A%22 stroke-width=%222%22><path d=%22M6 9l6 6 6-6%22/></svg>')] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-11"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {format ? format(o) : o}
          </option>
        ))}
      </select>
    </div>
  );
}

function PaymentContact({ number }: { number: string }) {
  return (
    <p className="mt-3 text-sm">
      Si ya has pagado, envía la captura del comprobante de pago por WhatsApp al{" "}
      <a href={whatsappUrl(number)} target="_blank" rel="noreferrer" className="whitespace-nowrap font-semibold text-crimson underline">
        {number}
      </a>. Oculta los datos bancarios sensibles antes de enviarla.
    </p>
  );
}
