import Container from "@/components/layout/Container";
import SectionHeader from "./SectionHeader";
import {
    ArrowRight,
    Bot,
    Check,
    Database,
    GitBranch,
    KeyRound,
    Network,
    Server,
    ShieldCheck,
    Sparkles,
    Workflow,
} from "lucide-react";

const stages = [
    {
        number: "01",
        phase: "ARCHITECTURAL AUDIT",
        title: "Platform & AI Readiness",
        description:
            "Deep technical inspection of your ServiceNow instance, CMDB health, integration bottlenecks, and high-ROI automation candidates.",
        deliverable: "Target Blueprint",
    },
    {
        number: "02",
        phase: "HIGH-VELOCITY POC",
        title: "Production-Grade Pilot",
        description:
            "Our Agile SPods deploy a working Agentic AI workflow or scoped application in your sub-production instance with real enterprise data.",
        deliverable: "Live Pilot",
    },
    {
        number: "03",
        phase: "ENTERPRISE SCALE & GOVERNANCE",
        title: "Hardening & Handover",
        description:
            "Full CI/CD automation, automated test frameworks (ATF), security sign-off, and internal team enablement for long-term autonomy.",
        deliverable: "Zero-Debt Ops",
    },
];

function AuditVisual() {
    return (
        <div className="methodology-visual methodology-visual--audit" aria-label="Illustration of a ServiceNow platform audit">
            <div className="methodology-visual-topline">
                <span>INSTANCE ASSESSMENT</span>
                <span>DISCOVERY MAP / 01</span>
            </div>
            <div className="methodology-audit-source">
                <span className="methodology-visual-icon methodology-visual-icon--indigo">
                    <Server size={17} strokeWidth={1.7} />
                </span>
                <div>
                    <strong>ServiceNow instance</strong>
                    <small>Platform architecture</small>
                </div>
                <span className="methodology-source-tag">ENVIRONMENT</span>
            </div>
            <div className="methodology-audit-connector">
                <span />
                <span>ASSESSMENT AREAS</span>
                <span />
            </div>
            <div className="methodology-audit-grid">
                <div className="methodology-audit-item">
                    <Database size={16} strokeWidth={1.65} />
                    <span><strong>CMDB health</strong><small>Data quality & coverage</small></span>
                </div>
                <div className="methodology-audit-item">
                    <Network size={16} strokeWidth={1.65} />
                    <span><strong>Integrations</strong><small>Dependencies & bottlenecks</small></span>
                </div>
                <div className="methodology-audit-item">
                    <Sparkles size={16} strokeWidth={1.65} />
                    <span><strong>AI readiness</strong><small>Context & platform fit</small></span>
                </div>
                <div className="methodology-audit-item">
                    <Workflow size={16} strokeWidth={1.65} />
                    <span><strong>Automation</strong><small>High-value opportunities</small></span>
                </div>
            </div>
            <div className="methodology-visual-foot">
                <span>FOUR ASSESSMENT TRACKS</span>
                <ArrowRight size={14} />
                <strong>Target blueprint</strong>
            </div>
        </div>
    );
}

function PilotVisual() {
    return (
        <div className="methodology-visual methodology-visual--pilot" aria-label="Illustration of an Agentic AI pilot workflow">
            <div className="methodology-visual-topline">
                <span>WORKING PILOT</span>
                <span>REFERENCE WORKFLOW / 02</span>
            </div>
            <div className="methodology-pilot-flow">
                <div className="methodology-pilot-node">
                    <span className="methodology-pilot-symbol"><KeyRound size={17} strokeWidth={1.7} /></span>
                    <strong>Enterprise request</strong>
                    <small>Real user intent</small>
                </div>
                <ArrowRight className="methodology-pilot-arrow" size={18} />
                <div className="methodology-pilot-node methodology-pilot-node--agent">
                    <span className="methodology-pilot-symbol"><Bot size={18} strokeWidth={1.7} /></span>
                    <strong>Agentic workflow</strong>
                    <small>Reason · decide · act</small>
                </div>
                <ArrowRight className="methodology-pilot-arrow" size={18} />
                <div className="methodology-pilot-node">
                    <span className="methodology-pilot-symbol"><Server size={17} strokeWidth={1.7} /></span>
                    <strong>Platform action</strong>
                    <small>Scoped application</small>
                </div>
            </div>
            <div className="methodology-pilot-context">
                <span className="methodology-context-label">GROUNDED IN ENTERPRISE CONTEXT</span>
                <div className="methodology-context-items">
                    <span><Database size={13} /> Real enterprise data</span>
                    <span><ShieldCheck size={13} /> Guardrails</span>
                    <span><GitBranch size={13} /> Tool execution</span>
                </div>
            </div>
            <div className="methodology-visual-foot">
                <span>DEPLOYED IN</span>
                <strong>Sub-production instance</strong>
            </div>
        </div>
    );
}

function ScaleVisual() {
    const controls = [
        { label: "CI / CD automation", note: "Repeatable releases", icon: GitBranch },
        { label: "Automated testing", note: "ATF coverage", icon: Check },
        { label: "Security sign-off", note: "Governed deployment", icon: ShieldCheck },
        { label: "Team enablement", note: "Operational handover", icon: Bot },
    ];

    return (
        <div className="methodology-visual methodology-visual--scale" aria-label="Illustration of production hardening and handover">
            <div className="methodology-visual-topline">
                <span>PRODUCTION READINESS</span>
                <span>RELEASE PATH / 03</span>
            </div>
            <div className="methodology-release-list">
                {controls.map((control, index) => {
                    const Icon = control.icon;
                    return (
                        <div className="methodology-release-step" key={control.label}>
                            <span className="methodology-release-index">0{index + 1}</span>
                            <span className="methodology-release-icon"><Icon size={16} strokeWidth={1.7} /></span>
                            <span className="methodology-release-copy">
                                <strong>{control.label}</strong>
                                <small>{control.note}</small>
                            </span>
                            <span className="methodology-release-check"><Check size={13} /></span>
                        </div>
                    );
                })}
            </div>
            <div className="methodology-visual-foot">
                <span>ENGINEERING COMPLETE</span>
                <ArrowRight size={14} />
                <strong>Autonomous operations</strong>
            </div>
        </div>
    );
}

export default function MethodologySection() {
    return (
        <section id="methodology" className="py-12 lg:py-20">
            <Container>
                <SectionHeader
                    eyebrow="03 / Delivery Methodology"
                    title={
                        <>
                            De-risked execution from{" "}
                            <span className="text-[var(--brand)]">blueprint to global scale.</span>
                        </>
                    }
                    description="We eliminate multi-quarter discovery bottlenecks with a structured, engineering-first engagement model."
                />

                <div className="methodology-editorial">
                    {stages.map((stage, index) => (
                        <article className="methodology-editorial-row" key={stage.number}>
                            <div className="methodology-editorial-copy">
                                <div className="methodology-editorial-kicker">
                                    <span>{stage.number}</span>
                                    <span>{stage.phase}</span>
                                </div>
                                <h3>{stage.title}</h3>
                                <p>{stage.description}</p>
                                <div className="methodology-editorial-output">
                                    <span>DELIVERABLE</span>
                                    <strong>{stage.deliverable}</strong>
                                </div>
                            </div>
                            <div className="methodology-editorial-visual">
                                {index === 0 && <AuditVisual />}
                                {index === 1 && <PilotVisual />}
                                {index === 2 && <ScaleVisual />}
                            </div>
                        </article>
                    ))}
                </div>
            </Container>
        </section>
    );
}
