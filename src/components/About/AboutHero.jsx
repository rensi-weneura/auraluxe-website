import Image from "next/image";
import heroImg from "../../image/aboutusbg.png";

export default function AboutHero() {
  return (
    <section className="section-light about-hero pb-50" aria-labelledby="about-story-heading">
      <div className="container mx-auto px-4">
        <h1 id="about-story-heading" className="about-hero-title">
          A home should feel calm.
        </h1>
        <p className="about-hero-lead">
          AURA is a contemporary home decor studio built around timeless,
          functional pieces we would happily keep at home.
        </p>


        <Image
          src={heroImg}
          alt="Calm living room styled with AURA decor pieces"
          priority
          className="about-hero-img"
        />

      </div>
    </section>
  );
}
