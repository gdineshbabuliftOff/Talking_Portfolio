import { About } from "@/components/about/About";
import { AILabSection } from "@/components/ai-lab/AILabSection";
import { Architecture } from "@/components/architecture/Architecture";
import { Contact } from "@/components/contact/Contact";
import { Experience } from "@/components/experience/Experience";
import { Expertise } from "@/components/expertise/Expertise";
import { CurrentFocus } from "@/components/focus/CurrentFocus";
import { GitHubSection } from "@/components/github/GitHub";
import { Hero } from "@/components/hero/Hero";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/navigation/Navbar";
import { Projects } from "@/components/projects/Projects";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Expertise />
        <Experience />
        <Projects />
        <Architecture />
        <AILabSection />
        <GitHubSection />
        <CurrentFocus />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
