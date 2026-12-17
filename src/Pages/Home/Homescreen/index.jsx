import AboutMe from "../AboutMe";
import ContactMe from "../ContactMe";
import Footer from "../Footer";
import HeroSection from "../HeroSection";
import MyPortfolio from "../MyPortfolio";
import MySkills from "../MySkills";
import ParallaxGallery from "../../ParallaxGallery/ParallaxGallery";
import DocumentsSection from "../../Documents/DocumentsSection";
import TechStackSection from "../../TechStack/TechStackSection";

export default function Home() {
    return (
        <>
            <ParallaxGallery />
            <HeroSection />
            <MySkills />
            <TechStackSection />
            <AboutMe />
            <MyPortfolio></MyPortfolio>
            <DocumentsSection />
            <ContactMe />
            <Footer />
            
        </>
    );
} 