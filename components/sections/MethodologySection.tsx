import Container from "@/components/layout/Container";
import SectionHeader from "./SectionHeader";
import {
    Compass,
    DraftingCompass,
    Code2,
    ShieldCheck,
    RefreshCw,
    type LucideIcon,
} from "lucide-react";

type MethodStage = {
    number: string;
    title: string;
    description: string;
    icon: LucideIcon;
};

const stages: MethodStage[] = [
    {
        number: "01",
        title: "Discover",
        description: "Understand the business context, users, systems and outcomes that matter.",
        icon: Compass,
    },
    {
        number: "02",
        title: "Architect",
        description: "Shape the solution, data flows, integrations and delivery approach.",
        icon: DraftingCompass,
    },
    {
        number: "03",
        title: "Engineer",
        description: "Build and connect AI, applications and enterprise workflows.",
        icon: Code2,
    },
    {
        number: "04",
        title: "Validate",
        description: "Test quality, security, reliability and real-world performance.",
        icon: ShieldCheck,
    },
    {
        number: "05",
        title: "Evolve",
        description: "Launch, enable teams, measure outcomes and continuously improve.",
        icon: RefreshCw,
    },
];

export default function MethodologySection() {
    return (
        <section id="methodology" className="py-12 lg:py-20">
            <Container>
                <SectionHeader
                    eyebrow="Methodology"
                    title={
                        <>
                            From complex challenges to{" "}
                            <span className="text-[var(--brand)]">meaningful outcomes.</span>
                        </>
                    }
                    description="A practical delivery approach that takes ideas from discovery through engineering and into continuous improvement."
                />

                <div className="methodology-grid">
                    {stages.map((stage) => {
                        const Icon = stage.icon;

                        return (
                            <article className="methodology-card" key={stage.number}>
                                <div className="methodology-card-top">
                                    <span className="methodology-number">{stage.number}</span>
                                    <div className="methodology-icon">
                                        <Icon size={20} strokeWidth={1.7} />
                                    </div>
                                </div>
                                <h3>{stage.title}</h3>
                                <p>{stage.description}</p>
                            </article>
                        );
                    })}
                </div>
            </Container>
        </section>
    );
}
