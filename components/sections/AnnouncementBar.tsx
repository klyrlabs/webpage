import Container from "@/components/layout/Container";

export default function AnnouncementBar() {
    return (
        <aside
            aria-label="Complimentary proof of concept offer"
            className="border-b border-[var(--border)] bg-[#E9EBEF] text-[var(--foreground)]"
        >
            <Container>
                <div className="flex min-h-9 flex-wrap items-center justify-center gap-x-3 gap-y-2 py-2 sm:gap-x-4">
                    <p className="text-center text-[11px] font-medium leading-4 sm:text-xs">
                        Have an engineering challenge? Start with a complimentary POC. No sales fluff.
                    </p>

                    <span
                        aria-hidden="true"
                        className="hidden h-3.5 w-px bg-[var(--foreground)]/15 sm:block"
                    />

                    <a
                        href="#principal-engagement"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--border)] bg-white px-3 py-1 text-[10px] font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--brand-soft)] sm:text-[11px]"
                    >
                        Propose a challenge
                        <span aria-hidden="true">↗</span>
                    </a>
                </div>
            </Container>
        </aside>
    );
}
