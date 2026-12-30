"use client";

import Container from "@/components/layout/Container";
import SectionHeader from "./SectionHeader";
import KlyrOrb from "@/components/ui/KlyrOrb";
import { Bot, ShieldCheck, Network, Sparkles } from "lucide-react";

function AgenticArtwork() {
    return (
        <div className="capability-feature-art capability-feature-art--agentic">
            <span className="capability-art-halo capability-art-halo--agentic" />
            <KlyrOrb
                size={174}
                palette="aurora"
                mode="thinking"
                animated={false}
                label="KLYR Agentic AI visual"
                className="capability-agentic-orb"
            />
            <div className="capability-orbit-tag capability-orbit-tag--context">
                <Network size={14} />
                <span>Enterprise context</span>
            </div>
            <div className="capability-orbit-tag capability-orbit-tag--guardrails">
                <ShieldCheck size={14} />
                <span>Policy guardrails</span>
            </div>
            <div className="capability-orbit-tag capability-orbit-tag--tools">
                <Bot size={14} />
                <span>Tools & actions</span>
            </div>
        </div>
    );
}

function ServiceNowArtwork() {
    return (
        <div className="capability-feature-art capability-feature-art--servicenow">
            <span className="capability-art-halo capability-art-halo--servicenow" />
            <KlyrOrb
                size={146}
                palette="ocean"
                mode="thinking"
                animated={false}
                label="KLYR ServiceNow AI visual"
                className="capability-servicenow-orb"
            />
            <div className="capability-servicenow-stack">
                <div><span>AI EXPERIENCE</span><strong>Now Assist · AI Search</strong></div>
                <div><span>SERVICE OPERATIONS</span><strong>ITSM · CSM · HRSD</strong></div>
                <div><span>PLATFORM FOUNDATION</span><strong>CMDB · CSDM · ITOM</strong></div>
                <div><span>CONNECTIVITY</span><strong>IntegrationHub · APIs</strong></div>
            </div>
        </div>
    );
}

function AutomationArtwork() {
    return (
        <div className="capability-small-art capability-small-art--automation" aria-hidden="true">
            <svg viewBox="0 0 220 112" fill="none">
                <path d="M35 56H91M129 56H185M110 20V38M110 74V92" stroke="white" strokeOpacity=".6" strokeWidth="1.6" />
                <path d="M91 56L110 37L129 56L110 75L91 56Z" fill="white" fillOpacity=".1" stroke="white" strokeOpacity=".9" strokeWidth="1.5" />
                <circle cx="35" cy="56" r="13" fill="white" fillOpacity=".13" stroke="white" strokeOpacity=".88" strokeWidth="1.5" />
                <circle cx="185" cy="56" r="13" fill="white" fillOpacity=".13" stroke="white" strokeOpacity=".88" strokeWidth="1.5" />
                <circle cx="110" cy="20" r="8" fill="white" fillOpacity=".16" stroke="white" strokeOpacity=".72" />
                <circle cx="110" cy="92" r="8" fill="white" fillOpacity=".16" stroke="white" strokeOpacity=".72" />
                <circle cx="110" cy="56" r="4.5" fill="white" />
            </svg>
        </div>
    );
}

function ResolutionArtwork() {
    return (
        <div className="capability-small-art capability-small-art--resolution" aria-hidden="true">
            <span className="capability-resolution-ring capability-resolution-ring--outer" />
            <span className="capability-resolution-ring capability-resolution-ring--middle" />
            <span className="capability-resolution-ring capability-resolution-ring--inner" />
            <span className="capability-resolution-core">
                <svg viewBox="0 0 24 24" fill="none">
                    <path d="M5 12.5L9.4 17L19 7.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </span>
        </div>
    );
}

function VoiceArtwork() {
    const heights = [18, 26, 38, 24, 48, 31, 58, 35, 68, 44, 56, 30, 62, 38, 50, 26, 42, 21, 32, 16];
    return (
        <div className="capability-small-art capability-small-art--voice" aria-hidden="true">
            {heights.map((height, index) => (
                <span key={index} style={{ height: height + "px" }} />
            ))}
        </div>
    );
}

function SmallCapability({
    id,
    title,
    description,
    children,
}: {
    id: string;
    title: string;
    description: string;
    children: React.ReactNode;
}) {
    return (
        <article className={"capability-small-card capability-small-card--" + id}>
            {children}
            <div className="capability-small-copy">
                <h3>{title}</h3>
                <p>{description}</p>
            </div>
        </article>
    );
}

export default function ExpertiseSection() {
    return (
        <section id="capabilities" className="py-12 lg:py-20">
            <Container>
                <SectionHeader
                    eyebrow="Capabilities"
                    title={
                        <>
                            End-to-end engineering for the{" "}
                            <span className="text-[var(--brand)]">autonomous enterprise.</span>
                        </>
                    }
                    description="From intelligent AI systems and modern platforms to connected applications and enterprise automation, we build solutions designed to handle real-world complexity and evolve with your business."
                />

                <div className="capability-feature-grid">
                    <article className="capability-feature-card capability-feature-card--agentic">
                        <div className="capability-feature-copy">
                            <span className="capability-feature-kicker">01 / AI ENGINEERING</span>
                            <h3>Agentic AI</h3>
                            <p>
                                We design and build production-ready AI agents that understand
                                enterprise context, reason across tasks, use tools and execute
                                workflows with the right guardrails.
                            </p>
                        </div>
                        <AgenticArtwork />
                    </article>

                    <article className="capability-feature-card capability-feature-card--servicenow">
                        <div className="capability-feature-copy">
                            <span className="capability-feature-kicker">02 / PLATFORM + AI</span>
                            <h3>ServiceNow AI</h3>
                            <p>
                                We engineer ServiceNow platforms and intelligent workflows,
                                bringing together Now Assist, AI Search, service operations,
                                data foundations and enterprise integrations.
                            </p>
                        </div>
                        <ServiceNowArtwork />
                    </article>
                </div>

                <div className="capability-small-grid">
                    <SmallCapability
                        id="automation"
                        title="Workflow Automation"
                        description="Connect enterprise tools and orchestrate repeatable work across teams and systems."
                    >
                        <AutomationArtwork />
                    </SmallCapability>

                    <SmallCapability
                        id="resolution"
                        title="Auto Resolution"
                        description="Resolve common requests with knowledge, context and governed workflow actions."
                    >
                        <ResolutionArtwork />
                    </SmallCapability>

                    <SmallCapability
                        id="chat"
                        title="AI Chat"
                        description="Build useful conversational experiences grounded in enterprise knowledge and services."
                    >
                        <div className="capability-small-art capability-small-art--chat">
                            <KlyrOrb
                                size={108}
                                palette="aurora"
                                mode="idle"
                                animated={false}
                                label="KLYR conversational AI orb"
                            />
                        </div>
                    </SmallCapability>

                    <SmallCapability
                        id="voice"
                        title="Voice AI"
                        description="Create natural voice experiences for enquiries, bookings and customer support."
                    >
                        <VoiceArtwork />
                    </SmallCapability>
                </div>
            </Container>
        </section>
    );
}
