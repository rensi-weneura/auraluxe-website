"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gallery1Img from "../../image/gallery1.jpg";
import gallery2Img from "../../image/gallery2.jpg";
import gallery3Img from "../../image/gallery3.jpg";
import gallery4Img from "../../image/gellry4.jpg";
import gallery5Img from "../../image/gallery5.jpg";

/* Presets. Change these values to change the feel of the section. */
const config = {
    hover: "lift",
    captions: "hover",
    button: {
        style: "filled",
        size: "md",
        shape: "pill",
        arrow: true,
    },
};

const headlineLines = ["Spaces that feel", "made to be lived in."];

const intro =
    "Home pieces chosen for considered design, lasting comfort, and the details that make a room feel like yours.";

const images = [
    { src: gallery1Img, alt: "Living room", caption: "Living Room" },
    { src: gallery2Img, alt: "Decor", caption: "Decor" },
    { src: gallery3Img, alt: "Bedroom", caption: "Bedroom" },
    { src: gallery4Img, alt: "Dining room", caption: "Dining" },
    { src: gallery5Img, alt: "Kitchen", caption: "Kitchen" },
];

export default function GalleryHero() {
    const sectionRef = useRef(null);
    const rowRef = useRef(null);

    useEffect(() => {
        const el = sectionRef.current;
        const row = rowRef.current;
        if (!el || !row) return;

        let targetP = 0;
        let currentP = 0;
        let targetExit = 0;
        let currentExit = 0;
        let rafId = null;

        const computeTarget = () => {
            const rowRect = row.getBoundingClientRect();
            const vh = window.innerHeight;
            // Keep cards in fanned stack until the row enters view,
            // then split all the way to 1 before reaching the bottom of the page.
            const start = vh * 0.88;
            const end = Math.max(vh * 0.52, vh - rowRect.height - 40);
            const range = Math.max(1, start - end);
            const linear = Math.min(1, Math.max(0, (start - rowRect.top) / range));
            // Smooth ease-out curve for natural deceleration
            targetP = 1 - Math.pow(1 - linear, 2);

            // Exit split, blur, and fade as the row scrolls into the upper viewport
            const exitStart = vh * 0.25;
            const exitEnd = -rowRect.height * 0.45;
            const exitRange = Math.max(1, exitStart - exitEnd);
            targetExit = Math.min(1, Math.max(0, (exitStart - rowRect.top) / exitRange));
        };

        const tick = () => {
            currentP += (targetP - currentP) * 0.12;
            currentExit += (targetExit - currentExit) * 0.12;

            const pDone = Math.abs(targetP - currentP) < 0.001;
            const exitDone = Math.abs(targetExit - currentExit) < 0.001;

            if (pDone) currentP = targetP;
            if (exitDone) currentExit = targetExit;

            el.style.setProperty("--p", currentP.toFixed(4));
            el.style.setProperty("--exit", currentExit.toFixed(4));

            if (pDone && exitDone) {
                rafId = null;
                return;
            }
            rafId = requestAnimationFrame(tick);
        };

        const onScroll = () => {
            computeTarget();
            if (!rafId) {
                rafId = requestAnimationFrame(tick);
            }
        };

        computeTarget();
        currentP = targetP;
        currentExit = targetExit;
        el.style.setProperty("--p", currentP.toFixed(4));
        el.style.setProperty("--exit", currentExit.toFixed(4));

        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);

        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, []);

    const mid = (images.length - 1) / 2;

    return (
        <section ref={sectionRef} className="section-sand gallery-hero pt-50" data-hover={config.hover} data-captions={config.captions}>
            <div className="gallery-inner container mx-auto px-4">
                <h2 className="gallery-title">
                    {headlineLines.map((line) => (
                        <span key={line} className="gallery-line">
                            {line}
                        </span>
                    ))}
                </h2>


                <div
                    ref={rowRef}
                    className="gallery-row mx-auto grid max-w-xl grid-cols-2 justify-items-center gap-6 md:flex md:max-w-none md:flex-nowrap md:justify-center md:gap-3 lg:gap-5"
                >
                    {images.map((item, i) => {
                        const off = i - mid;

                        return (
                            <div
                                key={item.caption}
                                className={`gallery-slot ${i === 2 ? "col-span-2 md:col-span-1" : ""}`}
                                style={{
                                    "--off": off,
                                    "--abs-off": Math.abs(off),
                                    zIndex: Math.round(10 - Math.abs(off)),
                                }}
                            >
                                <div
                                    className="gallery-card"
                                    style={{ "--r": `${off * 5}deg` }}
                                >
                                    <Image
                                        src={item.src}
                                        alt={item.alt}
                                        fill
                                        sizes="(min-width: 1024px) 18vw, (min-width: 640px) 25vw, 42vw"
                                        className="gallery-card-img"
                                    />
                                    <span className="gallery-caption">{item.caption}</span>
                                </div>
                            </div>
                        );
                    })}
                </div>
                <Link
                    href="/products"
                    className="common-btn"
                    data-style={config.button.style}
                    data-size={config.button.size}
                    data-shape={config.button.shape}
                >
                    Explore collection
                </Link>
            </div>
        </section>
    );
}