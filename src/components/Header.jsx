"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import HeaderLogo from "../image/aura_luxe_logo.png";


const navLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Products", href: "/products" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
];

export default function Header() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const [hidden, setHidden] = useState(false);
    const lastScrollY = useRef(0);

    useEffect(() => {
        lastScrollY.current = window.scrollY;

        const handleScroll = () => {
            const currentY = window.scrollY;
            const delta = currentY - lastScrollY.current;

            if (Math.abs(delta) < 8) return;

            if (currentY <= 80 || open) {
                setHidden(false);
            } else if (delta > 0) {
                setHidden(true);
            } else {
                setHidden(false);
            }

            lastScrollY.current = currentY;
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [open]);

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 px-4 pt-4 transition-transform duration-300 ease-out ${
                hidden && !open ? "-translate-y-full pointer-events-none" : "translate-y-0"
            }`}
        >
            <nav className="glass-header container mx-auto flex items-center justify-between rounded-full mt-5 px-4 py-2.5 md:px-6">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2.5">
                    <Image
                        src={HeaderLogo}
                        alt="AURA logo"
                        priority
                        className="header-logo"
                    />
                </Link>

                {/* Desktop links */}
                <ul className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => {
                        const isActive =
                            link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                        return (
                            <li key={link.href}>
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
                <Link href="/products" className="common-btn">
                    Shop Now
                </Link>

                {/* Mobile toggle */}
                <button
                    type="button"
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle menu"
                    aria-expanded={open}
                    className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
                >
                    <span
                        className={`mobile-bar ${open ? "translate-y-[4px] rotate-45" : ""}`}
                    />
                    <span
                        className={`mobile-bar ${open ? "-translate-y-[4px] -rotate-45" : ""}`}
                    />
                </button>
            </nav>

            {/* Mobile menu */}
            <div
                className={`glass-header mx-auto mt-2 max-w-6xl rounded-3xl p-4 md:hidden ${open ? "block" : "hidden"
                    }`}
            >
                <ul className="flex flex-col gap-1">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className="nav-link block rounded-xl px-3 py-2.5"
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
                <Link
                    href="/products"
                    onClick={() => setOpen(false)}
                    className="common-btn">
                
                    Shop Now
                </Link>
            </div>
        </header>
    );
}