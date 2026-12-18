"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";

import decorImg from "../../image/gallery5.jpg";
import tablewareImg from "../../image/gallery1.jpg";
import diningImg from "../../image/gallery2.jpg";
import furnishingImg from "../../image/gallery3.jpg";
import furnishing from "../../image/gallery1.jpg";
import dining from "../../image/gallery2.jpg";

const bestSellers = [
  { title: "Sculpted Ceramic Vase", href: "/products/sculpted-ceramic-vase", image: decorImg },
  { title: "Artisan Dinnerware Set", href: "/products/artisan-dinnerware-set", image: tablewareImg },
  { title: "Handcrafted Oak Serving Tray", href: "/products/handcrafted-oak-serving-tray", image: diningImg },
  { title: "Merino Wool Throw Blanket", href: "/products/merino-wool-throw-blanket", image: furnishingImg },
  { title: "Merino Throw Blanket", href: "/products/merino-wool-throw-blanket", image: furnishing },
  { title: "Handcrafted Oak Tray", href: "/products/handcrafted-oak-serving-tray", image: dining },
];

const ArrowLeft = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-4 w-4" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
  </svg>
);

const ArrowRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-4 w-4" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
  </svg>
);

export default function BestSellersSection() {
  const containerRef = useRef(null);
  const [offsetAfter, setOffsetAfter] = useState(16);

  useEffect(() => {
    const updateOffset = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const rightSpace = Math.max(16, Math.round(window.innerWidth - rect.right + 16));
      setOffsetAfter(rightSpace);
    };

    updateOffset();
    window.addEventListener("resize", updateOffset);
    return () => window.removeEventListener("resize", updateOffset);
  }, []);

  return (
    <section className="section-sand-reverse best-sellers" aria-labelledby="best-sellers-heading">
      <div ref={containerRef} className="container mx-auto px-4">
        <div className="best-header">
          <div>
            <p className="best-eyebrow">Best Sellers</p>
            <h2 id="best-sellers-heading" className="best-heading">
              Most Loved Pieces
            </h2>
          </div>

          <div className="best-nav">
            <button type="button" aria-label="Previous products" className="best-nav-btn best-nav-prev">
              <ArrowLeft />
            </button>
            <button type="button" aria-label="Next products" className="best-nav-btn best-nav-next">
              <ArrowRight />
            </button>
          </div>
        </div>

        <div className="best-slider">
          <Swiper
            modules={[Navigation]}
            navigation={{ prevEl: ".best-nav-prev", nextEl: ".best-nav-next" }}
            spaceBetween={24}
            slidesPerView={1.15}
            slidesOffsetAfter={offsetAfter}
            breakpoints={{
              640: { slidesPerView: 2.2 },
              1024: { slidesPerView: 3.3 },
              1280: { slidesPerView: 4 },
            }}
            grabCursor
            className="best-swiper"
          >
            {bestSellers.map((item) => (
              <SwiperSlide key={item.title} className="best-slide">
                <Link href="/Productdetails" className="best-card">
                  <div className="best-card-media">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 45vw, 80vw"
                      className="best-card-img"
                    />
                  </div>
                  <h3 className="best-card-title">{item.title}</h3>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}