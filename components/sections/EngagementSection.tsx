import Container from "@/components/layout/Container";

const engagementModels = [
    {
        number: "01",
        title: "Project Engineering",
        description: "End-to-end product and enterprise solution delivery.",
        model: "PROJECT-BASED",
    },
    {
        number: "02",
        title: "Expert Resources",
        description: "Architects, engineers and platform specialists.",
        model: "HOURLY / MONTHLY",
    },
    {
        number: "03",
        title: "Training & Enablement",
        description: "Corporate training and technical workshops.",
        model: "PER PROGRAMME",
    },
    {
        number: "04",
        title: "Technology Partnerships",
        description: "Co-development and strategic engineering alliances.",
        model: "CUSTOM MODEL",
    },
    {
        number: "05",
        title: "Investment & Ventures",
        description: "Technology ventures and strategic investments.",
        model: "STRATEGIC",
    },
];

export default function EngagementSection() {
    return (
        <section
            id="engagements"
            aria-labelledby="engagements-heading"
            className="py-16 lg:py-24"
        >
            <Container>
                <div className="section-eyebrow-row">
                    <span className="section-eyebrow-pill">How we engage</span>
                    <span className="section-eyebrow-divider" aria-hidden="true" />
                </div>

                <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
                    <div className="max-w-xl">
                        <h2
                            id="engagements-heading"
                            className="text-3xl font-semibold leading-[1.12] tracking-[-0.04em] text-[var(--foreground)] md:text-4xl lg:text-[44px]"
                        >
                            Flexible engagement.
                            <br className="hidden xl:block" /> Exceptional engineering.
                        </h2>

                        <p className="mt-6 max-w-lg text-base leading-8 text-[var(--muted)] md:text-lg">
                            Work with KLYR Labs through focused delivery, specialist
                            expertise, training or a strategic partnership. Each
                            engagement is shaped around the scope, team and outcomes
                            you need.
                        </p>
                    </div>

                    <div className="border-t border-[var(--border)]">
                        {engagementModels.map((item) => (
                            <div
                                key={item.number}
                                className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 border-b border-[var(--border)] py-5 sm:grid-cols-[2.5rem_minmax(0,1fr)] sm:gap-x-5"
                            >
                                <span className="pt-0.5 font-mono text-xs tabular-nums text-[var(--muted-light)]">
                                    {item.number}
                                </span>

                                <div className="min-w-0">
                                    <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                                        <h3 className="text-base font-semibold tracking-[-0.01em] text-[var(--foreground)] md:text-lg">
                                            {item.title}
                                        </h3>
                                        <span className="shrink-0 font-mono text-[10px] font-medium tracking-[0.1em] text-[var(--muted)]">
                                            {item.model}
                                        </span>
                                    </div>

                                    <p className="mt-2 text-sm leading-6 text-[var(--muted)] md:text-base">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
}
