import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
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
    locale: "es_ES",
    type: "website",
  },
};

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
