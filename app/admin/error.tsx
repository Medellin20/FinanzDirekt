"use client";

export default function AdminError({ reset }: { reset: () => void }) {
  return (
    <section role="alert" className="card max-w-2xl p-6 sm:p-8">
      <h1 className="text-xl font-bold">Daten vorübergehend nicht verfügbar</h1>
      <p className="mt-3 text-ink/70">
        Die Verwaltungsdaten können derzeit nicht geladen werden. Prüfen Sie die Speicherkonfiguration Ihres Hostings und versuchen Sie es erneut.
      </p>
      <p className="mt-3 text-sm text-ink/70">Es wurden keine Änderungen gespeichert.</p>
      <button type="button" onClick={reset} className="btn-primary mt-5">Erneut versuchen</button>
    </section>
  );
}
