import Image from "next/image";
import Link from "next/link";
import img1 from "../../image/gallery1.jpg";
import img2 from "../../image/gallery2.jpg";
import img3 from "../../image/gallery3.jpg";
import img4 from "../../image/gellry4.jpg";
import img5 from "../../image/gallery5.jpg";
import img6 from "../../image/furnishing.jpg";

export default function CtaSection() {
  return (
    <section
      className="section-sand pt-50 overflow-hidden"
      aria-labelledby="cta-heading"
    >
      <div className="container mx-auto px-4">
        <div className="relative py-8 md:py-12">
          {/* Subtle top corner frame accents */}
          <span
            className="pointer-events-none absolute top-0 left-0 hidden h-8 w-8 border-t-2 border-l-2 border-black md:block"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute top-0 right-0 hidden h-8 w-8 border-t-2 border-r-2 border-black md:block"
            aria-hidden="true"
          />

          {/* Centered slogan & CTA */}
          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-accent">
              Begin With Aura
            </p>
            <h2
              id="cta-heading"
              className="font-serif text-3xl font-normal leading-tight text-text md:text-4xl lg:text-[2.75rem]"
            >
              Start your modular home journey with ease and intelligent design.
            </h2>


          </div>

          {/* Desktop overlapping collage */}
          <div className="relative mt-10 hidden h-[420px] lg:block">
            {/* Far-left top small */}
            <div className="absolute top-0 left-[2%] aspect-square w-[11%] overflow-hidden rounded-xl bg-surface shadow-lg">
              <Image
                src={img1}
                alt="Modular living room accent"
                fill
                sizes="12vw"
                className="object-cover"
              />
            </div>

            {/* Bottom-left tall */}
            <div className="absolute bottom-0 left-[3%] aspect-[4/5] w-[19%] overflow-hidden rounded-xl bg-surface shadow-lg">
              <Image
                src={img6}
                alt="Warm modular furnishings"
                fill
                sizes="20vw"
                className="object-cover"
              />
            </div>

            {/* Mid-left overlapping */}
            <div className="absolute top-[16%] left-[17%] z-10 aspect-square w-[17%] overflow-hidden rounded-xl bg-surface shadow-xl">
              <Image
                src={img3}
                alt="Serene bedroom setup"
                fill
                sizes="18vw"
                className="object-cover"
              />
            </div>

            {/* Center feature card */}
            <div className="absolute bottom-0 left-1/2 z-20 aspect-[4/5] w-[24%] -translate-x-1/2 overflow-hidden rounded-xl bg-surface shadow-2xl">
              <Image
                src={img2}
                alt="Curated interior centerpiece"
                fill
                sizes="25vw"
                className="object-cover"
              />
            </div>

            {/* Mid-right overlapping */}
            <div className="absolute top-[22%] right-[18%] z-10 aspect-square w-[16%] overflow-hidden rounded-xl bg-surface shadow-xl">
              <Image
                src={img4}
                alt="Minimalist dining craftsmanship"
                fill
                sizes="17vw"
                className="object-cover"
              />
            </div>

            {/* Far-right upper */}
            <div className="absolute -top-24 right-[1%] aspect-[4/5] w-[18%] overflow-hidden rounded-xl bg-surface shadow-lg">
              <Image
                src={img5}
                alt="Contemporary kitchen interior"
                fill
                sizes="19vw"
                className="object-cover"
              />
            </div>

            {/* Bottom-right foreground */}
            <div className="absolute right-[3%] bottom-0 z-20 aspect-[4/5] w-[19%] overflow-hidden rounded-xl bg-surface shadow-2xl">
              <Image
                src={img1}
                alt="Styled shelving and warm decor"
                fill
                sizes="20vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Mobile / tablet collage grid */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:hidden">
            {[img1, img3, img2, img4, img6, img5].map((src, index) => (
              <div
                key={index}
                className={`relative aspect-[4/5] overflow-hidden rounded-xl bg-surface ${index % 2 === 1 ? "mt-4" : ""
                  }`}
              >
                <Image
                  src={src}
                  alt="Aura modular interior"
                  fill
                  sizes="(min-width: 640px) 30vw, 45vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="common-btn"
            >
              <span>Start Your Journey</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
