import Container from "@/components/layout/Container";
import {
  BrainCircuit,
  Layers3,
  Workflow,
  Code2,
  Network,
  Users,
} from "lucide-react";

const expertise = [
  { icon: BrainCircuit, title: "AI Engineering" },
  { icon: Layers3, title: "Platform Modernization" },
  { icon: Workflow, title: "ServiceNow Specialists" },
  { icon: Code2, title: "Developer Productivity" },
  { icon: Network, title: "Enterprise Integrations" },
  { icon: Users, title: "Engineering Leadership" },
];

export default function ExpertiseSection() {
  return (
    <section id="capabilities" className="capabilities-section">
      <Container>
        <div className="section-heading">
          <p className="eyebrow mb-5">What we do</p>
          <h2 className="section-title">
            End-to-end engineering<br className="hidden sm:block" /> for the AI era
          </h2>
          <p className="section-text">
            From strategy to execution, we partner with ambitious teams to build,
            modernize, and scale intelligent systems.
          </p>
        </div>

        <div className="capability-grid">
          {expertise.map(({ icon: Icon, title }) => (
            <a key={title} href="/lab" className="capability-item">
              <Icon className="capability-icon" size={26} strokeWidth={1.7} />
              <span className="capability-title">{title}</span>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
