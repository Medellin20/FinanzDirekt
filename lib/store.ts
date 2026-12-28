import { promises as fs } from "fs";
import { createHash, randomUUID } from "node:crypto";
import path from "path";
import { getStore } from "@netlify/blobs";
import type { Demande, Settings } from "./types";
import { getSupabase, hasSupabaseConfig } from "./supabase";

/**
 * Stockage fichier (JSON) volontairement isolé dans ce module.
 * Pour passer en production sur un hébergement sans disque persistant
 * (Vercel, Netlify...), il suffit de réécrire les 6 fonctions exportées
 * ci-dessous avec Prisma / Supabase / MongoDB — le reste du code ne bouge pas.
 */

const DATA_DIR = path.join(process.cwd(), "data");
const DEMANDES_FILE = path.join(DATA_DIR, "demandes.json");
const SETTINGS_FILE = path.join(DATA_DIR, "settings.json");
const NETLIFY_STORE = "finora-data";

function useNetlifyBlobs() {
  // `NETLIFY` est surtout garanti pendant le build et peut être absent dans
  // la fonction Next.js à l'exécution. Netlify injecte en revanche ce contexte
  // dans ses fonctions pour permettre à @netlify/blobs de s'authentifier.
  const globalContext = (
    globalThis as typeof globalThis & { netlifyBlobsContext?: unknown }
  ).netlifyBlobsContext;
  // Le SDK Blobs consulte aussi Netlify.env, qui peut être distinct de
  // process.env dans les fonctions Next.js.
  const netlify = (globalThis as typeof globalThis & {
    Netlify?: { env?: { get: (name: string) => string | undefined } };
  }).Netlify;
  return Boolean(netlify?.env?.get("NETLIFY_BLOBS_CONTEXT") || process.env.NETLIFY_BLOBS_CONTEXT || globalContext);
}

function blobStore() {
  return getStore({ name: NETLIFY_STORE, consistency: "strong" });
}

const CONTACT_PHONE = "+34 663 62 53 54";

export const DEFAULT_SETTINGS: Settings = {
  societe: "IberCapital",
  baseline: "Financiamos tus proyectos, impulsamos tu futuro.",
  email: "",
  telephone: CONTACT_PHONE,
  whatsapp: CONTACT_PHONE,
  adresse: "España",
  horaires: "De lunes a viernes, de 8:00 a 18:00",
  facebook: "",
  linkedin: "",
  youtube: "",
  tauxAnnuel: 3,
  montantMin: 1000,
  montantMax: 150000000,
  dureeMin: 12,
  dureeMax: 240,
  devise: "EUR",
  rib: "",
  iban: "",
  bic: "",
  paymentLink: "",
  paymentDisplay: "bank",
  titulaireRib: "",
  fraisDossier: 0,
  updatedAt: new Date().toISOString(),
};

async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readJson<T>(file: string, fallback: T): Promise<T> {
  try {
    const raw = await fs.readFile(file, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJson(file: string, data: unknown) {
  await ensureDir();
  await fs.writeFile(file, JSON.stringify(data, null, 2), "utf8");
}

/* ---------- Demandes ---------- */

export async function listDemandes(): Promise<Demande[]> {
  if (hasSupabaseConfig()) {
    const { data, error } = await getSupabase().from("demandes").select("data").order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []).map((row) => row.data as Demande);
  }
  if (useNetlifyBlobs()) {
    const store = blobStore();
    const { blobs } = await store.list({ prefix: "demandes/", paginate: false });
    const items = await Promise.all(
      blobs.map((blob) =>
        store.get(blob.key, { type: "json", consistency: "strong" })
      )
    );
    return (items.filter(Boolean) as Demande[]).sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt)
    );
  }
  const items = await readJson<Demande[]>(DEMANDES_FILE, []);
  return items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

let pendingSave: Promise<void> = Promise.resolve();

export async function createDemande(
  data: Omit<Demande, "id" | "createdAt" | "statut" | "note">,
  submission = randomUUID() as string
): Promise<{ id: string; created: Demande | null }> {
  const digest = createHash("sha256").update(JSON.stringify([submission, data])).digest("hex");
  const id = "DEM-" + digest.slice(0, 24).toUpperCase();
  const demande: Demande = {
    ...data,
    id,
    createdAt: new Date().toISOString(),
    statut: "nouvelle",
    note: "",
  };
  if (hasSupabaseConfig()) {
    const { error } = await getSupabase().from("demandes").insert({ id: demande.id, created_at: demande.createdAt, data: demande });
    if (error?.code === "23505") return { id, created: null };
    if (error) throw error;
    return { id, created: demande };
  }
  if (useNetlifyBlobs()) {
    const result = await blobStore().setJSON(`demandes/${demande.id}`, demande, {
      onlyIfNew: true,
    });
    return { id, created: result.modified ? demande : null };
  }
  const save = pendingSave.then(async () => {
    const items = await readJson<Demande[]>(DEMANDES_FILE, []);
    if (items.some(item => item.id === id)) return { id, created: null };
    items.push(demande);
    await writeJson(DEMANDES_FILE, items);
    return { id, created: demande };
  });
  pendingSave = save.then(() => undefined, () => undefined);
  return save;
}

export async function updateDemande(
  id: string,
  patch: Partial<Pick<Demande, "statut" | "note">>
): Promise<Demande | null> {
  if (hasSupabaseConfig()) {
    const client = getSupabase();
    const { data: row, error: readError } = await client.from("demandes").select("data").eq("id", id).maybeSingle();
    if (readError) throw readError;
    if (!row) return null;
    const next = { ...(row.data as Demande), ...patch };
    const { error } = await client.from("demandes").update({ data: next }).eq("id", id);
    if (error) throw error;
    return next;
  }
  if (useNetlifyBlobs()) {
    const store = blobStore();
    const key = `demandes/${id}`;
    const current = (await store.get(key, {
      type: "json",
      consistency: "strong",
    })) as Demande | null;
    if (!current) return null;
    const next = { ...current, ...patch };
    await store.setJSON(key, next);
    return next;
  }
  const items = await readJson<Demande[]>(DEMANDES_FILE, []);
  const index = items.findIndex((d) => d.id === id);
  if (index === -1) return null;
  items[index] = { ...items[index], ...patch };
  await writeJson(DEMANDES_FILE, items);
  return items[index];
}

export async function deleteDemande(id: string): Promise<boolean> {
  if (hasSupabaseConfig()) {
    const client = getSupabase();
    const { data: existing, error: readError } = await client
      .from("demandes")
      .select("id")
      .eq("id", id)
      .maybeSingle();
    if (readError) throw readError;
    if (!existing) return false;
    const { error } = await client.from("demandes").delete().eq("id", id);
    if (error) throw error;
    return true;
  }
  if (useNetlifyBlobs()) {
    const store = blobStore();
    const key = `demandes/${id}`;
    const current = await store.getMetadata(key, { consistency: "strong" });
    if (!current) return false;
    await store.delete(key);
    return true;
  }
  const items = await readJson<Demande[]>(DEMANDES_FILE, []);
  const next = items.filter((d) => d.id !== id);
  if (next.length === items.length) return false;
  await writeJson(DEMANDES_FILE, next);
  return true;
}

/* ---------- Paramètres ---------- */

function normalizeSettings(stored: unknown): Settings {
  const settings = { ...DEFAULT_SETTINGS };
  if (stored && typeof stored === "object" && !Array.isArray(stored)) {
    const values = stored as Record<string, unknown>;
    for (const key of Object.keys(DEFAULT_SETTINGS) as (keyof Settings)[]) {
      const value = values[key];
      if (
        (typeof DEFAULT_SETTINGS[key] === "string" && typeof value === "string") ||
        (typeof DEFAULT_SETTINGS[key] === "number" && typeof value === "number" && Number.isFinite(value) && value >= 0)
      ) {
        Object.assign(settings, { [key]: value });
      }
    }
  }
  settings.societe = DEFAULT_SETTINGS.societe;
  if (!settings.baseline.trim() || ["Intermediación de crédito en línea", "Online-Kreditvermittlung", "Courtier en crédit en ligne"].includes(settings.baseline)) {
    settings.baseline = DEFAULT_SETTINGS.baseline;
  }
  if (settings.adresse === "Deutschland" || settings.adresse === "District de Sükhbaatar, Oulan-Bator, Mongolie") settings.adresse = DEFAULT_SETTINGS.adresse;
  if (settings.horaires === "Montag bis Freitag, 8–18 Uhr" || settings.horaires === "Lundi au vendredi, 8h – 18h") settings.horaires = DEFAULT_SETTINGS.horaires;
  if (settings.email === "contact@finora.mn") settings.email = "";
  settings.telephone = CONTACT_PHONE;
  settings.whatsapp = CONTACT_PHONE;
  if (settings.facebook === "https://facebook.com/") settings.facebook = "";
  if (settings.linkedin === "https://linkedin.com/") settings.linkedin = "";
  settings.devise = "EUR";
  if (settings.paymentDisplay !== "bank" && settings.paymentDisplay !== "link") settings.paymentDisplay = "bank";
  return settings;
}

export async function getSettings(): Promise<Settings> {
  if (hasSupabaseConfig()) {
    const { data, error } = await getSupabase().from("settings").select("data").eq("id", "main").maybeSingle();
    if (error) throw error;
    return normalizeSettings(data?.data);
  }
  if (useNetlifyBlobs()) {
    const stored = await blobStore().get("settings", {
      type: "json",
      consistency: "strong",
    });
    return normalizeSettings(stored);
  }
  return normalizeSettings(await readJson<unknown>(SETTINGS_FILE, {}));
}

// Les pages publiques restent accessibles pendant une panne de stockage.
// L’administration et les écritures conservent une lecture stricte pour éviter
// de remplacer des paramètres existants par les valeurs de secours.
export async function getPublicSettings(): Promise<Settings> {
  try {
    return await getSettings();
  } catch (error) {
    const code = error && typeof error === "object" && "code" in error
      ? String(error.code).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 60)
      : "storage_unavailable";
    console.error("No se ha podido cargar la configuración:", code);
    return { ...DEFAULT_SETTINGS };
  }
}

export async function saveSettings(patch: Partial<Settings>): Promise<Settings> {
  const current = await getSettings();
  const next: Settings = {
    ...current,
    ...patch,
    telephone: CONTACT_PHONE,
    whatsapp: CONTACT_PHONE,
    societe: DEFAULT_SETTINGS.societe,
    devise: "EUR",
    updatedAt: new Date().toISOString(),
  };
  if (hasSupabaseConfig()) {
    const { error } = await getSupabase().from("settings").upsert({ id: "main", data: next, updated_at: next.updatedAt });
    if (error) throw error;
    return next;
  }
  if (useNetlifyBlobs()) {
    await blobStore().setJSON("settings", next);
    return next;
  }
  await writeJson(SETTINGS_FILE, next);
  return next;
}
