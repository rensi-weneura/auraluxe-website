"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import img1 from "../../image/gallery5.jpg";
import img2 from "../../image/gallery1.jpg";
import img3 from "../../image/gallery2.jpg";
import img4 from "../../image/gallery3.jpg";
import img5 from "../../image/gellry4.jpg";

const productImages = [
  { src: img1, alt: "Modular Bouclé Sofa — front view" },
  { src: img2, alt: "Modular Bouclé Sofa — living room angle" },
  { src: img3, alt: "Modular Bouclé Sofa — fabric detail" },
  { src: img4, alt: "Modular Bouclé Sofa — side profile" },
  { src: img5, alt: "Modular Bouclé Sofa — styled interior" },
];

export default function ProductDetails() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = productImages[activeIndex];

  return (
    <section
      className="section-light product-details-section"
      aria-labelledby="product-details-heading"
    >
      <div className="container mx-auto px-4">
        <div className="product-details-grid">
          {/* Left: 5 vertical thumbnails + main product image */}
          <div className="product-details-gallery">
            <div className="product-details-thumbs" role="tablist" aria-label="Product images">
              {productImages.map((img, index) => (
                <button
                  key={img.alt}
                  type="button"
                  role="tab"
                  aria-selected={activeIndex === index}
                  onClick={() => setActiveIndex(index)}
                  className={`product-details-thumb ${
                    activeIndex === index ? "product-details-thumb--active" : ""
                  }`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={96}
                    height={96}
                    className="product-details-thumb-img"
                  />
                </button>
              ))}
            </div>

            <div className="product-details-media">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                priority
                className="product-details-img"
              />
            </div>
          </div>

          {/* Right: Name, price, description, Contact Us button */}
          <div className="product-details-info">
            <p className="product-details-eyebrow">Living Room</p>
            <h1 id="product-details-heading" className="product-details-title">
              Modular Bouclé Sofa
            </h1>
            <p className="product-details-price">$1,290</p>
            <p className="product-details-desc">
              Upholstered in tactile ivory bouclé over a solid kiln-dried oak
              frame, this modular sofa brings quiet warmth and deep, everyday
              comfort to contemporary living spaces. Thoughtful proportions allow
              it to anchor open rooms effortlessly while aging with grace.
            </p>

            <div className="product-details-actions">
              <Link
                href="/contact"
                className="common-btn"
                data-style="filled"
                data-size="md"
                data-shape="pill"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
