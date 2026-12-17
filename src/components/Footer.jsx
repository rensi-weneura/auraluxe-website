import Image from "next/image";
import Link from "next/link";
import Footerlogo from "../image/aura_luxe_logo.png";

const explore = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Products", href: "/products" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
];

const support = [
    { label: "FAQ", href: "/faq" },
    { label: "Shipping", href: "/shipping" },
    { label: "Returns", href: "/returns" },
    { label: "Privacy Policy", href: "/privacy" },
];

const social = [
    { label: "Instagram", href: "#" },
    { label: "Pinterest", href: "#" },
    { label: "Facebook", href: "#" },
];

export default function Footer() {
    return (
        <footer className="section-sand-reverse site-footer">
            <div className="footer-inner">
                <div className="footer-top">
                    <div className="footer-brand">
                        <Link href="/" className="footer-logo">
                            <Image
                                src={Footerlogo}
                                alt="AURA logo"
                                width={44}
                                height={44}
                                className="footer-logo-img"
                            />
                        </Link>

                        <p>
                            Considered home decor for rooms that feel timeless, functional,
                            and deeply personal.
                        </p>

                        <div className="footer-social">
                            {social.map((item) => (
                                <a key={item.label} href={item.href} aria-label={item.label}>
                                    {item.label.charAt(0)}
                                </a>
                            ))}
                        </div>
                    </div>

                    <nav className="footer-col" aria-label="Explore">
                        <h3>Explore</h3>
                        <ul>
                            {explore.map((item) => (
                                <li key={item.label}>
                                    <Link href={item.href}>{item.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <nav className="footer-col" aria-label="Support">
                        <h3>Support</h3>
                        <ul>
                            {support.map((item) => (
                                <li key={item.label}>
                                    <Link href={item.href}>{item.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="footer-col">
                        <h3>Visit</h3>
                        <address>
                            [Store address]
                            <br />
                            [City, State, Country]
                            <br />
                            <a href="mailto:[email]">[email]</a>
                            <br />
                            <a href="tel:[phone]">[phone]</a>
                        </address>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© 2026 AURA. All rights reserved.</p>
                    <p>Style your home with AURA</p>
                </div>
            </div>
        </footer>
    );
}