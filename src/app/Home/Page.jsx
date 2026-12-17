import AboutSection from "@/components/Home/AboutSection";
import BestSellersSection from "@/components/Home/BestSellersSection";
import CategorySection from "@/components/Home/CategorySection";
import CtaSection from "@/components/Home/CtaSection";
import GalleryHero from "@/components/Home/GalleryHero";
import HeroSection from "@/components/Home/HeroSection";
import NewArrivalsSection from "@/components/Home/NewArrivalsSection";
import TestimonialSection from "@/components/Home/TestimonialSection";

export default function Home() {
    return (
        <main>
            <HeroSection />
            <CategorySection />
            <NewArrivalsSection />
            <BestSellersSection />
            <GalleryHero />
            <AboutSection />
            <CtaSection />
            <TestimonialSection />
        </main>
    );
}
