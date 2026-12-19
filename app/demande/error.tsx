"use client";

export default function DemandeError({ reset }: { reset: () => void }) {
  return (
    <main className="container-page py-16">
      <section role="alert" className="card max-w-2xl p-8">
        <h1 className="text-xl font-bold">Formulario temporalmente no disponible</h1>
        <p className="mt-3 text-ink/70">No se ha podido cargar la información necesaria para tu solicitud. Inténtalo de nuevo más tarde.</p>
        <button type="button" onClick={reset} className="btn-primary mt-5">Volver a intentar</button>
        <a href="/" className="ml-5 underline">Volver al inicio</a>
      </section>
    </main>
  );
}
