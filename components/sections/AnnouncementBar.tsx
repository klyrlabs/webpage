import Container from "@/components/layout/Container";

export default function AnnouncementBar() {
    return (
        <aside
            aria-label="Complimentary proof of concept offer"
            className="announcement-bar border-b border-[var(--border)] text-[var(--foreground)]"
        >
            <Container>
                <div className="flex min-h-10 flex-wrap items-center justify-center gap-x-3 gap-y-2 py-2 sm:gap-x-4">
                    <p className="text-center text-[13px] font-medium leading-5 sm:text-sm">
                        Have an engineering challenge? Start with a complimentary POC. No sales fluff.
                    </p>

                    <span
                        aria-hidden="true"
                        className="hidden h-3.5 w-px bg-[var(--foreground)]/20 sm:block"
                    />

                    <a
                        href="#principal-engagement"
                        className="inline-flex shrink-0 items-center rounded-full border border-white/80 bg-white/85 px-4 py-1.5 text-xs font-semibold text-[var(--foreground)] transition-colors hover:bg-white"
                    >
                        Connect
                    </a>
                </div>
            </Container>
        </aside>
    );
}
