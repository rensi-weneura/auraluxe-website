import Image from "next/image";
import Link from "next/link";
import livingRoomImg from "../../image/living-room.webp";
import decorImg from "../../image/decor.jpg";
import bedroomImg from "../../image/bedroom.jpg";
import furnishingImg from "../../image/furnishing.jpg";
import diningImg from "../../image/dining.jpg";
import tablewareImg from "../../image/tableware.jpg";
import kitchenImg from "../../image/kitchen.jpg";
import bathAndLaundryImg from "../../image/bathandlaundry.jpg";

const categories = [
    { label: "Living Room", href: "/living-room", image: livingRoomImg },
    { label: "Decor", href: "/decor", image: decorImg },
    { label: "Bedroom", href: "/bedroom", image: bedroomImg },
    { label: "Furnishings", href: "/furnishings", image: furnishingImg },
    { label: "Dining Room", href: "/dining-room", image: diningImg },
    { label: "Tableware", href: "/tableware", image: tablewareImg },
    { label: "Kitchen", href: "/kitchen", image: kitchenImg },
    { label: "Bath & Laundry", href: "/bath-laundry", image: bathAndLaundryImg },
];

export default function CategorySection() {
    return (
        <section className="section-light category-section pt-50" aria-labelledby="category-heading">
            <div className="container mx-auto px-4">
                <p className="category-eyebrow">Shop by room</p>
                <h2 id="category-heading" className="sr-only">
                    Shop by category
                </h2>

                <ul className="category-strip">
                    {categories.map((item, index) => (
                        <li
                            key={item.label}
                            className="category-item"
                            style={{ animationDelay: `${0.1 * index}s` }}
                        >
                            <Link href={item.href} className="category-link">
                                <span className="category-circle">
                                    {item.badge ? (
                                        <span className="category-badge">
                                            Clearance
                                            <strong>sale</strong>
                                        </span>
                                    ) : (
                                        <Image
                                            src={item.image}
                                            alt={item.label}
                                            fill
                                            sizes="110px"
                                            className="category-image"
                                        />
                                    )}
                                </span>
                                <span className="category-label">{item.label}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}