import { NextRequest, NextResponse } from "next/server";
import { notifyLoan } from "@/lib/loan-alert";
import { cookies } from "next/headers";
import { createDemande, listDemandes } from "@/lib/store";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth";

export const dynamic = "force-dynamic";

function texte(value: unknown, max = 400) {
  return String(value ?? "").trim().slice(0, max);
}

function nombre(value: unknown) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/** Dépôt d'un dossier — public. */
export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "No se ha podido leer la petición." },
      { status: 400 }
    );
  }

  const email = texte(body.email, 160);
  const nom = texte(body.nom, 80);
  const telephone = texte(body.telephone, 40);
  const montant = nombre(body.montant);

  if (!nom || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Introduce un nombre y un correo electrónico válido." },
      { status: 400 }
    );
  }
  if (!telephone) {
    return NextResponse.json(
      { error: "El número de teléfono es obligatorio." },
      { status: 400 }
    );
  }
  if (!montant) {
    return NextResponse.json(
      { error: "Introduce un importe superior a cero." },
      { status: 400 }
    );
  }

  try {
    const submission = request.headers.get("Idempotency-Key");
    const { id, created } = await createDemande({
      typePret: texte(body.typePret, 60),
      montant,
      duree: nombre(body.duree) || 12,
      pays: texte(body.pays, 80),
      ville: texte(body.ville, 80),
      adresse: texte(body.adresse, 200),
      logement: texte(body.logement, 40),
      situationPro: texte(body.situationPro, 60),
      revenuMensuel: nombre(body.revenuMensuel),
      situationFamiliale: texte(body.situationFamiliale, 40),
      civilite: texte(body.civilite, 20),
      nom,
      prenom: texte(body.prenom, 80),
      dateNaissance: texte(body.dateNaissance, 20),
      nationalite: texte(body.nationalite, 60),
      telephone,
      email,
      message: texte(body.message, 2000),
    }, submission && /^[a-zA-Z0-9_-]{16,128}$/.test(submission) ? submission : undefined);

    const response = NextResponse.json({ id }, { status: 201 });
    if (created) {
      try {
        const accepted = await notifyLoan(created);
        // Only a signed-in administrator can inspect provider acceptance.
        const token = cookies().get(SESSION_COOKIE)?.value;
        if (token && await verifySessionToken(token)) {
          response.headers.set("X-Loan-Notification", accepted ? "accepted" : "unconfirmed");
        }
      } catch {
        console.error("Resend: error al preparar el aviso", id);
      }
    }
    return response;
  } catch {
    console.error("Error al guardar la solicitud");
    return NextResponse.json(
      {
        error:
          "No se puede guardar la solicitud en este momento. Inténtalo de nuevo más tarde.",
      },
      { status: 500 }
    );
  }
}

/** Liste des dossiers — réservé à l'admin. */
export async function GET() {
  const token = cookies().get(SESSION_COOKIE)?.value;
  if (!(await verifySessionToken(token))) {
    return NextResponse.json({ error: "Acceso denegado." }, { status: 401 });
  }
  return NextResponse.json({ demandes: await listDemandes() });
}
