"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";

import heroImg1 from "../../image/herosec.avif";
import heroImg2 from "../../image/bgimg2.webp";
import heroImg3 from "../../image/bgimg3.webp";

const heroSlides = [
  { src: heroImg1, alt: "A warm, styled living room with AURA home decor" },
  { src: heroImg2, alt: "Contemporary living room styled with natural textures" },
  { src: heroImg3, alt: "Sunlit lounge interior with handcrafted accents" },
];

const emptySubscribe = () => () => { };

export default function HeroSection() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  return (
    <section className="section-dark hero-section">
      <div className="hero-frame">
        <div className="hero-arch">
          {mounted ? (
            <Swiper
              modules={[Autoplay, EffectFade]}
              effect="fade"
              fadeEffect={{ crossFade: true }}
              autoplay={{ delay: 3500, disableOnInteraction: false }}
              speed={1200}
              loop
              allowTouchMove={false}
              className="hero-swiper"
            >
              {heroSlides.map((slide, index) => (
                <SwiperSlide key={slide.alt} className="hero-slide">
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    priority={index === 0}
                    sizes="100vw"
                    className="hero-arch-image"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div className="hero-slide swiper-slide-active">
              <Image
                src={heroSlides[0].src}
                alt={heroSlides[0].alt}
                fill
                priority
                sizes="100vw"
                className="hero-arch-image"
              />
            </div>
          )}
        </div>

        <div className="hero-overlay" aria-hidden="true" />

        <div className="hero-content container mx-auto px-4">
          <div className="hero-heading-group">
            <p className="hero-eyebrow">
              <span className="hero-eyebrow-dot" aria-hidden="true" />
              Crafted with intention
            </p>
            <h1 className="hero-title">
              <span className="hero-title-line">TIMELESS</span>
              <span className="hero-title-line hero-title-line--offset">
                BY DESIGN
              </span>
            </h1>
          </div>

          <div className="hero-bottom">
            <p className="hero-description">
              We design contemporary interiors where architecture, materials,
              and craftsmanship come together to create spaces that feel
              timeless, functional, and deeply personal.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}