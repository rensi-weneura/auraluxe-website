import Image from "next/image";
import gallery1 from "../../image/gallery1.jpg";
import gallery2 from "../../image/gallery2.jpg";
import gallery3 from "../../image/gallery3.jpg";
import gallery4 from "../../image/gellry4.jpg";
import gallery5 from "../../image/gallery5.jpg";
import livingRoom from "../../image/living-room.webp";
import decor from "../../image/contact1.jpg";
import bedroom from "../../image/bedroom.jpg";
import furnishing from "../../image/furnishing.jpg";
import dining from "../../image/contact2.jpg";
import tableware from "../../image/contactusbg.jpg";
import kitchen from "../../image/kitchen.jpg";

const galleryItems = [
  { src: livingRoom, alt: "Warm living room interior", caption: "Living Room" },
  { src: tableware, alt: "Artisan ceramic tableware", caption: "Tableware" },
  { src: gallery1, alt: "Sunlit lounge seating", caption: "Lounge" },
  { src: bedroom, alt: "Calm linen bedroom", caption: "Bedroom" },
  { src: kitchen, alt: "Contemporary kitchen styling", caption: "Kitchen" },
  { src: gallery2, alt: "Stoneware vessels on oak", caption: "Stoneware" },
  { src: dining, alt: "Minimalist dining table", caption: "Dining Room" },
  { src: gallery3, alt: "Textured bouclé cushions", caption: "Furnishings" },
  { src: decor, alt: "Sculpted shelf decor", caption: "Decor" },
  { src: gallery4, alt: "Layered neutral bedding", caption: "Textiles" },
  { src: furnishing, alt: "Warm timber and wool accents", caption: "Living Details" },
  { src: gallery5, alt: "Curated room corner", caption: "Studio Edit" },
];

export default function GallerySection() {
  return (
    <>
      <section className="section-light gallery-page-hero" aria-labelledby="gallery-page-heading">
        <div className="container mx-auto px-4">
          <p className="gallery-page-eyebrow">Gallery</p>
          <h1 id="gallery-page-heading" className="gallery-page-title">
            Rooms shaped by warmth and intention.
          </h1>
          <p className="gallery-page-lead">
            A visual archive of spaces, textures, and everyday objects styled across
            living rooms, dining tables, and quiet corners.
          </p>
        </div>
      </section>

      <section className="section-sand gallery-masonry-section" aria-label="Curated gallery">
        <div className="container mx-auto px-4">
          <div className="gallery-masonry">
            {galleryItems.map((item) => (
              <figure key={item.caption} className="gallery-masonry-item">
                <Image
                  src={item.src}
                  alt={item.alt}
                  sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
                  className="gallery-masonry-img"
                />
                <figcaption className="gallery-masonry-caption">{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
