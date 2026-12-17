import Image from "next/image";
import Heroimage from "../../image/herosec.avif";

export default function HeroSection() {
  return (
    <section className="section-dark hero-section">
      <div className="hero-frame">
        <div className="hero-arch">
          <Image
            src={Heroimage}
            alt="A warm, styled living room with AURA home decor"
            fill
            priority
            className="hero-arch-image"
          />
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