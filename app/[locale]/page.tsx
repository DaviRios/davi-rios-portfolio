import { notFound } from "next/navigation";
import { MotionLayer } from "@/components/motion/motion-layer";
import { Contact } from "@/components/portfolio/contact";
import { Experience } from "@/components/portfolio/experience";
import { Header } from "@/components/portfolio/header";
import { Hero } from "@/components/portfolio/hero";
import { getDictionary, isLocale } from "@/components/portfolio/i18n";
import { Profile } from "@/components/portfolio/profile";
import { Projects } from "@/components/portfolio/projects";
import { Showcase } from "@/components/portfolio/showcase";
import { Skills } from "@/components/portfolio/skills";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <main>
      <MotionLayer />
      <Header dict={dict} locale={locale} />
      <Hero dict={dict} />
      <Projects copy={dict.projects} />
      <Showcase copy={dict.showcase} />
      <Experience dict={dict} />
      <Skills dict={dict} />
      <Profile dict={dict} />
      <Contact dict={dict} />
    </main>
  );
}
