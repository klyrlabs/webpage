import Image from "next/image";
import Container from "@/components/layout/Container";

export default function HeroSection() {
  return (
    <section className="hero">
      <Container className="hero">
        <div className="hero-copy">
          <p className="eyebrow">AI Engineering Boutique</p>
          <h1 className="hero-title">Accelerating AI adoption.<br />Engineering better software.</h1>
          <p className="hero-description">Modernizing software delivery and building platforms that scale.</p>
          <div className="hero-action">
            <a href="/lab" className="primary-button">Explore Laboratory <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <Image src="/klyr-flowing-wave.svg" alt="" aria-hidden="true" width={1200} height={760} priority className="hero-art" />
      </Container>
    </section>
  );
}
