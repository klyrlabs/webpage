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
    { title: "Now Assist", detail: "Generative AI experiences" },
    { title: "AI Search", detail: "Enterprise discovery" },
    { title: "Intelligent Workflows", detail: "Connected actions" },
    { title: "Enterprise Data", detail: "CMDB · CSDM · ITOM" },
];

const externalApiCapabilities = [
    { title: "REST / GraphQL", detail: "External endpoints" },
    { title: "Enterprise Apps", detail: "Business systems" },
    { title: "Third-party Services", detail: "Connected platforms" },
];

function FlowBridge() {
    return (
        <div className="capability-flow-bridge" aria-hidden="true">
            <svg viewBox="0 0 64 24" fill="none">
                <path d="M3 12H61M3 12L9 6M3 12L9 18M61 12L55 6M61 12L55 18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </div>
    );
}

function ServiceNowDiagram() {
    return (
        <div className="capability-diagram capability-diagram--servicenow">
            <div className="capability-enterprise-flow">
                <section className="capability-flow-column capability-flow-column--core" aria-label="ServiceNow Platform Core">
                    <h4>ServiceNow Platform Core</h4>
                    <div className="capability-flow-items">
                        {serviceNowCapabilities.map((item) => (
                            <div className="capability-flow-item" key={item.title}>
                                <div>
                                    <strong>{item.title}</strong>
                                    <span>{item.detail}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <FlowBridge />

                <div className="capability-klyr-service capability-klyr-service--central">
                    <Workflow size={24} strokeWidth={1.65} />
                    <strong>KLYR Services</strong>
                    <span>INTEGRATION LAYER</span>
                </div>

                <FlowBridge />

                <section className="capability-flow-column capability-flow-column--external" aria-label="External APIs">
                    <h4>External APIs</h4>
                    <div className="capability-flow-items">
                        {externalApiCapabilities.map((item) => (
                            <div className="capability-flow-item capability-flow-item--external" key={item.title}>
                                <div>
                                    <strong>{item.title}</strong>
                                    <span>{item.detail}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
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
    {
        id: "data-harvesting",
        title: "Data Harvesting",
        description:
            "Collect, structure and enrich data from enterprise sources for reliable AI and analytics.",
        footer: "Data Pipelines",
    },
    {
        id: "model-training",
        title: "Language Model Training",
        description:
            "Prepare domain-specific datasets and fine-tune language models for enterprise applications.",
        footer: "Model Optimization",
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
            {id === "data-harvesting" && (
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 5h16l-6.2 7.1V19l-3.6 1.8v-8.7L4 5Z" />
                    <path d="M8 8h8" />
                </svg>
            )}
            {id === "model-training" && (
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="5" r="2" />
                    <circle cx="5" cy="18" r="2" />
                    <circle cx="19" cy="18" r="2" />
                    <circle cx="12" cy="13" r="2" />
                    <path d="M11 7 6 16M13 7l5 9M7 18h10M12 7v4" />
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

    if (id === "data-harvesting") {
        return (
            <div className="harvest-indicator" aria-hidden="true">
                <span /><span /><span /><span />
            </div>
        );
    }

    if (id === "model-training") {
        return (
            <div className="model-indicator" aria-hidden="true">
                <span className="model-link" />
                <i /><i /><i />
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
