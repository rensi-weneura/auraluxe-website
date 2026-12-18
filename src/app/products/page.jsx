import ProductsGrid from "@/components/Products/ProductsGrid";
import ProductsHero from "@/components/Products/ProductsHero";

export const metadata = {
  title: "Products | AURA",
  description:
    "Explore luxury furniture and curated home decor crafted with premium materials and timeless designs.",
};

export default function ProductsPage() {
  return (
    <main>
      <ProductsHero />
      <ProductsGrid />
    </main>
  );
}
