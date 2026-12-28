import type { Demande } from "./types";

function line(value: string) {
  return value.replace(/[\u0000-\u001f\u007f\u2028\u2029]/g, " ").trim();
}

export async function notifyLoan(d: Demande) {
  const { RESEND_API_KEY: key, RESEND_FROM_EMAIL: from, ALERT_EMAIL: to } = process.env;
  if (!key || !from || !to || !/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(to)) {
    console.error("Resend: configuración incompleta", d.id);
    return;
  }

  const amount = new Intl.NumberFormat("es-ES", {
    style: "currency", currency: "EUR",
  }).format(d.montant);
  const date = new Intl.DateTimeFormat("es-ES", {
    dateStyle: "long", timeStyle: "medium", timeZone: "Europe/Madrid",
  }).format(new Date(d.createdAt));
  // Fixed origin prevents untrusted Host headers from changing the login link.
  const link = new URL("https://ibercapital.agency/admin");
  link.searchParams.set("solicitud", d.id);
  const text = `Estimado equipo de IberCapital:

Se ha registrado una nueva solicitud de préstamo pendiente de revisión.

Referencia: ${d.id}
Fecha y hora de recepción: ${date} (hora de Madrid)
Importe solicitado: ${amount}
Plazo de devolución: ${d.duree} ${d.duree === 1 ? "mes" : "meses"}

Nombre: ${line(d.prenom) || "No indicado"}
Apellidos: ${line(d.nom)}
Teléfono: ${line(d.telephone)}
Correo electrónico: ${line(d.email)}

Consultar el expediente completo en el panel de administración:
${link.href}

Información confidencial. El acceso al expediente está reservado al personal autorizado.

IberCapital | Gestión de solicitudes`;

  const body = JSON.stringify({ from, to: [to], subject: `Nueva solicitud de préstamo · ${d.id}`, text });
  for (let attempt = 0; attempt < 3; attempt++) {
    let status = 0;
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        redirect: "error",
        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
          "Idempotency-Key": `loan/${d.id}`,
        },
        body,
        signal: AbortSignal.timeout(3000),
      });
      if (response.ok) {
        const result = await response.json();
        return typeof result?.id === "string" && result.id.length > 0;
      }
      status = response.status;
    } catch {
      // Never log request headers, response bodies or applicant details.
    }
    if (attempt === 2 || (status && status < 500 && ![408, 409, 429].includes(status))) {
      console.error("Resend: aviso no confirmado", d.id, status || "red");
      return;
    }
    await new Promise(resolve => setTimeout(resolve, 1000 * (attempt + 1)));
  }
}
