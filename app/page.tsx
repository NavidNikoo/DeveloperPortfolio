import { Footer } from "@/components/Footer";
import { MobileHeader } from "@/components/MobileHeader";
import { Sidebar } from "@/components/Sidebar";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";

export default function HomePage() {
  return (
    <>
      <MobileHeader />
      <div className="relative z-10 mx-auto max-w-[1400px] px-6 sm:px-8 lg:grid lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:gap-x-16 lg:px-12 xl:gap-x-24 xl:px-16">
        <Sidebar />
        <main id="main" className="lg:py-24">
          <Hero />
          <About />
          <Projects />
          <Experience />
          <Skills />
          <Contact />
          <Footer />
        </main>
      </div>
    </>
  );
}
