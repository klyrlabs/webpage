import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Atom, BrainCircuit, Workflow } from "lucide-react";
import Container from "@/components/layout/Container";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
    title: "KLYR Laboratory — Experiments in What's Next",
    description:
        "The experimental space at KLYR Labs. Exploring the next wave of enterprise AI, platform intelligence and engineering systems.",
};

const explorationTracks = [
    {
        index: "01",
        tag: "INTELLIGENT SYSTEMS",
        title: "Beyond the prompt.",
        description:
            "Exploring agentic systems that can reason across context, coordinate tools and move complex enterprise work forward.",
        icon: BrainCircuit,
        tone: "violet",
    },
    {
        index: "02",
        tag: "PLATFORM INTELLIGENCE",
        title: "Make complexity legible.",
        description:
            "Finding better ways to understand, modernise and operate the platforms that keep organisations running.",
        icon: Atom,
        tone: "cyan",
    },
    {
        index: "03",
        tag: "ENGINEERING SYSTEMS",
        title: "Build with better leverage.",
        description:
            "Experimenting with tools and workflows that help engineering teams design, validate and ship with confidence.",
        icon: Workflow,
        tone: "amber",
    },
];

function OrbitScene() {
    return (
        <div className="lab-orbit-scene" aria-hidden="true">
            <div className="lab-orbit-halo" />
            <div className="lab-orbit-grid" />
            <div className="lab-orbit-ring lab-orbit-ring--outer">
                <span className="lab-orbit-node lab-orbit-node--cyan" />
            </div>
            <div className="lab-orbit-ring lab-orbit-ring--middle">
                <span className="lab-orbit-node lab-orbit-node--violet" />
            </div>
            <div className="lab-orbit-ring lab-orbit-ring--inner">
                <span className="lab-orbit-node lab-orbit-node--amber" />
            </div>
            <div className="lab-orbit-core">
                <span className="lab-orbit-core-mark">K</span>
                <span className="lab-orbit-core-word">LAB</span>
            </div>
            <div className="lab-orbit-label lab-orbit-label--top">
                <span>FIELD NOTE 001</span>
                <i />
            </div>
            <div className="lab-orbit-label lab-orbit-label--bottom">
                <i />
                <span>IDEAS IN MOTION</span>
            </div>
            <div className="lab-orbit-coordinate">19° 04&apos; N / 72° 52&apos; E</div>
        </div>
    );
}

export default function LaboratoryPage() {
    return (
        <div className="lab-page">
            <Navbar />
            <main>
                <section className="lab-hero">
                    <div className="lab-hero-atmosphere" aria-hidden="true" />
                    <Container>
                        <div className="lab-hero-grid">
                            <div className="lab-hero-copy">
                                <div className="lab-status-line">
                                    <span className="lab-status-dot" />
                                    <span>KLYR LABORATORY</span>
                                    <span className="lab-status-divider">/</span>
                                    <span className="lab-status-live">CURRENTLY BUILDING</span>
                                </div>

                                <h1>
                                    Something new
                                    <br />
                                    is <span>taking shape.</span>
                                </h1>

                                <p className="lab-hero-description">
                                    A space for ideas that push enterprise AI and software
                                    engineering forward. We&apos;re exploring, prototyping
                                    and building what comes next.
                                </p>

                                <div className="lab-hero-actions">
                                    <Link href="/" className="lab-primary-link">
                                        Back to KLYR Labs
                                        <ArrowRight size={16} strokeWidth={1.8} />
                                    </Link>
                                    <Link href="/#contact" className="lab-secondary-link">
                                        Have an idea? Let&apos;s talk
                                        <ArrowUpRight size={15} strokeWidth={1.8} />
                                    </Link>
                                </div>

                                <div className="lab-hero-footnote">
                                    <span className="lab-footnote-line" />
                                    <span>BUILT WITH CURIOSITY. ENGINEERED WITH INTENT.</span>
                                </div>
                            </div>

                            <div className="lab-hero-visual">
                                <OrbitScene />
                            </div>
                        </div>

                        <div className="lab-hero-bottomline">
                            <span>AN EXPERIMENTAL SPACE BY KLYR LABS</span>
                            <span>RESEARCH <b>·</b> PROTOTYPES <b>·</b> NEW POSSIBILITIES</span>
                        </div>
                    </Container>
                </section>

                <section className="lab-exploration">
                    <Container>
                        <div className="lab-section-heading">
                            <div>
                                <span className="lab-section-kicker">THE WORK IN PROGRESS</span>
                                <h2>Curiosity is the starting point.</h2>
                            </div>
                            <p>
                                Not everything begins as a product. Some things begin as a
                                question worth spending time on.
                            </p>
                        </div>

                        <div className="lab-track-list">
                            {explorationTracks.map((track) => {
                                const Icon = track.icon;
                                return (
                                    <article className="lab-track" key={track.index}>
                                        <span className="lab-track-index">{track.index}</span>
                                        <div className="lab-track-icon" data-tone={track.tone}>
                                            <Icon size={21} strokeWidth={1.55} />
                                        </div>
                                        <div className="lab-track-copy">
                                            <span>{track.tag}</span>
                                            <h3>{track.title}</h3>
                                            <p>{track.description}</p>
                                        </div>
                                        <span className="lab-track-state">
                                            <i />
                                            EXPLORING
                                        </span>
                                    </article>
                                );
                            })}
                        </div>

                        <div className="lab-build-note">
                            <div className="lab-build-note-mark">
                                <span />
                                <span />
                                <span />
                            </div>
                            <div>
                                <span className="lab-section-kicker">A NOTE FROM THE LAB</span>
                                <p>
                                    We&apos;d rather show you something thoughtful than
                                    announce something unfinished. The work is underway.
                                </p>
                            </div>
                            <span className="lab-build-note-status">IN THE MAKING</span>
                        </div>
                    </Container>
                </section>

                <section className="lab-contact-strip">
                    <Container>
                        <div className="lab-contact-inner">
                            <div>
                                <span className="lab-section-kicker">BRING US A QUESTION</span>
                                <h2>Have something worth exploring?</h2>
                                <p>
                                    Tell us what you&apos;re thinking. A good experiment can
                                    start with a conversation.
                                </p>
                            </div>
                            <Link href="/#contact" className="lab-contact-link">
                                Start a conversation
                                <ArrowUpRight size={16} strokeWidth={1.8} />
                            </Link>
                        </div>
                    </Container>
                </section>
            </main>
            <Footer />
        </div>
    );
}
