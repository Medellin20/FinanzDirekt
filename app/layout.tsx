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
    default: "FinanzDirekt",
    template: "%s · FinanzDirekt",
  },
  description:
    "Berechnen Sie Ihre Kreditrate und stellen Sie Ihren Antrag online. FinanzDirekt vermittelt Privatkredite, Geschäftskredite und Immobilienfinanzierungen.",
  openGraph: {
    title: "FinanzDirekt",
    description:
      "Berechnen Sie Ihre Rate und stellen Sie Ihren Finanzierungsantrag online.",
    locale: "de_DE",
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
      lang="de-DE"
      className={openSans.variable}
    >
      <body>{children}</body>
    </html>
  );
}
