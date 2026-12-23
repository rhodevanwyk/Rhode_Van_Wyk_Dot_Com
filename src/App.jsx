import Hero from "./sections/hero/Hero.jsx";
import MiniAbout from "./sections/mini_about/MiniAbout.jsx";
import Projects from "./sections/des_projects/Projects.jsx";
import DevelopmentProjects from "./sections/dev_projects/DevelopmentProjects.jsx";
import Skills from "./sections/skills/Skills.jsx";
import Ventures from "./sections/ventures/Ventures.jsx";
import SiteFrame from "./components/site_frame/SiteFrame.jsx";
import ScreenEffect from "./components/screen_effect/ScreenEffect.jsx";
import SmoothScroll from "./components/smooth_scroll/SmoothScroll.jsx";
import IllustrationDivider from "./components/illustration_divider/IllustrationDivider.jsx";

export default function Home() {
  return (
    <>
      <ScreenEffect />
      <SmoothScroll />
      <SiteFrame />

      <main>
        <Hero />
        <MiniAbout />
        <Projects />
        <DevelopmentProjects />
        <Skills />
        <IllustrationDivider />
        <Ventures />
      </main>
    </>
  );
}