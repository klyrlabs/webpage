import Button from "@/components/ui/Button";
import Container from "@/components/layout/Container";

export default function HeroSection() {
    return (
        <section className="py-8 lg:py-20">
            <Container>
                <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-white/5 px-8 py-16 backdrop-blur-2xl lg:px-16 lg:py-20 backdrop-saturate-[200%]">
                    {/* Background Glow */}
                    <div className="absolute inset-0 overflow-hidden rounded-[24px]">
                        <div className="absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-violet-500/10 blur-[100px]" />
                    </div>

                    <div className="relative z-10 max-w-3xl">
                        {/* Eyebrow */}

                        <p className="mb-6 font-mono text-lg font-large uppercase tracking-[0.2em] eyebrow">
                            AI Engineering Boutique
                        </p>

                        {/* Heading */}

                        <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.04em] text-white md:text-5xl lg:text-6xl">
                            Accelerating AI adoption.
                            <br />
                            Engineering better software.
                        </h1>

                        {/* Description */}

                        <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400">
                            Modernizing software delivery and building platforms
                            that scale.
                        </p>

                        {/* CTA */}

                        <div className="mt-10 flex items-center gap-5">
                            <Button href="/lab">Explore Laboratory</Button>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
