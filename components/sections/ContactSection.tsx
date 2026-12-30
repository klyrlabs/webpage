import Container from "@/components/layout/Container";
import { ArrowUpRight } from "lucide-react";

const LINKEDIN_URL = "https://www.linkedin.com/in/trishanthnaidu/";

export default function ContactSection() {
    return (
        <section
            id="contact"
            aria-labelledby="contact-heading"
            className="py-14 lg:py-20"
        >
            <Container>
                <div className="contact-cta-panel">
                    <div className="contact-cta-copy">
                        <span className="contact-cta-eyebrow">START A CONVERSATION</span>
                        <h2 id="contact-heading">
                            Have a challenge worth solving?
                        </h2>
                        <p>
                            Start with a complimentary proof of concept. Bring us an AI
                            idea, a workflow to improve, or a platform to modernise.
                            We&apos;ll work with you to shape a practical first step.
                        </p>
                        <span className="contact-cta-note">
                            No pre-packaged pitch. Just a conversation about what you want to build.
                        </span>
                    </div>

                    <div className="contact-cta-action">
                        <a
                            href={LINKEDIN_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-cta-button"
                        >
                            Let&apos;s Connect
                            <ArrowUpRight size={17} strokeWidth={1.8} />
                        </a>
                        <span>Connect with KLYR Labs on LinkedIn</span>
                    </div>
                </div>
            </Container>
        </section>
    );
}
