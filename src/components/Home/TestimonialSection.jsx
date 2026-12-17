import Image from "next/image";
import decorBg from "../../image/testimonial.png";

const testimonials = [
  {
    initial: "E",
    name: "Elena Vance",
    handle: "@elenavance",
    quote:
      "Popped into the studio on a whim and left with a bag full of stoneware and linens I didn't know I needed.",
  },
  {
    initial: "M",
    name: "Marcus Lind",
    handle: "@marcuslind",
    quote:
      "Delivery was quick and nothing was chipped. The glaze on the ceramic bowls is even warmer in person.",
  },
  {
    initial: "S",
    name: "Sora Takahashi",
    handle: "@soratakahashi",
    quote:
      "Ordered two mugs and a vase. They arrived wrapped so carefully it felt like opening a gift. Already planning my next order.",
  },
  {
    initial: "C",
    name: "Clara Morel",
    handle: "@claramorel",
    quote:
      "The candle smells incredible and the brass holder is even prettier in person. My shelf finally feels finished.",
  },
  {
    initial: "J",
    name: "Julian Reed",
    handle: "@julianreed",
    quote:
      "Real materials, thoughtful proportions, and honest craftsmanship. Half my dining table now comes from AuraLuxe.",
  },
];

function SocialIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="testimonial-social-icon"
      aria-hidden="true"
    >
      <path d="M22 5.92a8.2 8.2 0 0 1-2.36.65 4.12 4.12 0 0 0 1.81-2.27 8.24 8.24 0 0 1-2.61 1 4.11 4.11 0 0 0-7 3.74A11.66 11.66 0 0 1 3.39 4.7a4.1 4.1 0 0 0 1.27 5.48 4.07 4.07 0 0 1-1.86-.51v.05a4.11 4.11 0 0 0 3.29 4.03 4.13 4.13 0 0 1-1.85.07 4.11 4.11 0 0 0 3.84 2.85A8.25 8.25 0 0 1 2 18.38a11.63 11.63 0 0 0 6.29 1.84c7.55 0 11.68-6.25 11.68-11.68 0-.18 0-.35-.01-.53A8.35 8.35 0 0 0 22 5.92Z" />
    </svg>
  );
}

function TestimonialCard({ item }) {
  return (
    <article className="testimonial-card">
      <div className="testimonial-card-header">
        <div className="testimonial-author">
          <span className="testimonial-avatar" aria-hidden="true">
            {item.initial}
          </span>
          <div>
            <p className="testimonial-name">{item.name}</p>
            <p className="testimonial-handle">{item.handle}</p>
          </div>
        </div>
        <SocialIcon />
      </div>
      <p className="testimonial-quote">{item.quote}</p>
    </article>
  );
}

export default function TestimonialSection() {
  return (
    <section
      className="section-light testimonial-section pt-80"
      aria-labelledby="testimonial-heading"
    >
      <div className="testimonial-bg" aria-hidden="true">
        <Image
          src={decorBg}
          alt=""
          fill
          sizes="100vw"
          className="testimonial-bg-image"
        />
      </div>

      <div className="testimonial-inner">
        <div className="container mx-auto px-4">
          <p className="testimonial-eyebrow">Testimonials</p>
          <h2 id="testimonial-heading" className="testimonial-heading">
            Kind words from our customers.
          </h2>
        </div>

        <div className="testimonial-marquee">
          <div className="testimonial-track">
            {testimonials.map((item) => (
              <TestimonialCard key={item.handle} item={item} />
            ))}
            {testimonials.map((item) => (
              <div key={`${item.handle}-dup`} aria-hidden="true">
                <TestimonialCard item={item} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
