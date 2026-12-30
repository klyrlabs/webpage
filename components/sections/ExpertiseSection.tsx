"use client";

import Container from "@/components/layout/Container";
import SectionHeader from "./SectionHeader";
import KlyrOrb from "@/components/ui/KlyrOrb";
import {
    Code2,
    Layers3,
    MessageCircle,
    Workflow,
    type LucideIcon,
} from "lucide-react";

function AgenticArtwork() {
    return (
        <div className="capability-feature-art capability-feature-art--agentic">
            <div className="capability-art-orbit capability-art-orbit--one" />
            <div className="capability-art-orbit capability-art-orbit--two" />
            <div className="capability-art-orbit capability-art-orbit--three" />
            <svg className="capability-art-connector capability-art-connector--agentic" viewBox="0 0 560 220" fill="none" aria-hidden="true">
                <path d="M88 58C160 58 174 82 224 95" stroke="currentColor" strokeOpacity=".2" strokeWidth="1.2" />
                <path d="M382 48C341 48 334 68 318 85" stroke="currentColor" strokeOpacity=".2" strokeWidth="1.2" />
                <path d="M411 178C366 178 345 151 321 135" stroke="currentColor" strokeOpacity=".2" strokeWidth="1.2" />
                <circle cx="224" cy="95" r="3" fill="currentColor" fillOpacity=".35" />
                <circle cx="318" cy="85" r="3" fill="currentColor" fillOpacity=".35" />
                <circle cx="321" cy="135" r="3" fill="currentColor" fillOpacity=".35" />
            </svg>
            <KlyrOrb
                size={166}
                palette="aurora"
                mode="thinking"
                animated={false}
                label="Abstract Agentic AI orb"
                className="capability-agentic-orb"
            />
            <div className="capability-art-callout capability-art-callout--context">
                <span className="capability-art-callout-dot" />
                <span>Enterprise Context</span>
            </div>
            <div className="capability-art-callout capability-art-callout--guardrails">
                <span className="capability-art-callout-dot" />
                <span>Policy Guardrails</span>
            </div>
            <div className="capability-art-callout capability-art-callout--orchestration">
                <span className="capability-art-callout-dot" />
                <span>Tool Orchestration</span>
            </div>
            <div className="capability-art-callout capability-art-callout--evaluation">
                <span className="capability-art-callout-dot" />
                <span>Evaluation & Control</span>
            </div>
        </div>
    );
}

function ServiceNowArtwork() {
    return (
        <div className="capability-feature-art capability-feature-art--servicenow">
            <div className="capability-art-orbit capability-art-orbit--servicenow-one" />
            <div className="capability-art-orbit capability-art-orbit--servicenow-two" />
            <KlyrOrb
                size={150}
                palette="ocean"
                mode="thinking"
                animated={false}
                label="Abstract ServiceNow AI orb"
                className="capability-servicenow-orb"
            />
            <svg className="capability-art-connector capability-art-connector--servicenow" viewBox="0 0 560 220" fill="none" aria-hidden="true">
                <path d="M206 109C255 109 268 47 313 47H346" stroke="currentColor" strokeOpacity=".24" strokeWidth="1.2" />
                <path d="M206 109C255 109 268 91 313 91H346" stroke="currentColor" strokeOpacity=".24" strokeWidth="1.2" />
                <path d="M206 109C255 109 268 135 313 135H346" stroke="currentColor" strokeOpacity=".24" strokeWidth="1.2" />
                <path d="M206 109C255 109 268 179 313 179H346" stroke="currentColor" strokeOpacity=".24" strokeWidth="1.2" />
                <circle cx="206" cy="109" r="3" fill="currentColor" fillOpacity=".36" />
            </svg>
            <div className="capability-platform-callouts">
                <div><span>01</span><strong>Now Assist</strong></div>
                <div><span>02</span><strong>AI Search</strong></div>
                <div><span>03</span><strong>Intelligent Workflows</strong></div>
                <div><span>04</span><strong>Enterprise Data</strong></div>
            </div>
        </div>
    );
}

type WorkArea = {
    id: string;
    title: string;
    description: string;
    icon: LucideIcon;
};

const workAreas: WorkArea[] = [
    {
        id: "automation",
        title: "Workflow Automation",
        description:
            "Connect enterprise systems and orchestrate repeatable work across teams and business processes.",
        icon: Workflow,
    },
    {
        id: "conversations",
        title: "AI Chat & AI Voice",
        description:
            "Create natural, context-aware conversational experiences across digital and voice channels.",
        icon: MessageCircle,
    },
    {
        id: "modernization",
        title: "Platform Modernization",
        description:
            "Modernize legacy applications and platforms with scalable architecture and cleaner experiences.",
        icon: Layers3,
    },
    {
        id: "productivity",
        title: "Developer Productivity",
        description:
            "Improve software delivery with AI-assisted engineering, developer tooling and automation.",
        icon: Code2,
    },
];

function WorkAreaCard({ area }: { area: WorkArea }) {
    const Icon = area.icon;

    return (
        <article className={"capability-work-card capability-work-card--" + area.id}>
            <div className="capability-work-heading">
                <div className="capability-work-icon">
                    <Icon size={22} strokeWidth={1.65} />
                </div>
                <h3>{area.title}</h3>
            </div>
            <p>{area.description}</p>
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
                            End-to-end engineering for the{" "}
                            <span className="text-[var(--brand)]">autonomous enterprise.</span>
                        </>
                    }
                    description="From intelligent AI systems and modern platforms to connected applications and enterprise automation, we build solutions designed to handle real-world complexity and evolve with your business."
                />

                <div className="capability-feature-grid">
                    <article className="capability-feature-card capability-feature-card--agentic">
                        <div className="capability-feature-copy">
                            <span className="capability-feature-kicker">01 / AI ENGINEERING</span>
                            <h3>Agentic AI</h3>
                            <p>
                                We design and build production-ready AI agents that understand
                                enterprise context, reason across tasks, coordinate tools and
                                execute complex workflows—with governance and human oversight.
                            </p>
                        </div>
                        <AgenticArtwork />
                    </article>

                    <article className="capability-feature-card capability-feature-card--servicenow">
                        <div className="capability-feature-copy">
                            <span className="capability-feature-kicker">02 / PLATFORM + AI</span>
                            <h3>ServiceNow AI</h3>
                            <p>
                                We modernize and extend the ServiceNow platform, applying Now
                                Assist, AI Search and intelligent workflows across service
                                operations, data foundations and enterprise integrations.
                            </p>
                        </div>
                        <ServiceNowArtwork />
                    </article>
                </div>

                <div className="capability-work-grid">
                    {workAreas.map((area) => (
                        <WorkAreaCard key={area.id} area={area} />
                    ))}
                </div>
            </Container>
        </section>
    );
}
