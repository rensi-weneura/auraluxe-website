import ProductDetails from "@/components/ProductDetails/ProductDetails";


export const metadata = {
    title: "Products | AURA",
    description:
        "Explore luxury furniture and curated home decor crafted with premium materials and timeless designs.",
};

export default function ProductsPage() {
    return (
        <main>
            <ProductDetails />
        </main>
    );
}
