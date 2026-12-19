import Hero from "./sections/hero/Hero.jsx";
import MiniAbout from "./sections/mini_about/MiniAbout.jsx";
import Projects from "./sections/des_projects/Projects.jsx";
import DevelopmentProjects from "./sections/dev_projects/DevelopmentProjects.jsx";
import Skills from "./sections/skills/Skills.jsx";
import SiteFrame from "./components/site_frame/SiteFrame.jsx";

export default function Home() {
  return (
    <>
      <SiteFrame />

      <main>
        <Hero />
        <MiniAbout />
        <Projects />
        <DevelopmentProjects />
        <Skills />
      </main>
    </>
  );
}