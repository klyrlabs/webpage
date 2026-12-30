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
                        Start with a complimentary POC
                    </p>

                    <a
                        href="#principal-engagement"
                        className="inline-flex shrink-0 items-center rounded-full border border-white/80 bg-white/85 px-4 py-1.5 text-[13px] font-semibold text-[var(--foreground)] transition-colors hover:bg-white sm:text-sm"
                    >
                        Connect
                    </a>
                </div>
            </Container>
        </aside>
    );
}
