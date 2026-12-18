import NewArrivalsGrid from "@/components/NewArrivals/NewArrivalsGrid";
import NewArrivalsHero from "@/components/NewArrivals/NewArrivalsHero";

export const metadata = {
  title: "New Arrivals | AURA",
  description:
    "Explore freshly curated home decor and luxury furniture arrivals at AURA.",
};

export default function NewArrivalsPage() {
  return (
    <main>
      <NewArrivalsHero />
      <NewArrivalsGrid />
    </main>
  );
}
