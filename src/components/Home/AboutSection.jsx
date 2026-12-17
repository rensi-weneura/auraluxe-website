import Image from "next/image";
import Link from "next/link";
import leftImg from "../../image/gallery1.jpg";
import rightImg from "../../image/gallery2.jpg";

export default function AboutSection() {
  return (
    <section
      className="section-sand-reverse pt-50 overflow-hidden"
      aria-labelledby="about-heading"
    >
      <div className="w-full px-4 lg:px-0">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left image (aligned higher) */}
          <div className="hidden lg:col-span-3 lg:block lg:self-start">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border bg-surface">
              <Image
                src={leftImg}
                alt="Curated living space by AURA"
                fill
                sizes="22vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Center editorial copy */}
          <div className="mx-auto max-w-2xl text-center lg:col-span-6 lg:py-8">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-accent">
              About Aura
            </p>
            <h2
              id="about-heading"
              className="font-serif text-3xl font-normal uppercase leading-tight tracking-wide text-text md:text-4xl lg:text-[2.65rem]"
            >
              Design Philosophy &amp; Vision at Aura
            </h2>

            <p className="mt-5 text-base leading-relaxed text-text-muted md:text-[1.0625rem]">
              At Aura, we are passionate about shaping spaces into warm,
              enduring interiors. Our curated pieces bring together natural
              materials, quiet proportions, and honest craftsmanship so every
              room feels calm, functional, and deeply personal.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">

              <Link
                href="/about"
                className="common-btn"
              >
                About Us
              </Link>
            </div>
          </div>

          {/* Right image (offset lower) */}
          <div className="hidden lg:col-span-3 lg:block lg:self-end lg:pt-20">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border bg-surface">
              <Image
                src={rightImg}
                alt="Minimalist dining interior by AURA"
                fill
                sizes="22vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Mobile / tablet paired images */}
          <div className="grid grid-cols-2 gap-4 lg:hidden">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border bg-surface">
              <Image
                src={leftImg}
                alt="Curated living space by AURA"
                fill
                sizes="45vw"
                className="object-cover"
              />
            </div>
            <div className="relative mt-6 aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border bg-surface">
              <Image
                src={rightImg}
                alt="Minimalist dining interior by AURA"
                fill
                sizes="45vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
