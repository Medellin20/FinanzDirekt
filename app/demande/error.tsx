"use client";

export default function DemandeError({ reset }: { reset: () => void }) {
  return (
    <main className="container-page py-16">
      <section role="alert" className="card max-w-2xl p-8">
        <h1 className="text-xl font-bold">Das Formular ist vorübergehend nicht verfügbar</h1>
        <p className="mt-3 text-ink/70">Die für Ihren Antrag erforderlichen Informationen konnten nicht geladen werden. Versuchen Sie es in Kürze erneut.</p>
        <button type="button" onClick={reset} className="btn-primary mt-5">Erneut versuchen</button>
        <a href="/" className="ml-5 underline">Zur Startseite</a>
      </section>
    </main>
  );
}
