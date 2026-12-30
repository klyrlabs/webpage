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
    <header className="site-header">
      <Container>
        <div className="nav-inner">
          <Logo />

          <nav className="nav-links" aria-label="Main navigation">
            {links.map((item) => (
              <a key={item.label} href={item.href} className="site-link">
                {item.label}
              </a>
            ))}
          </nav>

          <a href="#contact" className="primary-button nav-cta">
            Get in touch <span aria-hidden="true">↗</span>
          </a>

          <details className="mobile-nav">
            <summary className="mobile-menu-toggle">
              Menu <span aria-hidden="true">+</span>
            </summary>
            <nav className="mobile-menu-panel" aria-label="Mobile navigation">
              {links.map((item) => (
                <a key={item.label} href={item.href} className="site-link">
                  {item.label}
                </a>
              ))}
              <a href="#contact" className="primary-button">
                Get in touch <span aria-hidden="true">↗</span>
              </a>
            </nav>
          </details>
        </div>
      </Container>
    </header>
  );
}
