import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Work from "@/components/sections/Work";
import TechStack from "@/components/sections/TechStack";
import Expertise from "@/components/sections/Expertise";
import Highlights from "@/components/sections/Highlights";
import Credentials from "@/components/sections/Credentials";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";
import Gallery from "@/components/sections/Gallery";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Work />
        <TechStack />
        <Expertise />
        <Highlights />
        <Credentials />
        <Gallery />
        <Contact />
      </main>

      <Footer />
    </>
  );
}