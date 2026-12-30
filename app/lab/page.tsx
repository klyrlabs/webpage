import type { Metadata } from "next";
import Container from "@/components/layout/Container";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
    title: "KLYR Laboratory — Coming Soon",
    description:
        "We're building something new at KLYR Labs. Stay tuned for a better experience.",
};

export default function LaboratoryPage() {
    return (
        <div className="lab-page">
            <Navbar />
            <main className="lab-coming-soon">
                <Container>
                    <section className="lab-coming-soon-content" aria-labelledby="lab-coming-soon-title">
                        <div className="lab-status-line">
                            <span className="lab-status-dot" />
                            <span>KLYR LABORATORY</span>
                            <span className="lab-status-divider">/</span>
                            <span className="lab-status-live">CURRENTLY BUILDING</span>
                        </div>
                        <h1 id="lab-coming-soon-title">
                            Stay tuned.
                            <br />
                            <span>Something better is coming.</span>
                        </h1>
                        <p>
                            Our team is building something new to bring you a smarter,
                            better experience. We can’t wait to share it with you.
                        </p>
                    </section>
                </Container>
            </main>
            <Footer />
        </div>
    );
}
