import Container from "@/components/layout/Container";
import SectionHeader from "./SectionHeader";

export default function WhatWeDoSection() {
    return (
        <section id="what-we-do" className="py-8">
            <Container>
                <SectionHeader
                    eyebrow="What we do"
                    title={
                        <>
                            End-to-end engineering for the{" "}
                            <span className="text-violet-400">AI era</span>
                        </>
                    }
                    description="From strategy to execution, we partner with ambitious teams to build, modernize, and scale intelligent systems."
                />
            </Container>
        </section>
    );
}
