"use client";

import Container from "@/components/layout/Container";
import SectionHeader from "./SectionHeader";
import {
    BrainCircuit,
    Layers3,
    Workflow,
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
            <div className="capability-platform-flow">
                <svg className="capability-diagram-connectors capability-diagram-connectors--servicenow" viewBox="0 0 590 212" preserveAspectRatio="none" fill="none" aria-hidden="true">
                    <path d="M98 106H112" stroke="#B8C8C9" strokeWidth="1.5" />
                    <path d="M228 106C234 106 234 21 242 21" stroke="#B8C8C9" strokeWidth="1.4" />
                    <path d="M228 106C234 106 234 71 242 71" stroke="#B8C8C9" strokeWidth="1.4" />
                    <path d="M228 106C234 106 234 121 242 121" stroke="#B8C8C9" strokeWidth="1.4" />
                    <path d="M228 106C234 106 234 171 242 171" stroke="#B8C8C9" strokeWidth="1.4" />
                    <circle cx="228" cy="106" r="3.5" fill="#0D9488" />
                    <circle cx="242" cy="21" r="2.5" fill="#0D9488" />
                    <circle cx="242" cy="71" r="2.5" fill="#0284C7" />
                    <circle cx="242" cy="121" r="2.5" fill="#4F46E5" />
                    <circle cx="242" cy="171" r="2.5" fill="#64748B" />
                </svg>

                <div className="capability-platform-core">
                    <Layers3 size={23} strokeWidth={1.65} />
                    <strong>ServiceNow</strong>
                    <span>PLATFORM CORE</span>
                </div>

                <div className="capability-klyr-service">
                    <Workflow size={22} strokeWidth={1.65} />
                    <strong>KLYR Labs Service</strong>
                    <span>SERVICE LAYER</span>
                </div>

                <div className="capability-platform-rows">
                    {serviceNowCapabilities.map((item) => (
                        <div className="capability-platform-row" key={item.title}>
                            <span className={"capability-platform-row-dot capability-platform-row-dot--" + item.color} />
                            <div className="capability-platform-row-copy">
                                <strong>{item.title}</strong>
                                <span>{item.detail}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

type WorkArea = {
    id: string;
    title: string;
    description: string;
    footer: string;
};

const workAreas: WorkArea[] = [
    {
        id: "automation",
        title: "Workflow Automation",
        description:
            "Connect enterprise systems and orchestrate repeatable work across teams and business processes.",
        footer: "Orchestration",
    },
    {
        id: "chat",
        title: "AI Chat",
        description:
            "Natural, context-aware conversational experiences across web portals, Slack, Teams, and digital channels.",
        footer: "Omnichannel",
    },
    {
        id: "voice",
        title: "AI Voice",
        description:
            "Low-latency, real-time voice agents for enterprise telephony, call routing, and automated resolution.",
        footer: "Real-Time Audio",
    },
    {
        id: "modernization",
        title: "Platform Modernization",
        description:
            "Modernize legacy applications and platforms with scalable architecture and cleaner experiences.",
        footer: "Scalable Stack",
    },
];

function WorkAreaIcon({ id }: { id: string }) {
    return (
        <div className={"capability-work-icon capability-work-icon--" + id} aria-hidden="true">
            {id === "automation" && (
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="6" height="6" rx="1.5" />
                    <rect x="15" y="15" width="6" height="6" rx="1.5" />
                    <path d="M9 6h4a2 2 0 0 1 2 2v7" />
                </svg>
            )}
            {id === "chat" && (
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
            )}
            {id === "voice" && (
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                    <line x1="12" y1="19" x2="12" y2="22" />
                </svg>
            )}
            {id === "modernization" && (
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="12 2 2 7 12 12 22 7 12 2" />
                    <polyline points="2 12 12 17 22 12" />
                    <polyline points="2 17 12 22 22 17" />
                </svg>
            )}
        </div>
    );
}

function WorkAreaIndicator({ id }: { id: string }) {
    if (id === "automation") {
        return (
            <div className="wf-indicator" aria-hidden="true">
                <div className="wf-track">
                    <div className="wf-signal" />
                </div>
                <div className="wf-nodes">
                    <span className="wf-dot" />
                    <span className="wf-dot" />
                    <span className="wf-dot" />
                </div>
            </div>
        );
    }

    if (id === "chat") {
        return (
            <div className="chat-indicator" aria-hidden="true">
                <span className="chat-dot" />
                <span className="chat-dot" />
                <span className="chat-dot" />
            </div>
        );
    }

    if (id === "voice") {
        return (
            <div className="voice-indicator" aria-hidden="true">
                <span className="voice-bar" />
                <span className="voice-bar" />
                <span className="voice-bar" />
                <span className="voice-bar" />
                <span className="voice-bar" />
            </div>
        );
    }

    return (
        <div className="layers-indicator" aria-hidden="true">
            <span className="stack-bar" />
            <span className="stack-bar" />
            <span className="stack-bar" />
        </div>
    );
}

function WorkAreaCard({ area }: { area: WorkArea }) {
    return (
        <article className="capability-work-card">
            <div className="capability-work-main">
                <WorkAreaIcon id={area.id} />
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
