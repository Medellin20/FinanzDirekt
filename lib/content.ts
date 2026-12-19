import type { DemandeStatut } from "./types";

/* ---------- Formatage & calculs financiers ---------- */

export function formatMontant(value: number, _devise = "EUR") {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

export function formatZins(value: number) {
  return new Intl.NumberFormat("es-ES", {
    style: "percent",
    maximumFractionDigits: 4,
  }).format(value / 100);
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleString("es-ES", {
    timeZone: "Europe/Madrid",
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
  "Préstamo personal",
  "Préstamo profesional",
  "Financiación hipotecaria",
  "Préstamo para coche",
  "Financiación empresarial",
  "Reunificación de deudas",
  "Financiación a corto plazo",
];

export const DUREES = Array.from({ length: 20 }, (_, index) => (index + 1) * 12);

export const LOGEMENTS = ["De alquiler", "En propiedad", "En casa de terceros"];

export const SITUATIONS_PRO = [
  "Empleado del sector privado",
  "Empleado público",
  "Autónomo o profesional liberal",
  "Empresario",
  "Jubilado",
];

export const SITUATIONS_FAMILIALES = [
  "Soltero/a",
  "Casado/a",
  "Divorciado/a",
  "Separado/a",
  "Viudo/a",
];

export const CIVILITES = ["Sra.", "Sr.", "Otro"];

const LEGACY_APPLICATION_LABELS = new Map<string, string>([
  ["Deutschland", "Alemania"],
  ["Griechenland", "Grecia"],
  ["Privatkredit", TYPES_PRET[0]],
  ["Geschäftskredit", TYPES_PRET[1]],
  ["Immobilienfinanzierung", TYPES_PRET[2]],
  ["Autokredit", TYPES_PRET[3]],
  ["Unternehmensfinanzierung", TYPES_PRET[4]],
  ["Umschuldung", TYPES_PRET[5]],
  ["Kurzfristige Finanzierung", TYPES_PRET[6]],
  ["Zur Miete", LOGEMENTS[0]],
  ["Wohneigentum", LOGEMENTS[1]],
  ["Bei anderen untergebracht", LOGEMENTS[2]],
  ["Angestellt in der Privatwirtschaft", SITUATIONS_PRO[0]],
  ["Beschäftigt im öffentlichen Dienst", SITUATIONS_PRO[1]],
  ["Selbstständig oder freiberuflich tätig", SITUATIONS_PRO[2]],
  ["Unternehmerisch tätig", SITUATIONS_PRO[3]],
  ["Im Ruhestand", SITUATIONS_PRO[4]],
  ["Ledig", SITUATIONS_FAMILIALES[0]],
  ["Verheiratet", SITUATIONS_FAMILIALES[1]],
  ["Geschieden", SITUATIONS_FAMILIALES[2]],
  ["Getrennt lebend", SITUATIONS_FAMILIALES[3]],
  ["Verwitwet", SITUATIONS_FAMILIALES[4]],
  ["Frau", CIVILITES[0]],
  ["Herr", CIVILITES[1]],
  ["Andere", CIVILITES[2]],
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
  ["Grèce", "Grecia"],
]);

export function formatApplicationLabel(value: string) {
  return LEGACY_APPLICATION_LABELS.get(value) ?? value;
}

/* ---------- Statuts admin ---------- */

export const STATUTS: Record<
  DemandeStatut,
  { label: string; className: string }
> = {
  nouvelle: { label: "Nueva", className: "bg-amber-soft text-ink" },
  en_cours: { label: "En estudio", className: "bg-ivory text-crimson-deep" },
  acceptee: { label: "Aprobada", className: "bg-crimson text-ivory" },
  refusee: { label: "Rechazada", className: "bg-red-100 text-red-800" },
  archivee: { label: "Archivada", className: "bg-line/60 text-ink/60" },
};

/* ---------- Contenu éditorial ---------- */

export const SOLUTIONS = [
  {
    slug: "pret-personnel",
    titre: "Préstamo personal",
    resume:
      "Utiliza el dinero para comprar un coche, reformar tu casa, estudiar o celebrar un evento familiar.",
    montant: "1 000 € – 75 000 €",
    duree: "12 a 84 meses",
    points: [
      "Sin necesidad de justificar el destino del dinero",
      "Conoce la cuota fija antes de firmar",
      "Primera respuesta en el día",
    ],
  },
  {
    slug: "pret-professionnel",
    titre: "Préstamo profesional",
    resume:
      "Financia existencias, equipos o gastos operativos sin comprometer la liquidez de tu negocio.",
    montant: "5 000 € – 500 000 €",
    duree: "12 a 96 meses",
    points: [
      "Evaluación según tu facturación real",
      "Posibilidad de tres meses de carencia de capital",
      "Un mismo asesor hasta el desembolso",
    ],
  },
  {
    slug: "pret-immobilier",
    titre: "Financiación hipotecaria",
    resume:
      "Negociamos con nuestros bancos colaboradores las condiciones para comprar, construir o reformar tu vivienda.",
    montant: "20 000 € – 150 000 000 €",
    duree: "60 a 240 meses",
    points: [
      "Comparación de varias ofertas bancarias",
      "Acompañamiento hasta la firma ante notario",
      "Negociación independiente del seguro del préstamo",
    ],
  },
];

export const ETAPES = [
  {
    titre: "Calcula tu cuota",
    texte:
      "Elige el importe y el plazo para ver al instante tu cuota mensual estimada, sin compromiso.",
  },
  {
    titre: "Envía tu solicitud",
    texte:
      "Completa el formulario en línea en menos de cinco minutos.",
  },
  {
    titre: "Estudiamos tu solicitud",
    texte:
      "Revisamos tus datos y solicitamos ofertas a nuestras entidades colaboradoras.",
  },
  {
    titre: "Recibe el dinero",
    texte:
      "Tras la firma electrónica, se ordena la transferencia en un plazo de 72 horas laborables.",
  },
];

export const TEMOIGNAGES = [
  {
    nom: "Bolormaa B.",
    role: "Comerciante, Ulán Bator",
    texte:
      "Envié la solicitud el martes por la noche y recibí una respuesta a la mañana siguiente. Mi asesor me explicó el contrato línea por línea.",
  },
  {
    nom: "Temüülen G.",
    role: "Carpintero, Erdenet",
    texte:
      "Necesitaba una máquina antes de la temporada alta. Los tres meses de carencia me permitieron empezar a producir antes del primer pago.",
  },
  {
    nom: "Sarangerel D.",
    role: "Enfermera autónoma, Darkhan",
    texte:
      "Pude comparar tres ofertas con sus costes totales y decidir con calma.",
  },
  {
    nom: "Bat-Erdene N.",
    role: "Director de una mediana empresa, Ulán Bator",
    texte:
      "En cada paso sabía en qué punto estaba mi solicitud. Con otras solicitudes no había sido así.",
  },
  {
    nom: "Enkhjin T.",
    role: "Profesora, Kharkhorin",
    texte:
      "Solo necesité mi documento de identidad y un extracto bancario. La cuota es exactamente la que me indicaron.",
  },
];

export const FAQ = [
  {
    question: "¿Qué hace IberCapital?",
    reponse:
      "IberCapital actúa como intermediario financiero. Preparamos tu solicitud y la enviamos a entidades colaboradoras que pueden hacerte una oferta en función de tus datos.",
  },
  {
    question: "¿Cuánto puedo pedir?",
    reponse:
      "Según tu proyecto y tu capacidad de pago, puedes solicitar entre 1.000 € y 150.000.000 €. Si el importe solicitado no es viable, estudiaremos una alternativa.",
  },
  {
    question: "¿Cuánto cuesta la intermediación?",
    reponse:
      "El simulador es gratuito. En el formulario encontrarás información sobre los posibles gastos de gestión.",
  },
  {
    question: "¿Qué requisitos debo cumplir?",
    reponse:
      "Debes ser mayor de edad, acreditar ingresos regulares y disponer de una cuenta a tu nombre, un correo electrónico válido y un número de teléfono.",
  },
  {
    question: "¿Puedo hacerlo todo en línea?",
    reponse:
      "Sí. Puedes enviar la solicitud, aportar documentos y firmar el contrato en línea. Antes de firmar te ofrecemos una consulta telefónica.",
  },
  {
    question: "¿Qué documentos necesito?",
    reponse:
      "Necesitas un documento de identidad vigente, justificantes de ingresos de los últimos tres meses y un extracto bancario. Para préstamos hipotecarios o profesionales pueden solicitarse otros documentos.",
  },
];
