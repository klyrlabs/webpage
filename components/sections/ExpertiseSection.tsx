"use client";

import Container from "@/components/layout/Container";
import SectionHeader from "./SectionHeader";
import {
    BrainCircuit,
    Code2,
    Layers3,
    MessageCircle,
    Workflow,
    type LucideIcon,
} from "lucide-react";

function AgenticDiagram() {
    return (
        <div className="capability-diagram capability-diagram--agentic">
            <svg className="capability-diagram-connectors" viewBox="0 0 800 240" preserveAspectRatio="none" fill="none" aria-hidden="true">
                <path d="M190 61 C270 61 292 91 342 108" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="4 5" />
                <path d="M190 179 C270 179 292 149 342 132" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="4 5" />
                <path d="M458 108 C508 91 530 61 610 61" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="4 5" />
                <path d="M458 132 C508 149 530 179 610 179" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="4 5" />
                <circle cx="342" cy="108" r="3" fill="#818CF8" />
                <circle cx="342" cy="132" r="3" fill="#D97706" />
                <circle cx="458" cy="108" r="3" fill="#0D9488" />
                <circle cx="458" cy="132" r="3" fill="#0284C7" />
            </svg>

            <div className="capability-agent-node capability-agent-node--context">
                <span className="capability-node-dot capability-node-dot--indigo" />
                <span>Enterprise Context</span>
            </div>
            <div className="capability-agent-node capability-agent-node--evaluation">
                <span className="capability-node-dot capability-node-dot--amber" />
                <span>Evaluation &amp; Control</span>
            </div>

            <div className="capability-agent-hub">
                <div className="capability-agent-hub-mark">
                    <BrainCircuit size={25} strokeWidth={1.65} />
                </div>
                <strong>KLYR AI Agent</strong>
                <span>CORE ENGINE</span>
            </div>

            <div className="capability-agent-node capability-agent-node--guardrails">
                <span className="capability-node-dot capability-node-dot--teal" />
                <span>Policy Guardrails</span>
            </div>
            <div className="capability-agent-node capability-agent-node--tools">
                <span className="capability-node-dot capability-node-dot--sky" />
                <span>Tool Orchestration</span>
            </div>
        </div>
    );
}

const serviceNowCapabilities = [
    { title: "Now Assist", detail: "Generative AI experiences", color: "teal" },
    { title: "AI Search", detail: "Enterprise discovery", color: "sky" },
    { title: "Intelligent Workflows", detail: "Connected actions", color: "indigo" },
    { title: "Enterprise Data", detail: "CMDB · CSDM · ITOM", color: "slate" },
];

function ServiceNowDiagram() {
    return (
        <div className="capability-diagram capability-diagram--servicenow">
            <svg className="capability-diagram-connectors capability-diagram-connectors--servicenow" viewBox="0 0 800 240" preserveAspectRatio="none" fill="none" aria-hidden="true">
                <path d="M222 120 C285 120 300 38 382 38" stroke="#CBD5E1" strokeWidth="1.4" />
                <path d="M222 120 C285 120 300 92 382 92" stroke="#CBD5E1" strokeWidth="1.4" />
                <path d="M222 120 C285 120 300 148 382 148" stroke="#CBD5E1" strokeWidth="1.4" />
                <path d="M222 120 C285 120 300 202 382 202" stroke="#CBD5E1" strokeWidth="1.4" />
                <circle cx="222" cy="120" r="4" fill="#0D9488" />
            </svg>

            <div className="capability-platform-hub">
                <Layers3 size={25} strokeWidth={1.6} />
                <strong>SN Core</strong>
                <span>PLATFORM FOUNDATION</span>
            </div>

            <div className="capability-platform-rows">
                {serviceNowCapabilities.map((item) => (
                    <div className="capability-platform-row" key={item.title}>
                        <span className={"capability-platform-row-dot capability-platform-row-dot--" + item.color} />
                        <div>
                            <strong>{item.title}</strong>
                            <span>{item.detail}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

type WorkArea = {
    id: string;
    title: string;
    description: string;
    icon: LucideIcon;
    badge: string;
    footer: string;
};

const workAreas: WorkArea[] = [
    {
        id: "automation",
        title: "Workflow Automation",
        description:
            "Connect enterprise systems and orchestrate repeatable work across teams and business processes.",
        icon: Workflow,
        badge: "indigo",
        footer: "ORCHESTRATION",
    },
    {
        id: "conversations",
        title: "AI Chat & AI Voice",
        description:
            "Natural, context-aware conversations across digital channels and real-time voice experiences.",
        icon: MessageCircle,
        badge: "sky",
        footer: "OMNICHANNEL",
    },
    {
        id: "modernization",
        title: "Platform Modernization",
        description:
            "Modernize legacy applications and platforms with scalable architecture and cleaner experiences.",
        icon: Layers3,
        badge: "teal",
        footer: "SCALABLE STACK",
    },
    {
        id: "productivity",
        title: "Developer Productivity",
        description:
            "AI-assisted tooling, code governance and delivery automation that help teams build and ship better software.",
        icon: Code2,
        badge: "slate",
        footer: "AI-ASSISTED DELIVERY",
    },
];

function WorkAreaIndicator({ id }: { id: string }) {
    if (id === "automation") {
        return (
            <span className="capability-work-indicator capability-work-indicator--flow" aria-hidden="true">
                <i /><i /><i />
            </span>
        );
    }

    if (id === "conversations") {
        return (
            <span className="capability-work-indicator capability-work-indicator--chat" aria-hidden="true">
                <i /><i /><i />
            </span>
        );
    }

    if (id === "modernization") {
        return (
            <span className="capability-work-indicator capability-work-indicator--layers" aria-hidden="true">
                <i /><i /><i />
            </span>
        );
    }

    return (
        <span className="capability-work-indicator capability-work-indicator--code" aria-hidden="true">
            <i /><i /><i />
        </span>
    );
}

function WorkAreaCard({ area }: { area: WorkArea }) {
    const Icon = area.icon;

    return (
        <article className="capability-work-card">
            <div className="capability-work-main">
                <div className={"capability-work-icon capability-work-icon--" + area.badge}>
                    <Icon size={21} strokeWidth={1.75} />
                </div>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
            </div>

            <div className="capability-work-footer">
                <span>{area.footer}</span>
                <WorkAreaIndicator id={area.id} />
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
                            End-to-end engineering for the{" "}
                            <span className="text-[var(--brand)]">autonomous enterprise.</span>
                        </>
                    }
                    description="From intelligent AI systems and modern platforms to connected applications and enterprise automation, we build solutions designed to handle real-world complexity and evolve with your business."
                />

                <div className="capability-feature-grid">
                    <article className="capability-feature-card">
                        <div className="capability-card-topline">
                            <span className="capability-card-kicker">AGENTIC_AI</span>
                            <span className="capability-card-meta">GUARDRAILS: BUILT-IN</span>
                        </div>
                        <div className="capability-feature-copy">
                            <h3>Agentic AI</h3>
                            <p>
                                Production AI agents that understand enterprise context, reason
                                across tasks, coordinate tools and execute complex workflows—with
                                governance and human oversight.
                            </p>
                        </div>
                        <AgenticDiagram />
                    </article>

                    <article className="capability-feature-card">
                        <div className="capability-card-topline">
                            <span className="capability-card-kicker">PLATFORM_CORE</span>
                            <span className="capability-card-meta">CSDM · NOW ASSIST</span>
                        </div>
                        <div className="capability-feature-copy">
                            <h3>ServiceNow AI</h3>
                            <p>
                                Modernize and extend the ServiceNow platform with Now Assist,
                                AI Search and intelligent workflows across service operations,
                                data foundations and enterprise integrations.
                            </p>
                        </div>
                        <ServiceNowDiagram />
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
