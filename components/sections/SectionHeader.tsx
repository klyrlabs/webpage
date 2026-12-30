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
    const alignment = align === "center" ? "mx-auto text-center" : "text-left";

    return (
        <div className={`mb-14 max-w-3xl ${alignment}`}>
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-[var(--brand)]">
                {eyebrow}
            </p>

            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[var(--foreground)] md:text-4xl">
                {title}
            </h2>

            <p className="mt-5 text-base leading-7 text-[var(--muted)] md:text-lg">
                {description}
            </p>
        </div>
    );
}
