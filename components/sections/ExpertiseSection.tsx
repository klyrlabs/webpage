"use client";

import Container from "@/components/layout/Container";
import SectionHeader from "./SectionHeader";

type VisualKind =
    | "agentic"
    | "agents"
    | "platform"
    | "now-assist"
    | "banking"
    | "voice"
    | "engineering";

type Capability = {
    id: string;
    domain: string;
    meta: string;
    title: string;
    description: string;
    visual: VisualKind;
    span: "wide" | "narrow" | "full";
};

const capabilities: Capability[] = [
    {
        id: "agentic",
        domain: "AGENTIC_AI",
        meta: "GUARDRAILS: BUILT-IN",
        title: "Agentic AI Architecture",
        description:
            "Production-ready systems that reason, coordinate tools and execute multi-step enterprise workflows within clear policy controls.",
        visual: "agentic",
        span: "wide",
    },
    {
        id: "agents",
        domain: "AUTOMATION",
        meta: "HUMAN OVERSIGHT",
        title: "AI Agents & Automation",
        description:
            "Purpose-built agents that take on repeatable work across enterprise systems, with approvals and hand-offs where needed.",
        visual: "agents",
        span: "narrow",
    },
    {
        id: "platform",
        domain: "PLATFORM_CORE",
        meta: "UPGRADE-SAFE",
        title: "ServiceNow Platform Engineering",
        description:
            "Upgrade-safe ITSM, CSM, HRSD and ITOM foundations, grounded in CMDB, CSDM and connected enterprise workflows.",
        visual: "platform",
        span: "narrow",
    },
    {
        id: "now-assist",
        domain: "NOW_ASSIST",
        meta: "GOVERNED AI",
        title: "ServiceNow AI & Now Assist",
        description:
            "Generative AI, intelligent search and agentic experiences that bring useful intelligence into ServiceNow workflows.",
        visual: "now-assist",
        span: "wide",
    },
    {
        id: "banking",
        domain: "FINANCIAL_SERVICES",
        meta: "CONNECTED WORKFLOWS",
        title: "AI for Banking & Financial Services",
        description:
            "Customer servicing and operational workflows that connect enterprise knowledge, documents and core banking systems.",
        visual: "banking",
        span: "narrow",
    },
    {
        id: "voice",
        domain: "VOICE_AI",
        meta: "REAL-TIME EXPERIENCES",
        title: "Voice AI for Travel & Hospitality",
        description:
            "Voice-first journeys for travel enquiries, reservations and itinerary changes, connected to the services behind them.",
        visual: "voice",
        span: "wide",
    },
    {
        id: "engineering",
        domain: "AIDLC_DELIVERY",
        meta: "CI/CD + ATF",
        title: "AI-Driven Engineering & Modernization",
        description:
            "Modern applications and delivery workflows shaped by sound architecture, automated testing and AI-assisted engineering.",
        visual: "engineering",
        span: "full",
    },
];

function MiniStep({
    label,
    value,
    accent = false,
}: {
    label: string;
    value: string;
    accent?: boolean;
}) {
    return (
        <div className={"capability-micro-step" + (accent ? " is-accent" : "")}>
            <span>{label}</span>
            <strong>{value}</strong>
        </div>
    );
}

function FlowArrow() {
    return <span className="capability-micro-arrow" aria-hidden="true" />;
}

function CapabilityArtwork({ kind }: { kind: VisualKind }) {
    switch (kind) {
        case "agentic":
            return (
                <div className="capability-microvisual capability-visual--agentic">
                    <div className="capability-flow capability-flow--three">
                        <MiniStep label="INPUT" value="Intent & context" />
                        <FlowArrow />
                        <MiniStep label="POLICY ENGINE" value="RBAC + guardrails" accent />
                        <FlowArrow />
                        <MiniStep label="EXECUTION" value="Tools & actions" />
                    </div>
                </div>
            );

        case "agents":
            return (
                <div className="capability-microvisual capability-visual--agents">
                    <div className="capability-flow capability-flow--three">
                        <MiniStep label="01 / OBSERVE" value="Understand" />
                        <FlowArrow />
                        <MiniStep label="02 / DECIDE" value="Plan & route" accent />
                        <FlowArrow />
                        <MiniStep label="03 / ACT" value="Complete work" />
                    </div>
                    <p className="capability-visual-note">Approvals and human hand-offs when needed</p>
                </div>
            );

        case "platform":
            return (
                <div className="capability-microvisual capability-visual--platform">
                    <div className="capability-layer capability-layer--top">
                        <span>EXPERIENCE</span>
                        <strong>Portals · Workspaces</strong>
                    </div>
                    <div className="capability-layer">
                        <span>WORKFLOWS</span>
                        <strong>ITSM · CSM · HRSD</strong>
                    </div>
                    <div className="capability-layer">
                        <span>DATA</span>
                        <strong>CMDB · CSDM</strong>
                    </div>
                    <div className="capability-layer">
                        <span>INTEGRATION</span>
                        <strong>APIs · IntegrationHub</strong>
                    </div>
                </div>
            );

        case "now-assist":
            return (
                <div className="capability-microvisual capability-visual--now-assist">
                    <div className="capability-flow capability-flow--three">
                        <MiniStep label="DISCOVER" value="AI Search" />
                        <FlowArrow />
                        <MiniStep label="ASSIST" value="Now Assist" accent />
                        <FlowArrow />
                        <MiniStep label="EXECUTE" value="Skills & actions" />
                    </div>
                </div>
            );

        case "banking":
            return (
                <div className="capability-microvisual capability-visual--banking">
                    <div className="capability-flow capability-flow--three">
                        <MiniStep label="CUSTOMER" value="Intent" />
                        <FlowArrow />
                        <MiniStep label="CONTEXT" value="Knowledge + docs" accent />
                        <FlowArrow />
                        <MiniStep label="OPERATIONS" value="Service workflow" />
                    </div>
                    <p className="capability-visual-note">Connected to enterprise systems, with review built in</p>
                </div>
            );

        case "voice":
            return (
                <div className="capability-microvisual capability-visual--voice">
                    <div className="capability-voice-art" aria-hidden="true">
                        {[10, 17, 25, 15, 32, 22, 39, 18, 28, 42, 24, 34, 16, 29, 19, 36, 23, 13, 27, 17, 9].map((height, index) => (
                            <span key={index} style={{ height: height + "px" }} />
                        ))}
                    </div>
                    <div className="capability-voice-flow">
                        <span>SPEECH</span>
                        <FlowArrow />
                        <span>INTENT</span>
                        <FlowArrow />
                        <span>BOOKING / SUPPORT</span>
                    </div>
                </div>
            );

        case "engineering":
            return (
                <div className="capability-microvisual capability-visual--engineering">
                    <div className="capability-engineering-flow">
                        {[
                            ["01", "SCAN"],
                            ["02", "DESIGN"],
                            ["03", "BUILD"],
                            ["04", "VERIFY"],
                            ["05", "RELEASE"],
                        ].map(([number, label], index) => (
                            <div className="capability-engineering-step" key={label}>
                                <span>{number}</span>
                                <strong>{label}</strong>
                                {index < 4 && <i aria-hidden="true" />}
                            </div>
                        ))}
                    </div>
                    <p className="capability-visual-note">Code governance · Automated testing · Continuous delivery</p>
                </div>
            );
        default:
            return null;
    }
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
                            <span className="text-[var(--brand)]">AI era.</span>
                        </>
                    }
                    description="From governed AI systems to upgrade-safe enterprise platforms, we design and engineer solutions built for real-world complexity."
                />

                <div className="capability-bento-grid">
                    {capabilities.map((capability) => (
                        <article
                            key={capability.id}
                            className={
                                "capability-card capability-card--" +
                                capability.id +
                                " " +
                                (capability.span === "wide"
                                    ? "capability-card--wide"
                                    : capability.span === "full"
                                      ? "capability-card--full"
                                      : "capability-card--narrow")
                            }
                        >
                            <div className="capability-card-copy">
                                <div className="capability-card-meta">
                                    <span className="capability-domain">{capability.domain}</span>
                                    <span className="capability-status">{capability.meta}</span>
                                </div>

                                <h3>{capability.title}</h3>
                                <p>{capability.description}</p>
                            </div>

                            <CapabilityArtwork kind={capability.visual} />
                        </article>
                    ))}
                </div>
            </Container>
        </section>
    );
}
