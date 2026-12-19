"use client";

export default function AdminError({ reset }: { reset: () => void }) {
  return (
    <section role="alert" className="card max-w-2xl p-6 sm:p-8">
      <h1 className="text-xl font-bold">Datos temporalmente no disponibles</h1>
      <p className="mt-3 text-ink/70">
        No se pueden cargar los datos de administración. Comprueba la configuración del almacenamiento del servidor e inténtalo de nuevo.
      </p>
      <p className="mt-3 text-sm text-ink/70">No se ha guardado ningún cambio.</p>
      <button type="button" onClick={reset} className="btn-primary mt-5">Volver a intentar</button>
    </section>
  );
}
