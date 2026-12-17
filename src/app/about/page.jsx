import AboutHero from "@/components/About/AboutHero";
import PillarsSection from "@/components/About/PillarsSection";

export const metadata = {
  title: "About Us | AURA",
  description:
    "Discover the story, design philosophy, and honest craftsmanship behind AURA home decor.",
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <PillarsSection />
    </main>
  );
}
