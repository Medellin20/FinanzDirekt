import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Atouts,
  BandeauCta,
  Etapes,
  Faq,
  Hero,
  Solutions,
  Temoignages,
} from "@/components/Sections";
import { getPublicSettings } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const settings = await getPublicSettings();

  return (
    <>
      <Header settings={settings} />
      <main>
        <Hero settings={settings} />
        <Solutions />
        <Etapes />
        <Atouts />
        <Temoignages />
        <Faq />
        <BandeauCta />
      </main>
      <Footer settings={settings} />
    </>
  );
}
