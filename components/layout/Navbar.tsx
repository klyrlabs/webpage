"use client";
import Container from "./Container";
import Logo from "../ui/Logo";

const links = [
    {
        label: "Capabilities",
        href: "#capabilities",
    },
    {
        label: "Solutions",
        href: "#solutions",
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
        <header className="sticky top-0 z-50 border-b border-white/5 bg-[#070B12]/70 backdrop-blur-2xl">
            <Container>
                <div className="flex h-20 items-center justify-between">
                    <Logo />

                    <nav className="hidden items-center gap-10 lg:flex">
                        {links.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                className="text-sm text-zinc-400 transition hover:text-white"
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
