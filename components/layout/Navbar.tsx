import Container from "./Container";
import Logo from "../ui/Logo";

const links = [
    {
        label: "Capabilities",
        href: "#capabilities",
    },
    {
        label: "Engagements",
        href: "#engagements",
    },
    {
        label: "Research",
        href: "#research",
    },
    {
        label: "About",
        href: "#about",
    },
    {
        label: "Contact",
        href: "#contact",
    },
];

export default function Navbar() {
    return (
        <header className="site-header sticky top-0 z-50">
            <Container>
                <div className="flex h-[72px] items-center justify-between">
                    <Logo />

                    <nav className="hidden items-center gap-10 lg:flex" aria-label="Main navigation">
                        {links.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                className="site-nav-link text-sm transition"
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>
                </div>
            </Container>
        </header>
    );
}
