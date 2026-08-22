import Container from "@/components/layout/Container";
import SectionHeader from "./SectionHeader";
import {
    BrainCircuit,
    Layers3,
    Workflow,
    Code2,
    Network,
    Users,
} from "lucide-react";

const expertise = [
    {
        icon: BrainCircuit,
        title: "AI Engineering",
        description:
            "Strategy, LLMs, agents, RAG, and AI platforms that solve real business problems.",
    },
    {
        icon: Layers3,
        title: "Platform Modernization",
        description:
            "Modern architectures, cloud-native platforms, and engineering excellence.",
    },
    {
        icon: Workflow,
        title: "ServiceNow Specialists",
        description:
            "Implementations, customizations, migrations, and AI-powered workflows.",
    },
    {
        icon: Code2,
        title: "Developer Productivity",
        description:
            "Internal developer platforms, tooling, automation, and workflow optimization.",
    },
    {
        icon: Network,
        title: "Enterprise Integrations",
        description:
            "APIs, event-driven systems, and seamless integration across platforms.",
    },
    {
        icon: Users,
        title: "Engineering Leadership",
        description:
            "Architecture guidance, team mentoring, and fractional engineering leadership.",
    },
];

export default function ExpertiseSection() {
    return (
        <section id="expertise" className="py-8">
            <Container>
                <SectionHeader
                    eyebrow="What we do"
                    title={
                        <>
                            End-to-end engineering for the{" "}
                            <span className="text-violet-400">AI era</span>
                        </>
                    }
                    description="From strategy to execution, we partner with ambitious teams to build, modernize, and scale intelligent systems."
                />

                <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {expertise.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.title}
                                className="group rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/30 hover:bg-white/[0.05]"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-400 transition group-hover:bg-violet-500/20">
                                        <Icon size={24} />
                                    </div>

                                    <h3 className="text-xl font-semibold text-[var(--foreground)]">
                                        {item.title}
                                    </h3>
                                </div>

                                <p className="mt-6 leading-7 text-zinc-400">
                                    {item.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </Container>
        </section>
    );
}
