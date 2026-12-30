"use client";

import { useState } from "react";
import {
    Activity,
    ArrowRight,
    Bot,
    BrainCircuit,
    Building2,
    ChevronDown,
    Code2,
    Database,
    GitBranch,
    Layers3,
    Network,
    ScanSearch,
    ShieldCheck,
    Sparkles,
    Workflow,
    Zap,
} from "lucide-react";
import Container from "@/components/layout/Container";
import SectionHeader from "./SectionHeader";
import KlyrOrb from "@/components/ui/KlyrOrb";

type VisualKind =
    | "agentic"
    | "agents"
    | "servicenow"
    | "servicenow-ai"
    | "banking"
    | "travel-voice"
    | "engineering";

type Capability = {
    id: string;
    number: string;
    domain: string;
    title: string;
    description: string;
    detail: string;
    applications: string[];
    visual: VisualKind;
};

const capabilities: Capability[] = [
    {
        id: "agentic-ai",
        number: "01",
        domain: "AI FOUNDATIONS",
        title: "Agentic AI Architecture",
        description:
            "Designing intelligent systems that reason, coordinate tools and execute multi-step workflows with control.",
        detail:
            "We bring together models, context, orchestration, tools and governance into agentic architectures designed around real business processes.",
        applications: [
            "Multi-agent orchestration",
            "RAG and enterprise context",
            "Tool calling and planning",
            "Policy guardrails and evaluation",
        ],
        visual: "agentic",
    },
    {
        id: "ai-agents",
        number: "02",
        domain: "AUTOMATION",
        title: "AI Agents & Automation",
        description:
            "Purpose-built agents that take on repeatable work and collaborate with the systems your teams already use.",
        detail:
            "From focused task agents to connected workflows, we engineer practical automation with clear hand-offs, approvals and human oversight.",
        applications: [
            "Task and workflow agents",
            "Human-in-the-loop automation",
            "Enterprise tool integrations",
            "Agent monitoring and evaluation",
        ],
        visual: "agents",
    },
    {
        id: "servicenow",
        number: "03",
        domain: "ENTERPRISE PLATFORMS",
        title: "ServiceNow Platform Engineering",
        description:
            "Building dependable ServiceNow foundations across service delivery, operations, data and enterprise workflows.",
        detail:
            "We architect and engineer ServiceNow platforms with upgrade-safe patterns, clear data foundations and integrations that support complex enterprise environments.",
        applications: [
            "ITSM, CSM and HRSD",
            "ITOM, CMDB and CSDM",
            "IntegrationHub and MID Server",
            "Scoped applications and workspaces",
        ],
        visual: "servicenow",
    },
    {
        id: "servicenow-ai",
        number: "04",
        domain: "PLATFORM INTELLIGENCE",
        title: "ServiceNow AI & Now Assist",
        description:
            "Bringing generative AI, intelligent search and agentic experiences into ServiceNow workflows.",
        detail:
            "We help shape ServiceNow AI experiences around useful enterprise outcomes—from knowledge discovery and assistance to governed workflow execution.",
        applications: [
            "Now Assist and AI Search",
            "Generative AI Controller",
            "AI agents and Skills Kit",
            "AI-powered service workflows",
        ],
        visual: "servicenow-ai",
    },
    {
        id: "banking-ai",
        number: "05",
        domain: "INDUSTRY SOLUTIONS",
        title: "AI for Banking & Financial Services",
        description:
            "Applying AI to customer servicing, operational workflows and information-heavy financial services processes.",
        detail:
            "We explore and engineer domain-aware experiences that connect customer intent, enterprise knowledge and existing banking systems—with security and human review built into the design.",
        applications: [
            "Conversational customer servicing",
            "Document and knowledge workflows",
            "Operations and case automation",
            "Enterprise system integration",
        ],
        visual: "banking",
    },
    {
        id: "travel-voice-ai",
        number: "06",
        domain: "VOICE EXPERIENCES",
        title: "Voice AI for Travel & Hospitality",
        description:
            "Natural voice experiences for travel enquiries, reservations, itinerary changes and customer support.",
        detail:
            "We design voice-first journeys that understand a traveller's intent, maintain conversational context and connect to the services needed to complete an interaction.",
        applications: [
            "Voice-enabled reservations",
            "Travel and itinerary assistance",
            "Real-time conversational support",
            "Speech, intent and workflow integration",
        ],
        visual: "travel-voice",
    },
    {
        id: "ai-engineering",
        number: "07",
        domain: "SOFTWARE DELIVERY",
        title: "AI-Driven Engineering & Modernization",
        description:
            "Modernizing applications and engineering workflows with automation, stronger architecture and AI-assisted delivery.",
        detail:
            "We combine sound software architecture with modern developer tooling and delivery practices to improve how applications are built, tested, integrated and evolved.",
        applications: [
            "Application and UI modernization",
            "AI-driven development lifecycle",
            "Developer productivity tooling",
            "CI/CD, testing and integrations",
        ],
        visual: "engineering",
    },
];

function AgenticArtwork() {
    return (
        <div className="capability-visual capability-visual-agentic">
            <span className="capability-art-label absolute left-5 top-5">
                ORCHESTRATION
            </span>
            <span className="capability-art-chip absolute bottom-6 left-5">
                CONTEXT
            </span>
            <span className="capability-art-chip absolute bottom-6 right-5">
                TOOL USE
            </span>
            <KlyrOrb
                size={142}
                palette="aurora"
                mode="thinking"
                label="Animated agentic AI architecture orb"
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            />
            <div className="capability-agent-node capability-agent-node-one">
                <Bot size={15}/>
            </div>
            <div className="capability-agent-node capability-agent-node-two">
                <Network size={15}/>
            </div>
        </div>
    );
}

function AgentsArtwork() {
    const steps = [
        { label: "Observe", icon: ScanSearch },
        { label: "Decide", icon: BrainCircuit },
        { label: "Act", icon: Zap },
    ];

    return (
        <div className="capability-visual capability-visual-agents">
            <span className="capability-art-label absolute left-5 top-5">
                AUTONOMOUS WORKFLOW
            </span>
            <div className="flex w-full items-center justify-center gap-2 px-4 pt-4">
                {steps.map((step, index) => {
                    const Icon = step.icon;
                    return (
                        <div key={step.label} className="flex items-center gap-2">
                            <div className="capability-step-node">
                                <Icon size={20} strokeWidth={1.7}/>
                                <span>{step.label}</span>
                            </div>
                            {index !== steps.length - 1 && (
                                <div className="capability-step-connector">
                                    <span/>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
            <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/80 bg-white/70 px-3 py-1.5 text-[10px] font-medium text-[var(--muted)]">
                <span className="size-1.5 rounded-full bg-[#6D9B86]"/>
                HUMAN APPROVAL WHEN NEEDED
            </div>
        </div>
    );
}

function ServiceNowArtwork() {
    const layers = [
        { label: "EXPERIENCE", detail: "Portals & Workspaces", icon: Layers3 },
        { label: "WORKFLOWS", detail: "ITSM · CSM · HRSD", icon: Workflow },
        { label: "DATA", detail: "CMDB · CSDM", icon: Database },
        { label: "INTEGRATION", detail: "APIs · IntegrationHub", icon: Network },
    ];

    return (
        <div className="capability-visual capability-visual-servicenow">
            <span className="capability-art-label absolute left-5 top-5">
                SERVICENOW PLATFORM
            </span>
            <div className="mx-auto flex w-[78%] flex-col gap-1.5 pt-7">
                {layers.map((layer, index) => {
                    const Icon = layer.icon;
                    return (
                        <div
                            key={layer.label}
                            className="capability-platform-layer"
                            style={{ marginInline: (index * 4) + "%" }}
                        >
                            <Icon size={15} strokeWidth={1.7}/>
                            <div className="min-w-0">
                                <span>{layer.label}</span>
                                <small>{layer.detail}</small>
                            </div>
                        </div>
                    );
                })}
            </div>
            <span className="capability-art-footnote absolute bottom-4 right-5">
                UPGRADE-SAFE FOUNDATIONS
            </span>
        </div>
    );
}

function ServiceNowAiArtwork() {
    return (
        <div className="capability-visual capability-visual-servicenow-ai">
            <span className="capability-art-label absolute left-5 top-5">
                PLATFORM INTELLIGENCE
            </span>
            <KlyrOrb
                size={132}
                palette="ocean"
                mode="thinking"
                label="Animated ServiceNow AI intelligence orb"
                className="absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2"
            />
            <span className="capability-art-chip absolute bottom-5 left-5">
                NOW ASSIST
            </span>
            <span className="capability-art-chip absolute bottom-5 right-5">
                AI SEARCH
            </span>
            <div className="capability-ai-signal">
                <Sparkles size={15}/>
            </div>
        </div>
    );
}

function BankingArtwork() {
    return (
        <div className="capability-visual capability-visual-banking">
            <span className="capability-art-label absolute left-5 top-5">
                INTELLIGENT BANKING WORKFLOW
            </span>
            <div className="flex w-full items-center justify-center gap-2 px-4 pt-7">
                <div className="capability-bank-node">
                    <Building2 size={21}/>
                    <span>Customer</span>
                </div>
                <div className="capability-bank-link">
                    <span/>
                    <ArrowRight size={14}/>
                </div>
                <div className="capability-bank-node capability-bank-node-ai">
                    <BrainCircuit size={22}/>
                    <span>AI layer</span>
                </div>
                <div className="capability-bank-link">
                    <span/>
                    <ArrowRight size={14}/>
                </div>
                <div className="capability-bank-node">
                    <Database size={21}/>
                    <span>Core systems</span>
                </div>
            </div>
            <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 text-[10px] font-medium tracking-[0.08em] text-[var(--muted)]">
                <ShieldCheck size={13}/>
                GOVERNED · TRACEABLE · CONNECTED
            </div>
        </div>
    );
}

function VoiceArtwork() {
    return (
        <div className="capability-visual capability-visual-voice">
            <span className="capability-art-label absolute left-5 top-5">
                REAL-TIME VOICE EXPERIENCE
            </span>
            <KlyrOrb
                size={132}
                palette="ember"
                mode="listening"
                label="Animated voice AI orb in listening mode"
                className="absolute left-[38%] top-[54%] -translate-x-1/2 -translate-y-1/2"
            />
            <div className="capability-voice-wave absolute right-6 top-1/2 flex h-16 -translate-y-1/2 items-center gap-[3px]" aria-hidden="true">
                {Array.from({ length: 21 }, (_, index) => (
                    <span key={index}/>
                ))}
            </div>
            <span className="capability-art-chip absolute bottom-5 right-5">
                LISTENING
            </span>
        </div>
    );
}

function EngineeringArtwork() {
    const stages = [
        { label: "SCAN", icon: ScanSearch },
        { label: "DESIGN", icon: Layers3 },
        { label: "BUILD", icon: Code2 },
        { label: "SHIP", icon: GitBranch },
    ];

    return (
        <div className="capability-visual capability-visual-engineering">
            <span className="capability-art-label absolute left-5 top-5">
                AI-DRIVEN DELIVERY
            </span>
            <div className="grid grid-cols-4 gap-2 px-5 pt-12">
                {stages.map((stage) => {
                    const Icon = stage.icon;
                    return (
                        <div key={stage.label} className="capability-engineering-stage">
                            <div className="capability-engineering-icon">
                                <Icon size={19} strokeWidth={1.7}/>
                            </div>
                            <span>{stage.label}</span>
                            <div className="capability-stage-track">
                                <span/>
                            </div>
                        </div>
                    );
                })}
            </div>
            <div className="absolute bottom-5 right-5 flex items-center gap-2 text-[10px] font-medium tracking-[0.08em] text-[var(--muted)]">
                <Activity size={13}/>
                CONTINUOUS IMPROVEMENT
            </div>
        </div>
    );
}

function CapabilityArtwork({ kind }: { kind: VisualKind }) {
    switch (kind) {
        case "agentic":
            return <AgenticArtwork />;
        case "agents":
            return <AgentsArtwork />;
        case "servicenow":
            return <ServiceNowArtwork />;
        case "servicenow-ai":
            return <ServiceNowAiArtwork />;
        case "banking":
            return <BankingArtwork />;
        case "travel-voice":
            return <VoiceArtwork />;
        case "engineering":
            return <EngineeringArtwork />;
        default:
            return null;
    }
}

export default function ExpertiseSection() {
    const [expandedCapability, setExpandedCapability] = useState<string | null>(null);

    return (
        <section id="capabilities" className="py-12 lg:py-20">
            <Container>
                <SectionHeader
                    eyebrow="Capabilities"
                    title={
                        <>
                            Engineering intelligence across{" "}
                            <span className="text-[var(--brand)]">platforms and industries.</span>
                        </>
                    }
                    description="From agentic systems and enterprise platforms to industry-specific AI experiences, we design and engineer solutions built for real-world complexity."
                />

                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {capabilities.map((capability) => {
                        const isExpanded = expandedCapability === capability.id;
                        const detailsId = "capability-details-" + capability.id;

                        return (
                            <article
                                key={capability.id}
                                className={
                                    "capability-card-interactive overflow-hidden rounded-[24px] " +
                                    (isExpanded ? "capability-card-expanded" : "")
                                }
                            >
                                <button
                                    type="button"
                                    aria-expanded={isExpanded}
                                    aria-controls={detailsId}
                                    onClick={() =>
                                        setExpandedCapability(isExpanded ? null : capability.id)
                                    }
                                    className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[var(--brand)]"
                                >
                                    <CapabilityArtwork kind={capability.visual}/>

                                    <div className="p-6">
                                        <div className="mb-3 flex items-center justify-between gap-3">
                                            <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--muted-light)]">
                                                {capability.number} / {capability.domain}
                                            </span>
                                            <span className="text-[10px] font-semibold tracking-[0.08em] text-[var(--muted)]">
                                                {isExpanded ? "CLOSE" : "EXPLORE"}
                                            </span>
                                        </div>

                                        <h3 className="text-lg font-semibold leading-snug tracking-[-0.02em] text-[var(--foreground)]">
                                            {capability.title}
                                        </h3>

                                        <p className="mt-3 min-h-[72px] text-sm leading-6 text-[var(--muted)]">
                                            {capability.description}
                                        </p>

                                        <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4 text-xs font-semibold text-[var(--foreground)]">
                                            <span>{isExpanded ? "Hide details" : "Explore capability"}</span>
                                            <ChevronDown
                                                size={16}
                                                className={
                                                    "transition-transform duration-200 " +
                                                    (isExpanded ? "rotate-180" : "rotate-0")
                                                }
                                            />
                                        </div>
                                    </div>
                                </button>

                                <div
                                    id={detailsId}
                                    className={isExpanded ? "capability-expanded-content" : "hidden"}
                                >
                                    <div className="mx-6 border-t border-[var(--border)] pt-5 pb-6">
                                        <p className="text-sm leading-6 text-[var(--muted)]">
                                            {capability.detail}
                                        </p>
                                        <div className="mt-4 grid gap-2 sm:grid-cols-2">
                                            {capability.applications.map((application) => (
                                                <div
                                                    key={application}
                                                    className="flex items-start gap-2 text-xs leading-5 text-[var(--foreground)]"
                                                >
                                                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--muted-light)]"/>
                                                    <span>{application}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </Container>
        </section>
    );
}
