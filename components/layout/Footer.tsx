import Container from "./Container";
import Logo from "../ui/Logo";
import { ArrowUpRight } from "lucide-react";

const explorationLinks = [
    { label: "Capabilities", href: "#capabilities" },
    { label: "Delivery Methodology", href: "#methodology" },
];

const connectLinks = [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/trishanthnaidu/" },
    { label: "GitHub", href: "https://github.com/klyrlabs" },
];

export default function Footer() {
    return (
        <footer className="site-footer">
            <Container>
                <div className="site-footer-main">
                    <div className="site-footer-brand">
                        <Logo />
                        <p>
                            Engineering better software. Accelerating AI adoption.
                            Building platforms that scale.
                        </p>
                    </div>

                    <div className="site-footer-links">
                        <div>
                            <h2>Explore</h2>
                            {explorationLinks.map((link) => (
                                <a key={link.label} href={link.href}>
                                    {link.label}
                                </a>
                            ))}
                        </div>

                        <div>
                            <h2>Connect</h2>
                            {connectLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {link.label}
                                    <ArrowUpRight size={13} strokeWidth={1.8} />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="site-footer-bottom">
                    <span>© {new Date().getFullYear()} KLYR Labs. All rights reserved.</span>
                    <a href="#top">Back to top ↑</a>
                </div>
            </Container>
        </footer>
    );
}
