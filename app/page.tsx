import AnnouncementBar from "@/components/sections/AnnouncementBar";
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import ExpertiseSection from "@/components/sections/ExpertiseSection";

export default function Home() {
    return (
        <>
            <AnnouncementBar />
            <Navbar />
            <HeroSection />
            <ExpertiseSection />
        </>
    );
}
