import type { DemandeStatut } from "./types";

/* ---------- Formatage & calculs financiers ---------- */

export function formatMontant(value: number, _devise = "EUR") {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

export function formatZins(value: number) {
  return new Intl.NumberFormat("de-DE", {
    style: "percent",
    maximumFractionDigits: 4,
  }).format(value / 100);
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleString("de-DE", {
    timeZone: "Europe/Berlin",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Mensualité d'un prêt amortissable classique. */
export function mensualite(capital: number, tauxAnnuel: number, mois: number) {
  if (mois <= 0) return 0;
  const t = tauxAnnuel / 100 / 12;
  if (t === 0) return capital / mois;
  return (capital * t) / (1 - Math.pow(1 + t, -mois));
}

export function coutTotal(capital: number, tauxAnnuel: number, mois: number) {
  return mensualite(capital, tauxAnnuel, mois) * mois - capital;
}

/* ---------- Référentiels de formulaire ---------- */

export const TYPES_PRET = [
  "Privatkredit",
  "Geschäftskredit",
  "Immobilienfinanzierung",
  "Autokredit",
  "Unternehmensfinanzierung",
  "Umschuldung",
  "Kurzfristige Finanzierung",
];

export const DUREES = Array.from({ length: 20 }, (_, index) => (index + 1) * 12);

export const LOGEMENTS = ["Zur Miete", "Wohneigentum", "Bei anderen untergebracht"];

export const SITUATIONS_PRO = [
  "Angestellt in der Privatwirtschaft",
  "Beschäftigt im öffentlichen Dienst",
  "Selbstständig oder freiberuflich tätig",
  "Unternehmerisch tätig",
  "Im Ruhestand",
];

export const SITUATIONS_FAMILIALES = [
  "Ledig",
  "Verheiratet",
  "Geschieden",
  "Getrennt lebend",
  "Verwitwet",
];

export const CIVILITES = ["Frau", "Herr", "Andere"];

const LEGACY_APPLICATION_LABELS = new Map<string, string>([
  ["Prêt personnel", TYPES_PRET[0]],
  ["Prêt professionnel", TYPES_PRET[1]],
  ["Prêt immobilier", TYPES_PRET[2]],
  ["Crédit auto", TYPES_PRET[3]],
  ["Financement d'entreprise", TYPES_PRET[4]],
  ["Rachat de crédits", TYPES_PRET[5]],
  ["Trésorerie rapide", TYPES_PRET[6]],
  ["Locataire", LOGEMENTS[0]],
  ["Propriétaire", LOGEMENTS[1]],
  ["Hébergé", LOGEMENTS[2]],
  ["Salarié du privé", SITUATIONS_PRO[0]],
  ["Agent de la fonction publique", SITUATIONS_PRO[1]],
  ["Indépendant / profession libérale", SITUATIONS_PRO[2]],
  ["Chef d'entreprise", SITUATIONS_PRO[3]],
  ["Retraité", SITUATIONS_PRO[4]],
  ["Célibataire", SITUATIONS_FAMILIALES[0]],
  ["Marié(e)", SITUATIONS_FAMILIALES[1]],
  ["Divorcé(e)", SITUATIONS_FAMILIALES[2]],
  ["Séparé(e)", SITUATIONS_FAMILIALES[3]],
  ["Veuf / veuve", SITUATIONS_FAMILIALES[4]],
  ["Madame", CIVILITES[0]],
  ["Monsieur", CIVILITES[1]],
  ["Autre", CIVILITES[2]],
  ["Grèce", "Griechenland"],
]);

export function formatApplicationLabel(value: string) {
  return LEGACY_APPLICATION_LABELS.get(value) ?? value;
}

/* ---------- Statuts admin ---------- */

export const STATUTS: Record<
  DemandeStatut,
  { label: string; className: string }
> = {
  nouvelle: { label: "Neu", className: "bg-amber-soft text-ink" },
  en_cours: { label: "In Bearbeitung", className: "bg-ivory text-crimson-deep" },
  acceptee: { label: "Angenommen", className: "bg-crimson text-ivory" },
  refusee: { label: "Abgelehnt", className: "bg-red-100 text-red-800" },
  archivee: { label: "Archiviert", className: "bg-line/60 text-ink/60" },
};

/* ---------- Contenu éditorial ---------- */

export const SOLUTIONS = [
  {
    slug: "pret-personnel",
    titre: "Privatkredit",
    resume:
      "Frei verfügbares Budget für Ihr Vorhaben, etwa ein Auto, eine Renovierung, ein Studium oder eine Familienfeier.",
    montant: "1 000 € – 75 000 €",
    duree: "12 bis 84 Monate",
    points: [
      "Kein Verwendungsnachweis erforderlich",
      "Feste Monatsrate vor Vertragsabschluss bekannt",
      "Vorläufige Rückmeldung am selben Tag",
    ],
  },
  {
    slug: "pret-professionnel",
    titre: "Geschäftskredit",
    resume:
      "Finanzieren Sie Warenbestände, Ausrüstung oder laufende Betriebsausgaben und schonen Sie Ihre Liquidität.",
    montant: "5 000 € – 500 000 €",
    duree: "12 bis 96 Monate",
    points: [
      "Prüfung anhand Ihres tatsächlichen Umsatzes",
      "Tilgungsaufschub von drei Monaten möglich",
      "Feste Ansprechperson bis zur Auszahlung",
    ],
  },
  {
    slug: "pret-immobilier",
    titre: "Immobilienfinanzierung",
    resume:
      "Ob Kauf, Neubau oder Modernisierung, wir verhandeln die Konditionen mit unseren Partnerbanken.",
    montant: "20 000 € – 150 000 000 €",
    duree: "60 bis 240 Monate",
    points: [
      "Vergleich mehrerer Bankangebote",
      "Begleitung bis zum Notartermin",
      "Gesonderte Verhandlung der Kreditversicherung",
    ],
  },
];

export const ETAPES = [
  {
    titre: "Monatsrate berechnen",
    texte:
      "Wählen Sie Betrag und Laufzeit. Ihre geschätzte Monatsrate erscheint sofort und unverbindlich.",
  },
  {
    titre: "Antrag einreichen",
    texte:
      "Das Online-Formular lässt sich in weniger als fünf Minuten ausfüllen.",
  },
  {
    titre: "Prüfung des Antrags",
    texte:
      "Wir prüfen Ihre Angaben und holen Angebote unserer Finanzierungspartner ein.",
  },
  {
    titre: "Auszahlung erhalten",
    texte:
      "Nach der elektronischen Unterschrift wird die Überweisung innerhalb von 72 Arbeitsstunden veranlasst.",
  },
];

export const TEMOIGNAGES = [
  {
    nom: "Bolormaa B.",
    role: "Händlerin, Ulaanbaatar",
    texte:
      "Ich habe meinen Antrag am Dienstagabend gestellt und am nächsten Morgen eine Antwort bekommen. Mein Berater hat mir jede Zeile des Vertrags erklärt.",
  },
  {
    nom: "Temüülen G.",
    role: "Tischler, Erdenet",
    texte:
      "Ich brauchte vor der Hauptsaison eine Maschine. Durch den dreimonatigen Tilgungsaufschub konnte ich mit der Produktion beginnen, bevor die erste Rate fällig wurde.",
  },
  {
    nom: "Sarangerel D.",
    role: "Selbstständige Krankenpflegerin, Darkhan",
    texte:
      "Ich konnte drei Angebote samt Gesamtkosten direkt vergleichen und in Ruhe entscheiden.",
  },
  {
    nom: "Bat-Erdene N.",
    role: "Geschäftsführer eines mittelständischen Unternehmens, Ulaanbaatar",
    texte:
      "Ich wusste bei jedem Schritt, wie weit mein Antrag war. Bei früheren Anträgen war das anders.",
  },
  {
    nom: "Enkhjin T.",
    role: "Lehrerin, Kharkhorin",
    texte:
      "Ich brauchte nur meinen Ausweis und einen Kontoauszug. Die angekündigte Monatsrate entspricht genau dem Betrag, den ich bezahle.",
  },
];

export const FAQ = [
  {
    question: "Was macht FinanzDirekt?",
    reponse:
      "FinanzDirekt vermittelt Finanzierungen. Wir bereiten Ihren Kreditantrag vor und leiten ihn an unsere Partnerinstitute weiter, die Ihnen auf Grundlage Ihrer Angaben ein Angebot machen können.",
  },
  {
    question: "Wie viel kann ich leihen?",
    reponse:
      "Je nach Vorhaben und Rückzahlungsfähigkeit sind Beträge von 1.000 € bis 150.000.000 € möglich. Falls der gewünschte Betrag nicht finanzierbar ist, prüfen wir eine Alternative.",
  },
  {
    question: "Wie wird die Vermittlung vergütet?",
    reponse:
      "Der Kreditrechner ist kostenlos. Angaben zu etwaigen Bearbeitungsgebühren finden Sie im Antragsformular.",
  },
  {
    question: "Welche Voraussetzungen gelten für einen Antrag?",
    reponse:
      "Sie müssen volljährig sein, ein regelmäßiges Einkommen nachweisen und über ein Konto auf Ihren Namen sowie eine gültige E-Mail-Adresse und Telefonnummer verfügen.",
  },
  {
    question: "Kann ich alles online erledigen?",
    reponse:
      "Ja. Sie können den Antrag stellen, Nachweise einreichen und den Vertrag online unterschreiben. Vor der Unterschrift bieten wir ein telefonisches Gespräch an.",
  },
  {
    question: "Welche Unterlagen benötige ich?",
    reponse:
      "Sie benötigen einen gültigen Ausweis, Einkommensnachweise der letzten drei Monate und einen Kontoauszug. Für Immobilien- oder Geschäftskredite können weitere Unterlagen erforderlich sein.",
  },
];
