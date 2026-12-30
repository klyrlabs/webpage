import Container from "@/components/layout/Container";

export default function AnnouncementBar() {
    return (
        <aside
            aria-label="Complimentary proof of concept offer"
            className="bg-[var(--brand)] text-white"
        >
            <Container>
                <div className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                        <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-white">
                            COMPLIMENTARY POC
                        </span>

                        <p className="max-w-3xl text-xs leading-5 text-white/85 sm:text-sm">
                            Have an engineering challenge? Let&apos;s prove the solution with a focused,
                            complimentary POC. No sales fluff. Just engineering.
                        </p>
                    </div>

                    <a
                        href="#principal-engagement"
                        className="inline-flex w-fit shrink-0 items-center gap-2 text-xs font-semibold text-white transition-colors hover:text-white/70 sm:text-sm"
                    >
                        Propose a challenge
                        <span aria-hidden="true">↗</span>
                    </a>
                </div>
            </Container>
        </aside>
    );
}
