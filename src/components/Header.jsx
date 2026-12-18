"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import HeaderLogo from "../image/aura_luxe_logo.png";
import { megaMenuCategories } from "../data/megaMenu";

const navLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Products", href: "/products", hasMega: true },
    { label: "New Arrivals", href: "/new-arrivals" },
    { label: "Contact", href: "/contact" },
];

export default function Header() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const [megaOpen, setMegaOpen] = useState(false);
    const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
    const [mobileActiveCategory, setMobileActiveCategory] = useState(null);
    const closeTimerRef = useRef(null);

    const openMega = () => {
        if (closeTimerRef.current) {
            clearTimeout(closeTimerRef.current);
            closeTimerRef.current = null;
        }
        setMegaOpen(true);
    };

    const scheduleCloseMega = () => {
        if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
        closeTimerRef.current = setTimeout(() => {
            setMegaOpen(false);
        }, 140);
    };

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                setMegaOpen(false);
                setOpen(false);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    return (
        <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
            <div onMouseLeave={scheduleCloseMega}>
                <nav className="glass-header container mx-auto mt-5 flex items-center justify-between rounded-full px-4 py-2.5 md:px-6">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2.5">
                        <Image
                            src={HeaderLogo}
                            alt="AURA logo"
                            className="header-logo"
                        />
                    </Link>

                    {/* Desktop links */}
                    <ul className="hidden items-center gap-8 lg:flex">
                        {navLinks.map((link) => {
                            const isActive =
                                link.href === "/"
                                    ? pathname === "/"
                                    : pathname.startsWith(link.href);

                            if (link.hasMega) {
                                return (
                                    <li key={link.href} onMouseEnter={openMega}>
                                        <button
                                            type="button"
                                            onClick={() => setMegaOpen((prev) => !prev)}
                                            aria-expanded={megaOpen}
                                            aria-controls="products-mega-menu"
                                            className={`nav-link inline-flex items-center gap-1.5 cursor-pointer ${isActive || megaOpen ? "nav-link-active" : ""
                                                }`}
                                        >
                                            <span>{link.label}</span>
                                            <svg
                                                viewBox="0 0 20 20"
                                                fill="currentColor"
                                                className={`h-4 w-4 transition-transform duration-200 ${megaOpen ? "rotate-180" : ""
                                                    }`}
                                                aria-hidden="true"
                                            >
                                                <path
                                                    fillRule="evenodd"
                                                    d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>
                                        </button>
                                    </li>
                                );
                            }

                            return (
                                <li key={link.href} onMouseEnter={() => setMegaOpen(false)}>
                                    <Link
                                        href={link.href}
                                        className={`nav-link ${isActive ? "nav-link-active" : ""}`}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>

                    {/* Desktop CTA */}
                    {/* <div className="hidden lg:block">
                        <Link href="/products" className="common-btn">
                            Shop Now
                        </Link>
                    </div> */}

                    {/* Mobile toggle */}
                    <button
                        type="button"
                        onClick={() => setOpen(!open)}
                        aria-label="Toggle menu"
                        aria-expanded={open}
                        className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
                    >
                        <span
                            className={`mobile-bar ${open ? "translate-y-[4px] rotate-45" : ""}`}
                        />
                        <span
                            className={`mobile-bar ${open ? "-translate-y-[4px] -rotate-45" : ""}`}
                        />
                    </button>
                </nav>

                {/* Desktop Mega Dropdown */}
                {megaOpen && (
                    <div
                        id="products-mega-menu"
                        onMouseEnter={openMega}
                        className="container mx-auto mt-2.5 hidden lg:block"
                    >
                        <div className="glass-header mega-menu-panel rounded-3xl px-8 py-7">
                            <div className="grid grid-cols-2 gap-x-8 gap-y-7 lg:grid-cols-4">
                                {megaMenuCategories.map((category) => (
                                    <div key={category.title}>
                                        <Link
                                            href="/products"
                                            onClick={() => setMegaOpen(false)}
                                            className="mega-menu-heading"
                                        >
                                            {category.title}
                                        </Link>
                                        <ul className="space-y-0.5">
                                            {category.links.map((item) => (
                                                <li key={item.href}>
                                                    <Link
                                                        href="/products"
                                                        onClick={() => setMegaOpen(false)}
                                                        className="mega-menu-link"
                                                    >
                                                        {item.label}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>

                            <div className="mega-menu-footer mt-6 flex flex-wrap items-center justify-between gap-4 pt-4">
                                <p className="text-xs tracking-wider text-cream/70 uppercase">
                                    Curated across 8 rooms &amp; living categories
                                </p>
                                <Link
                                    href="/products"
                                    onClick={() => setMegaOpen(false)}
                                    className="text-xs font-medium tracking-widest text-gold uppercase transition-colors hover:text-light-bronze"
                                >
                                    View All Products →
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Mobile menu */}
            <div
                className={`glass-header mx-auto mt-2 max-h-[80vh] max-w-6xl overflow-y-auto rounded-3xl p-4 lg:hidden ${open ? "block" : "hidden"
                    }`}
            >
                <ul className="flex flex-col gap-1">
                    {navLinks.map((link) => {
                        if (link.hasMega) {
                            return (
                                <li key={link.href}>
                                    <button
                                        type="button"
                                        onClick={() => setMobileProductsOpen((prev) => !prev)}
                                        aria-expanded={mobileProductsOpen}
                                        className="nav-link flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left"
                                    >
                                        <span>{link.label}</span>
                                        <svg
                                            viewBox="0 0 20 20"
                                            fill="currentColor"
                                            className={`h-4 w-4 transition-transform duration-200 ${mobileProductsOpen ? "rotate-180" : ""
                                                }`}
                                            aria-hidden="true"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    </button>

                                    {mobileProductsOpen && (
                                        <div className="mt-1 mb-2 flex flex-col gap-1 rounded-2xl border border-white/10 bg-black/25 p-2">
                                            {megaMenuCategories.map((category) => {
                                                const isCatOpen = mobileActiveCategory === category.title;
                                                return (
                                                    <div key={category.title} className="rounded-xl">
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                setMobileActiveCategory((prev) =>
                                                                    prev === category.title ? null : category.title
                                                                )
                                                            }
                                                            aria-expanded={isCatOpen}
                                                            className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left"
                                                        >
                                                            <span className="mega-menu-heading mb-0!">
                                                                {category.title}
                                                            </span>
                                                            <svg
                                                                viewBox="0 0 20 20"
                                                                fill="currentColor"
                                                                className={`h-4 w-4 text-gold transition-transform duration-200 ${isCatOpen ? "rotate-180" : ""
                                                                    }`}
                                                                aria-hidden="true"
                                                            >
                                                                <path
                                                                    fillRule="evenodd"
                                                                    d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
                                                                    clipRule="evenodd"
                                                                />
                                                            </svg>
                                                        </button>

                                                        {isCatOpen && (
                                                            <ul className="space-y-0.5 px-3 pb-2">
                                                                {category.links.map((item) => (
                                                                    <li key={item.href}>
                                                                        <Link
                                                                            href="/products"
                                                                            onClick={() => {
                                                                                setOpen(false);
                                                                                setMobileProductsOpen(false);
                                                                                setMobileActiveCategory(null);
                                                                            }}
                                                                            className="mega-menu-link"
                                                                        >
                                                                            {item.label}
                                                                        </Link>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        )}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    )}
                                </li>
                            );
                        }

                        return (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    onClick={() => setOpen(false)}
                                    className="nav-link block rounded-xl px-3 py-2.5"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
                <Link
                    href="/products"
                    onClick={() => setOpen(false)}
                    className="common-btn mt-2"
                >
                    Shop Now
                </Link>
            </div>
        </header>
    );
}
