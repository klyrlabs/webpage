import Navbar from "@/components/layout/Navbar";
import Container from "@/components/layout/Container";

export default function LaboratoryComingSoon() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-[72vh] items-center justify-center py-24 text-center">
        <Container>
          <div className="mx-auto max-w-2xl">
            <p className="eyebrow">KLYR LABS · LABORATORY</p>
            <h1 className="section-title mt-6">
              We’re building something new.
            </h1>
            <p className="section-text mx-auto mt-5">
              Our team is working on a better experience for the Laboratory.
              Stay tuned — something exciting is on its way.
            </p>
          </div>
        </Container>
      </main>
    </>
  );
}
