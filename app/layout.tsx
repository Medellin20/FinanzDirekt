import type { Metadata } from "next";
import { headers } from "next/headers";
import { Open_Sans } from "next/font/google";
import "./globals.css";

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
});

const metadata: Metadata = {
  title: {
    default: "IberCapital",
    template: "%s · IberCapital",
  },
  description:
    "Calcula tu cuota y solicita financiación en línea. IberCapital ofrece servicios de intermediación para préstamos personales, profesionales e hipotecarios.",
  openGraph: {
    title: "IberCapital",
    description:
      "Calcula tu cuota y solicita financiación en línea.",
    siteName: "IberCapital",
    images: [{
      url: "/ibercapital-credito.jpg",
      width: 800,
      height: 800,
      type: "image/jpeg",
      alt: "Símbolo de porcentaje, monedas y calculadora sobre un contrato de préstamo",
    }],
    locale: "es_ES",
    type: "website",
  },
};

export function generateMetadata(): Metadata {
  const siteUrl = process.env.SITE_URL || process.env.URL;
  if (siteUrl) return { ...metadata, metadataBase: new URL(siteUrl) };

  const host = headers().get("host") || "localhost:3000";
  const local = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(host);
  return { ...metadata, metadataBase: new URL(`${local ? "http" : "https"}://${host}`) };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es-ES"
      className={openSans.variable}
    >
      <body>{children}</body>
    </html>
  );
}
