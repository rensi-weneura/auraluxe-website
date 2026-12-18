import Image from "next/image";
import Link from "next/link";
import decorImg from "../../image/gallery1.jpg";
import tablewareImg from "../../image/gallery2.jpg";
import furnishingImg from "../../image/gallery3.jpg";
import bedroomImg from "../../image/gellry4.jpg";

const arrivals = [
  {
    title: "Travertine Table Lamp",
    category: "Lighting & Decor",
    price: "$185",
    href: "/products/travertine-table-lamp",
    image: decorImg,
  },
  {
    title: "Stoneware Vessel Set",
    category: "Tableware",
    price: "$120",
    href: "/products/stoneware-vessel-set",
    image: tablewareImg,
  },
  {
    title: "Woven Bouclé Cushion",
    category: "Furnishings",
    price: "$78",
    href: "/products/woven-boucle-cushion",
    image: furnishingImg,
  },
  {
    title: "Linen Duvet Ensemble",
    category: "Bedroom",
    price: "$290",
    href: "/products/linen-duvet-ensemble",
    image: bedroomImg,
  },
];

export default function NewArrivalsSection() {
  return (
    <section
      className="section-sand pt-50"
      aria-labelledby="new-arrivals-heading"
    >
      <div className="container mx-auto px-4">
        {/* Section header row */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-accent">
              New Arrivals
            </p>
            <h2
              id="new-arrivals-heading"
              className="font-serif text-3xl font-normal leading-tight text-text md:text-4xl"
            >
              Freshly Curated Pieces
            </h2>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary-hover"
          >
            <span>View all arrivals</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* 4-column row (1 col mobile, 2 col tablet, 4 col desktop) */}
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {arrivals.map((item) => (
            <Link key={item.title} href="/Productdetails" className="group block">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-surface transition-all duration-300 group-hover:-translate-y-1">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <h3 className="product-wrap mt-3 text-center font-normal text-text transition-colors group-hover:text-primary">
                {item.title}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
