import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { getSettings, saveSettings } from "@/lib/store";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth";
import type { Settings } from "@/lib/types";

export const dynamic = "force-dynamic";

const CHAMPS_TEXTE: (keyof Settings)[] = [
  "baseline",
  "email",
  "telephone",
  "whatsapp",
  "adresse",
  "horaires",
  "facebook",
  "linkedin",
  "youtube",
  "rib",
  "iban",
  "bic",
  "paymentLink",
  "titulaireRib",
];

const CHAMPS_NOMBRE: (keyof Settings)[] = [
  "tauxAnnuel",
  "montantMin",
  "montantMax",
  "dureeMin",
  "dureeMax",
  "fraisDossier",
];

export async function GET() {
  try {
    return NextResponse.json({ settings: await getSettings() });
  } catch {
    return NextResponse.json(
      { error: "La configuración no está disponible temporalmente. Comprueba la conexión con el almacenamiento." },
      { status: 503 }
    );
  }
}

export async function PUT(request: NextRequest) {
  const token = cookies().get(SESSION_COOKIE)?.value;
  if (!(await verifySessionToken(token))) {
    return NextResponse.json({ error: "Acceso denegado." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "Los datos enviados no son válidos." }, { status: 400 });
  }
  const patch: Record<string, unknown> = {};

  for (const champ of CHAMPS_TEXTE) {
    if (typeof body[champ] === "string") {
      patch[champ] = body[champ].trim().slice(0, 300);
    }
  }
  if (typeof patch.paymentLink === "string" && patch.paymentLink) {
    try {
      if (new URL(patch.paymentLink).protocol !== "https:") throw new Error();
    } catch {
      return NextResponse.json(
        { error: "El enlace de pago debe ser una dirección HTTPS válida." },
        { status: 400 }
      );
    }
  }
  for (const champ of CHAMPS_NOMBRE) {
    const n = Number(body[champ]);
    if (Number.isFinite(n) && n >= 0) patch[champ] = n;
  }
  if (body.paymentDisplay === "bank" || body.paymentDisplay === "link") {
    patch.paymentDisplay = body.paymentDisplay;
  }

  try {
    const settings = await saveSettings(patch);
    revalidatePath("/", "layout");
    return NextResponse.json({ settings });
  } catch {
    console.error("No se ha podido guardar la configuración.");
    return NextResponse.json(
      { error: "No se han podido guardar los cambios. Comprueba la configuración del almacenamiento del servidor e inténtalo de nuevo." },
      { status: 500 }
    );
  }
}
