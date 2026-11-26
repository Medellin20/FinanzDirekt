# FinanzDirekt

Website zur Kreditvermittlung mit Kreditrechner, Online-Antrag und
Verwaltungsbereich. Die Anwendung nutzt Next.js 14, TypeScript, Tailwind CSS
und Framer Motion.

## Lokal starten

```bash
npm install
npm run dev
```

Die Website ist unter http://localhost:3000 erreichbar. Für die Anmeldung und
optional für Supabase können Sie folgende Variablen in `.env.local` setzen.

| Variable | Zweck |
| --- | --- |
| `ADMIN_PASSWORD` | Passwort für den Verwaltungsbereich |
| `AUTH_SECRET` | Zufälliger Schlüssel für die Sitzungssignatur mit mindestens 32 Zeichen |
| `SUPABASE_URL` | URL des Supabase-Projekts |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase-Schlüssel für den Server |

Einen zufälligen Schlüssel können Sie so erzeugen.

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Produktion

```bash
npm run build
npm start
```

Für Netlify enthält das Repository eine `netlify.toml`. Legen Sie
`ADMIN_PASSWORD` und `AUTH_SECRET` in den Umgebungsvariablen des Projekts ab.
Speichern Sie die Geheimnisse außerhalb des Git-Repositorys.

Wenn beide Supabase-Variablen gesetzt sind, verwendet die Anwendung Supabase.
Führen Sie dazu zuerst
`supabase/migrations/202610110001_initial_schema.sql` im SQL-Editor Ihres
Projekts aus. Ohne Supabase verwendet die Anwendung auf Netlify den bestehenden
Netlify-Blob-Speicher und lokal die JSON-Dateien in `data/`.

## Seiten

| Route | Inhalt |
| --- | --- |
| `/` | Kreditrechner, Finanzierungen, Ablauf und häufig gestellte Fragen |
| `/solutions/[slug]` | Details zur jeweiligen Finanzierungsart |
| `/demande` | Online-Kreditantrag |
| `/contact` | Kontaktdaten und Erreichbarkeit |
| `/admin/login` | Anmeldung |
| `/admin` | Antragsverwaltung, Suche, Filter und CSV-Export |
| `/admin/contact` | Kontaktdaten, soziale Netzwerke und Kreditrechner |
| `/admin/paiement` | Zahlungsangaben für den letzten Schritt des Antrags |

Der Kreditrechner übernimmt Betrag und Laufzeit in das Antragsformular.
Im Verwaltungsbereich können Sie den Status eines Antrags aktualisieren und
interne Notizen hinterlegen.

Die deutschen Seitentexte und Anzeigeformate liegen in `lib/content.ts` und
in den jeweiligen Seiten und Komponenten. Texte und Kontaktdaten aus der
Verwaltung werden direkt auf der Website angezeigt. Die öffentliche Marke
FinanzDirekt ist fest eingestellt.

## Prüfungen

```bash
node --test tests/*.test.cjs
npm run build
```
