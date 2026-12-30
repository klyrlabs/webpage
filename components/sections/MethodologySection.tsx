import Container from "@/components/layout/Container";
import SectionHeader from "./SectionHeader";
import { SearchCheck, Workflow, ShieldCheck, type LucideIcon } from "lucide-react";

type DeliveryStage = {
    number: string;
    phase: string;
    title: string;
    description: string;
    deliverable: string;
    icon: LucideIcon;
};

const stages: DeliveryStage[] = [
    {
        number: "01",
        phase: "ARCHITECTURAL AUDIT",
        title: "Platform & AI Readiness",
        description:
            "Deep technical inspection of your ServiceNow instance, CMDB health, integration bottlenecks, and high-ROI automation candidates.",
        deliverable: "Target Blueprint",
        icon: SearchCheck,
    },
    {
        number: "02",
        phase: "HIGH-VELOCITY POC",
        title: "Production-Grade Pilot",
        description:
            "Our Agile SPods deploy a working Agentic AI workflow or scoped application in your sub-production instance with real enterprise data.",
        deliverable: "Live Pilot",
        icon: Workflow,
    },
    {
        number: "03",
        phase: "ENTERPRISE SCALE & GOVERNANCE",
        title: "Hardening & Handover",
        description:
            "Full CI/CD automation, automated test frameworks (ATF), security sign-off, and internal team enablement for long-term autonomy.",
        deliverable: "Zero-Debt Ops",
        icon: ShieldCheck,
    },
];

export default function MethodologySection() {
    return (
        <section id="methodology" className="py-12 lg:py-20">
            <Container>
                <SectionHeader
                    eyebrow="Delivery Methodology"
                    title={
                        <>
                            De-risked execution from{" "}
                            <span className="text-[var(--brand)]">blueprint to global scale.</span>
                        </>
                    }
                    description="We eliminate multi-quarter discovery bottlenecks with a structured, engineering-first engagement model."
                />

                <div className="methodology-pathway">
                    {stages.map((stage) => {
                        const Icon = stage.icon;

                        return (
                            <article className="methodology-stage" key={stage.number}>
                                <div className="methodology-stage-head">
                                    <span className="section-eyebrow-pill methodology-stage-label">
                                        {stage.number} / {stage.phase}
                                    </span>
                                    <Icon className="methodology-stage-icon" size={20} strokeWidth={1.7} />
                                </div>

                                <h3>{stage.title}</h3>
                                <p>{stage.description}</p>

                                <div className="methodology-output">
                                    <span>Deliverable</span>
                                    <strong>{stage.deliverable}</strong>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </Container>
        </section>
    );
}
