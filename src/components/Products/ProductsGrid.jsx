import Image from "next/image";
import Link from "next/link";
import livingImg from "../../image/gallery1.jpg";
import decorImg from "../../image/gallery2.jpg";
import bedroomImg from "../../image/gallery3.jpg";
import furnishingImg from "../../image/gellry4.jpg";
import diningImg from "../../image/gallery5.jpg";
import tablewareImg from "../../image/bgimage.jpg";
import kitchenImg from "../../image/bgimg2.webp";
import bathImg from "../../image/bgimg3.webp";

const products = [
  { title: "Modular Bouclé Sofa", image: livingImg },
  { title: "Travertine Table Lamp", image: decorImg },
  { title: "Linen Duvet Ensemble", image: bedroomImg },
  { title: "Merino Wool Throw", image: furnishingImg },
  { title: "Solid Oak Dining Table", image: diningImg },
  { title: "Stoneware Dinner Set", image: tablewareImg },
  { title: "Artisan Kitchen Edit", image: kitchenImg },
  { title: "Organic Cotton Towels", image: bathImg },
];

const sortNames = [
  "Featured",
  "Most relevant",
  "Best selling",
  "Alphabetically, A-Z",
  "Alphabetically, Z-A",
  "Price, low to high",
  "Price, high to low",
];

export default function ProductsGrid() {
  return (
    <section className="section-sand products-grid-section" aria-label="Product catalog">
      <div className="container mx-auto px-4">
        <div className="products-toolbar">
          <div className="products-controls">
            <span className="products-filter-btn">
              <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                <path d="M3 5h14v1.5H3V5Zm2.5 4.25h9v1.5h-9v-1.5Zm3 4.25h3V15h-3v-1.5Z" />
              </svg>
              <span>Filter</span>
            </span>

            <details className="relative">
              <summary className="products-sort-btn list-none">
                <span>Sort By</span>
                <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
                    clipRule="evenodd"
                  />
                </svg>
              </summary>

              <ul className="products-dropdown products-dropdown--sort">
                {sortNames.map((name, index) => (
                  <li
                    key={name}
                    className={`products-dropdown-item ${
                      index === 0 ? "products-dropdown-item--active" : ""
                    }`}
                  >
                    {index === 0 ? `— ${name}` : name}
                  </li>
                ))}
              </ul>
            </details>
          </div>

          <p className="products-count">{products.length} products</p>
        </div>

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-12">
          {products.map((item) => (
            <Link
              key={item.title}
              href="/Productdetails"
              className="product-card sm:col-span-6 md:col-span-3"
            >
              <div className="product-card-media">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 768px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="product-card-img"
                />
                <span className="product-card-btn">View Details</span>
              </div>
              <h2 className="product-card-title">{item.title}</h2>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
