import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import ExpertiseSection from "@/components/sections/ExpertiseSection";
import MethodologySection from "@/components/sections/MethodologySection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
    return (
        <>
            <Navbar />
            <HeroSection />
            <ExpertiseSection />
            <MethodologySection />
            <ContactSection />
            <Footer />
        </>
    );
}
