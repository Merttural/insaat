import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhyUs } from "@/components/sections/WhyUs";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { getProjects } from "@/lib/projects-store";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const projects = await getProjects();
  const showProjects = projects.length > 0;

  return (
    <>
      <Navbar showProjects={showProjects} />
      <main>
        <Hero projects={projects} />
        <WhyUs />
        <Services />
        {showProjects && <Projects projects={projects} />}
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <Footer showProjects={showProjects} />
      <FloatingWhatsApp />
    </>
  );
}
