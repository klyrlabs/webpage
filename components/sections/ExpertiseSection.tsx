import Image from "next/image";
import Container from "@/components/layout/Container";
import SectionHeader from "./SectionHeader";
import {
    Layers3,
    Code2,
    Network,
    Users,
} from "lucide-react";

function AiDiamondStar({ size = 24 }: { size?: number }) {
    return (
        <svg
            viewBox="0 0 24 24"
            width={size}
            height={size}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M12 2.75 14.35 9.65 21.25 12 14.35 14.35 12 21.25 9.65 14.35 2.75 12 9.65 9.65 12 2.75Z" />
            <path d="m19.1 2.8.55 1.55 1.55.55-1.55.55-.55 1.55-.55-1.55L17 4.9l1.55-.55.55-1.55Z" />
        </svg>
    );
}

function ServiceNowMark({ size = 24 }: { size?: number }) {
    return (
        <Image
            src="/servicenow-mark.svg"
            alt=""
            aria-hidden="true"
            width={size}
            height={size}
            className="object-contain"
        />
    );
}

const expertise = [
    {
        icon: AiDiamondStar,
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
        icon: ServiceNowMark,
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
                            <span className="text-[var(--brand)]">AI era</span>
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
                                className="capability-card group rounded-3xl p-8"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="capability-icon-wrap flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl">
                                        <Icon size={24} />
                                    </div>

                                    <h3 className="text-xl font-semibold text-[var(--foreground)]">
                                        {item.title}
                                    </h3>
                                </div>

                                <p className="capability-description mt-6 leading-7">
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
