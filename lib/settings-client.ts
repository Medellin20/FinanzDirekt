import type { Settings } from "./types";

export async function enregistrerParametres(patch: Partial<Settings> | Record<string, unknown>): Promise<Settings> {
  const response = await fetch("/api/settings", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch),
  });
  if (response.status === 401) {
    throw new Error("Ihre Sitzung ist abgelaufen. Melden Sie sich erneut im Verwaltungsbereich an.");
  }
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.error || "Speichern fehlgeschlagen. Der Server ist vorübergehend nicht erreichbar. Versuchen Sie es erneut.");
  }
  if (!data?.settings || typeof data.settings !== "object") {
    throw new Error("Der Server hat das Speichern nicht bestätigt. Laden Sie die Seite neu, um Ihre Änderungen zu prüfen.");
  }
  return data.settings;
}
