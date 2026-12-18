import Image from "next/image";
import storyImg from "../../image/story.jpg";
import visionImg from "../../image/vision.jpg";
import missionImg from "../../image/mission.jpg";
import valuesImg from "../../image/values.jpg";

const pillars = [
    {
        no: "01",
        title: "Our Story",
        text: "AURA started with a simple belief: a home should reflect the people who live in it. We began by choosing pieces that feel warm, honest, and built to last.",
        position: "pillar-1",
        image: storyImg,
        alt: "Warm living space styled by AURA",
    },
    {
        no: "02",
        title: "Our Vision",
        text: "A home that feels considered, comfortable, and entirely yours, wherever you live.",
        position: "pillar-2",
        image: visionImg,
        alt: "Minimalist stoneware and dining interior",
    },
    {
        no: "03",
        title: "Our Mission",
        text: "To curate and design home pieces that balance craftsmanship, comfort, and everyday function.",
        position: "pillar-3",
        image: missionImg,
        alt: "Handcrafted furnishings and tactile textiles",
    },
    {
        no: "04",
        title: "Our Values",
        text: "Craftsmanship, honesty, timeless design, and care for every customer and every room.",
        position: "pillar-4",
        image: valuesImg,
        alt: "Timeless natural materials in an AURA room",
    },
];

export default function PillarsSection() {
    return (
        <section className="section-light pillars pb-50" aria-labelledby="pillars-heading">
            <div className="pillars-inner">
                <p className="pillars-eyebrow">About AURA</p>
                <h2 id="pillars-heading" className="pillars-heading">
                    Designed to feel like home
                </h2>

                <div className="pillars-grid">
                    {pillars.map((item) => (
                        <article key={item.title} className={`pillar ${item.position}`}>
                            <span className="pillar-cross" aria-hidden="true" />
                            <div className="pillar-media" aria-hidden="true">
                                <Image
                                    src={item.image}
                                    alt={item.alt}
                                    fill
                                    sizes="(min-width: 1024px) 25vw, 100vw"
                                    className="pillar-img"
                                />
                            </div>
                            <span className="pillar-no">{item.no}</span>
                            <h3 className="pillar-title">{item.title}</h3>
                            <p className="pillar-text">{item.text}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
