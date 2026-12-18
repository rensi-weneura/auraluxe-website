import Image from "next/image";
import pencilSketchImg from "../../image/pencilbg.png";
import realVaseImg from "../../image/realimage.png";

const studios = [
  {
    name: "Creative Hub",
    city: "SoHo, New York",
    address: "142 Mercer Street, NY 10012",
    email: "studio@auraluxe.com",
    phone: "+1 (212) 555-0148",
    hours: [
      "Monday – Friday 09:00 – 20:30",
      "Saturday 09:00 – 18:00",
    ],
  },
  {
    name: "Design Studio",
    city: "Brooklyn, New York",
    address: "68 Jay Street, NY 11201",
    email: "atelier@auraluxe.com",
    phone: "+1 (718) 555-0192",
    hours: [
      "Monday – Friday 08:30 – 19:00",
      "Saturday 09:00 – 17:00",
    ],
  },
];

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="contact-studio-icon" aria-hidden="true">
      <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="contact-studio-icon" aria-hidden="true">
      <path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 2v.2l8 4.8 8-4.8V7H4Zm16 10V9.5l-7.48 4.49a1 1 0 0 1-1.04 0L4 9.5V17h16Z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="contact-studio-icon" aria-hidden="true">
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
    </svg>
  );
}

function StudioHours({ hours, className = "" }) {
  return (
    <div className={`contact-studio-col ${className}`}>
      <h3 className="contact-hours-title">Opening Hours</h3>
      <div className="contact-hours-list">
        {hours.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </div>
  );
}

function StudioColumn({ studio }) {
  return (
    <div className="contact-studio-col">
      <h2 className="contact-studio-title">{studio.name}</h2>
      <p className="contact-studio-city">{studio.city}</p>

      <div className="contact-studio-list">
        <span className="contact-studio-item">
          <PinIcon />
          <span>{studio.address}</span>
        </span>
        <a href={`mailto:${studio.email}`} className="contact-studio-item">
          <MailIcon />
          <span>{studio.email}</span>
        </a>
        <a href={`tel:${studio.phone.replace(/[^+\d]/g, "")}`} className="contact-studio-item">
          <PhoneIcon />
          <span>{studio.phone}</span>
        </a>
      </div>

      <StudioHours hours={studio.hours} className="hidden! lg:flex!" />
    </div>
  );
}

export default function ContactStudiosSection() {
  return (
    <section className="section-sand contact-studios pb-50" aria-label="Studio locations and hours">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 items-start gap-6 sm:gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="col-span-1 lg:col-span-4">
            <StudioColumn studio={studios[0]} />
          </div>

          <div className="contact-sketch-wrap col-span-2 order-2 justify-self-center lg:order-none lg:col-span-4" tabIndex={0}>
            <Image
              src={pencilSketchImg}
              alt="Pencil sketch of AURA ceramic vase and botanicals"
              sizes="240px"
              className="contact-sketch-img"
            />
            <Image
              src={realVaseImg}
              alt="AURA ceramic vase and botanicals"
              sizes="240px"
              className="contact-real-img"
            />
          </div>

          <div className="col-span-1 order-1 lg:order-none lg:col-span-4">
            <StudioColumn studio={studios[1]} />
          </div>

          <div className="col-span-1 order-3 lg:hidden">
            <StudioHours hours={studios[0].hours} />
          </div>

          <div className="col-span-1 order-4 lg:hidden">
            <StudioHours hours={studios[1].hours} />
          </div>
        </div>
      </div>
    </section>
  );
}
