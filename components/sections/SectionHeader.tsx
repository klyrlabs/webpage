type SectionHeaderProps = {
    eyebrow: string;
    title: React.ReactNode;
    description: string;
    align?: "left" | "center";
};

export default function SectionHeader({
    eyebrow,
    title,
    description,
    align = "left",
}: SectionHeaderProps) {
    const alignment = align === "center" ? "text-center" : "text-left";
    const contentAlignment = align === "center" ? "mx-auto" : "";

    return (
        <div className={`mb-14 w-full ${alignment}`}>
            <div className="section-eyebrow-row">
                <span className="section-eyebrow-pill">{eyebrow}</span>
                <span className="section-eyebrow-divider" aria-hidden="true" />
            </div>

            <div className={`max-w-3xl ${contentAlignment}`}>
                <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[var(--foreground)] md:text-4xl">
                    {title}
                </h2>

                <p className="mt-5 text-base leading-7 text-[var(--muted)] md:text-lg">
                    {description}
                </p>
            </div>
        </div>
    );
}
