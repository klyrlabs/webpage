import Image from "next/image";
import Button from "@/components/ui/Button";
import Container from "@/components/layout/Container";

export default function HeroSection() {
    return (
        <section className="py-8 lg:py-20">
            <Container>
                <div className="hero-panel relative overflow-hidden rounded-[24px] px-8 py-16 backdrop-blur-2xl backdrop-saturate-[160%] lg:px-16 lg:py-20">
                    <div className="hero-art-wrap absolute inset-0 overflow-hidden rounded-[24px]" aria-hidden="true">
                        <Image
                            src="/klyr-1-wave.png"
                            alt=""
                            fill
                            priority
                            sizes="(max-width: 768px) 100vw, 1280px"
                            className="hero-wave"
                        />
                    </div>

                    <div className="relative z-10 max-w-3xl">
                        <p className="eyebrow mb-6 font-mono text-sm font-medium tracking-[0.2em]">
                            AI Engineering Boutique
                        </p>

                        <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.04em] text-[var(--foreground)] md:text-5xl lg:text-6xl">
                            Accelerating AI adoption.
                            <br />
                            Engineering better software.
                        </h1>

                        <p className="mt-8 max-w-2xl text-lg leading-8 text-[var(--muted)]">
                            Modernizing software delivery and building platforms
                            that scale.
                        </p>

                        <div className="mt-10 flex items-center gap-5">
                            <Button href="/lab">Explore Laboratory</Button>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
