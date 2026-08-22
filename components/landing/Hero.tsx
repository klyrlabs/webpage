import Button from "../ui/Button";
import Container from "../layout/Container";
import Background from "./Background";

export default function Hero() {
    return (
        <section className="relative min-h-[92vh] overflow-hidden flex items-center">
            <Background />

            <Container>
                <div className="relative z-10 max-w-4xl">
                    <span className="inline-flex rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-violet-300">
                        AI Engineering Boutique
                    </span>

                    <h1 className="mt-8 text-6xl font-bold leading-[1.05] tracking-[-0.05em] text-white md:text-8xl">
                        Engineering
                        <br />
                        the
                        <span className="block bg-gradient-to-r from-violet-400 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
                            Intelligence Era.
                        </span>
                    </h1>

                    <p className="mt-10 max-w-2xl text-xl leading-9 text-zinc-400">
                        Modernizing software delivery. Building AI-native
                        organizations. Creating engineering platforms that
                        scale.
                    </p>

                    <div className="mt-14 flex flex-wrap gap-5">
                        <Button href="/lab">Enter KLयर Labs</Button>

                        <Button variant="secondary" href="#capabilities">
                            Explore Capabilities
                        </Button>
                    </div>
                </div>
            </Container>
        </section>
    );
}
