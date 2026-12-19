import type { Settings } from "./types";

export async function enregistrerParametres(patch: Partial<Settings> | Record<string, unknown>): Promise<Settings> {
  const response = await fetch("/api/settings", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch),
  });
  if (response.status === 401) {
    throw new Error("Tu sesión ha caducado. Vuelve a iniciar sesión en el panel de administración.");
  }
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.error || "No se han guardado los cambios. El servidor no está disponible temporalmente. Inténtalo de nuevo.");
  }
  if (!data?.settings || typeof data.settings !== "object") {
    throw new Error("El servidor no ha confirmado que se hayan guardado los cambios. Recarga la página para comprobarlo.");
  }
  return data.settings;
}
