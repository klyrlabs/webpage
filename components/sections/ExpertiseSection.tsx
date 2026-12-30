"use client";

import Container from "@/components/layout/Container";
import SectionHeader from "./SectionHeader";
import KlyrOrb from "@/components/ui/KlyrOrb";

const agenticStages = [
    { label: "CONTEXT", detail: "Enterprise knowledge" },
    { label: "REASON", detail: "Plan & coordinate" },
    { label: "GOVERN", detail: "Policy guardrails" },
    { label: "EXECUTE", detail: "Tools & actions" },
];

const serviceNowStages = [
    { label: "KNOWLEDGE", detail: "Connected content" },
    { label: "AI SEARCH", detail: "Find what matters" },
    { label: "NOW ASSIST", detail: "Assist & generate" },
    { label: "WORKFLOWS", detail: "Act in-platform" },
];

function ArchitectureLine({
    stages,
}: {
    stages: { label: string; detail: string }[];
}) {
    return (
        <div className="capability-architecture-line">
            {stages.map((stage, index) => (
                <div className="capability-architecture-step" key={stage.label}>
                    <span className="capability-architecture-dot" aria-hidden="true" />
                    <span className="capability-architecture-label">{stage.label}</span>
                    <strong>{stage.detail}</strong>
                    {index < stages.length - 1 && (
                        <span className="capability-architecture-connector" aria-hidden="true" />
                    )}
                </div>
            ))}
        </div>
    );
}

function AutomationArtwork() {
    return (
        <div className="capability-small-art capability-small-art--automation" aria-hidden="true">
            <svg viewBox="0 0 220 112" fill="none">
                <path d="M34 57H92M128 57H185M110 20V57M110 57V94" stroke="white" strokeOpacity=".52" strokeWidth="1.4" />
                <path d="M92 57L110 39L128 57L110 75L92 57Z" stroke="white" strokeOpacity=".8" strokeWidth="1.4" />
                <circle cx="34" cy="57" r="13" fill="white" fillOpacity=".2" stroke="white" strokeOpacity=".8" />
                <circle cx="185" cy="57" r="13" fill="white" fillOpacity=".2" stroke="white" strokeOpacity=".8" />
                <circle cx="110" cy="20" r="8" fill="white" fillOpacity=".25" stroke="white" strokeOpacity=".72" />
                <circle cx="110" cy="94" r="8" fill="white" fillOpacity=".25" stroke="white" strokeOpacity=".72" />
                <circle cx="110" cy="57" r="5" fill="white" fillOpacity=".9" />
            </svg>
        </div>
    );
}

function ResolutionArtwork() {
    return (
        <div className="capability-small-art capability-small-art--resolution" aria-hidden="true">
            <span className="capability-resolution-ring capability-resolution-ring--outer" />
            <span className="capability-resolution-ring capability-resolution-ring--middle" />
            <span className="capability-resolution-ring capability-resolution-ring--inner" />
            <span className="capability-resolution-core">
                <svg viewBox="0 0 24 24" fill="none">
                    <path d="M5 12.5L9.4 17L19 7.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </span>
        </div>
    );
}

function VoiceArtwork() {
    const heights = [18, 26, 38, 24, 48, 31, 58, 35, 68, 44, 56, 30, 62, 38, 50, 26, 42, 21, 32, 16];
    return (
        <div className="capability-small-art capability-small-art--voice" aria-hidden="true">
            {heights.map((height, index) => (
                <span key={index} style={{ height: height + "px" }} />
            ))}
        </div>
    );
}

function SmallCapability({
    id,
    title,
    description,
    children,
}: {
    id: string;
    title: string;
    description: string;
    children: React.ReactNode;
}) {
    return (
        <article className={"capability-small-card capability-small-card--" + id}>
            {children}
            <div className="capability-small-copy">
                <h3>{title}</h3>
                <p>{description}</p>
            </div>
        </article>
    );
}

export default function ExpertiseSection() {
    return (
        <section id="capabilities" className="py-12 lg:py-20">
            <Container>
                <SectionHeader
                    eyebrow="Capabilities"
                    title={
                        <>
                            Engineering intelligence for the{" "}
                            <span className="text-[var(--brand)]">AI era.</span>
                        </>
                    }
                    description="We architect the intelligence layer and engineer the experiences that bring it into everyday enterprise work."
                />

                <div className="capability-feature-grid">
                    <article className="capability-feature-card capability-feature-card--agentic">
                        <div className="capability-feature-copy">
                            <span className="capability-feature-kicker">AGENTIC AI</span>
                            <h3>Agentic AI Architecture</h3>
                            <p>
                                Intelligent systems that reason, plan and use enterprise tools to
                                complete multi-step workflows—with context, governance and human
                                oversight built in.
                            </p>
                        </div>

                        <div className="capability-feature-visual capability-feature-visual--agentic">
                            <div className="capability-visual-caption">FROM INTENT TO CONTROLLED ACTION</div>
                            <ArchitectureLine stages={agenticStages} />
                        </div>
                    </article>

                    <article className="capability-feature-card capability-feature-card--servicenow">
                        <div className="capability-feature-copy">
                            <span className="capability-feature-kicker">SERVICENOW AI</span>
                            <h3>ServiceNow AI</h3>
                            <p>
                                Bring Now Assist, AI Search and intelligent agents into the
                                workflows your teams already rely on—connecting enterprise
                                knowledge to meaningful action.
                            </p>
                        </div>

                        <div className="capability-feature-visual capability-feature-visual--servicenow">
                            <div className="capability-visual-caption">INTELLIGENCE ACROSS THE PLATFORM</div>
                            <ArchitectureLine stages={serviceNowStages} />
                        </div>
                    </article>
                </div>

                <div className="capability-small-grid">
                    <SmallCapability
                        id="automation"
                        title="Automation"
                        description="Agents that connect tools and carry repeatable work through to completion."
                    >
                        <AutomationArtwork />
                    </SmallCapability>

                    <SmallCapability
                        id="resolution"
                        title="Auto Resolution"
                        description="Resolve common requests with intent, knowledge and workflow actions."
                    >
                        <ResolutionArtwork />
                    </SmallCapability>

                    <SmallCapability
                        id="chat"
                        title="Chat"
                        description="Context-aware conversations grounded in enterprise knowledge and services."
                    >
                        <div className="capability-small-art capability-small-art--chat">
                            <KlyrOrb
                                size={104}
                                palette="aurora"
                                mode="idle"
                                animated={false}
                                label="KLYR AI chat orb"
                            />
                        </div>
                    </SmallCapability>

                    <SmallCapability
                        id="voice"
                        title="Voice"
                        description="Natural voice journeys for enquiries, bookings and real-time support."
                    >
                        <VoiceArtwork />
                    </SmallCapability>
                </div>
            </Container>
        </section>
    );
}
