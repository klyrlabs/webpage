import Container from "./Container";
import Logo from "../ui/Logo";

const links = [
  { label: "Capabilities", href: "#capabilities" },
  { label: "Engagements", href: "#engagements" },
  { label: "Research", href: "/lab" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="site-header sticky top-0 z-50">
      <Container>
        <div className="nav-inner">
          <Logo />
          <nav className="nav-links flex items-center gap-7" aria-label="Main navigation">
            {links.map((item) => <a key={item.label} href={item.href} className="site-link">{item.label}</a>)}
          </nav>
          <a href="#contact" className="primary-button nav-cta">Get in touch <span aria-hidden="true">↗</span></a>
        </div>
      </Container>
    </header>
  );
}
