import Container from "./Container";
import Logo from "../ui/Logo";
import { ArrowUpRight } from "lucide-react";

const focusLinks = [
    { label: "Agentic AI", href: "/#capabilities" },
    { label: "ServiceNow AI", href: "/#capabilities" },
    { label: "Workflow Automation", href: "/#capabilities" },
    { label: "AI Chat & Voice", href: "/#capabilities" },
    { label: "Platform Modernization", href: "/#capabilities" },
];

const exploreLinks = [
    { label: "Capabilities", href: "/#capabilities" },
    { label: "Delivery Methodology", href: "/#methodology" },
    { label: "Laboratory", href: "/lab" },
    { label: "Contact", href: "/#contact" },
];

const connectLinks = [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/trishanthnaidu/" },
    { label: "GitHub", href: "https://github.com/klyrlabs" },
];

function FooterLink({
    label,
    href,
    external = false,
}: {
    label: string;
    href: string;
    external?: boolean;
}) {
    return (
        <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
        >
            {label}
            {external && <ArrowUpRight size={12} strokeWidth={1.8} />}
        </a>
    );
}

export default function Footer() {
    return (
        <footer className="site-footer">
            <Container>
                <div className="site-footer-topline">
                    <div>
                        <span className="site-footer-kicker">KLYR LABS</span>
                        <h2>Engineering for the next generation of enterprise.</h2>
                    </div>
                    <div className="site-footer-top-actions">
                        <a href="#contact" className="site-footer-action-secondary">
                            Talk to us
                        </a>
                        <a
                            href="https://github.com/klyrlabs"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="site-footer-action-primary"
                        >
                            Explore GitHub
                            <ArrowUpRight size={13} strokeWidth={1.8} />
                        </a>
                    </div>
                </div>

                <div className="site-footer-directory">
                    <div className="site-footer-brand">
                        <Logo />
                        <p>
                            AI engineering, platform modernisation and software delivery
                            built around real enterprise needs.
                        </p>
                    </div>

                    <div className="site-footer-column">
                        <h3>Focus areas</h3>
                        {focusLinks.map((link) => (
                            <FooterLink key={link.label} {...link} />
                        ))}
                    </div>

                    <div className="site-footer-column">
                        <h3>Explore</h3>
                        {exploreLinks.map((link) => (
                            <FooterLink key={link.label} {...link} />
                        ))}
                    </div>

                    <div className="site-footer-column">
                        <h3>Connect</h3>
                        {connectLinks.map((link) => (
                            <FooterLink key={link.label} {...link} external />
                        ))}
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
