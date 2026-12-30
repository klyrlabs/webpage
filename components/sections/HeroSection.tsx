import Image from "next/image";
import Container from "@/components/layout/Container";

export default function HeroSection() {
  return (
    <section className="hero-section">
      <Container>
        <div className="hero-layout">
          <div className="hero-copy">
            <p className="eyebrow">AI Engineering Boutique</p>
            <h1 className="hero-title">
              Accelerating<br />
              AI adoption.<br />
              Engineering better<br />
              software.
            </h1>
            <p className="hero-description">
              Modernizing software delivery and building platforms that scale.
            </p>
            <div className="hero-action">
              <a href="/lab" className="primary-button">
                Explore Laboratory <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <Image
            src="/klyr-1-wave.png"
            alt=""
            aria-hidden="true"
            width={1344}
            height={756}
            priority
            sizes="(max-width: 1180px) 100vw, 48vw"
            className="hero-art"
          />
        </div>
      </Container>
    </section>
  );
}
