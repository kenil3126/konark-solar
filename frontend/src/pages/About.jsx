import Hero from "../components/Hero";
import AboutFlow from "../components/AboutFlow";
import VisionMission from "../components/VisionMission";
import Strengths from "../components/Strengths";
import Certifications from "../components/Certifications";

export default function About() {
  return (
    <>
      <Hero
        eyebrow="Konark Energy"
        title="About us"
        tone="light"
        backgroundImage="/assets/hero-about-us-solar-farm.png"
        greenTint
        fullScreen
      />

      <AboutFlow />

      <VisionMission />
      <Strengths />
      <Certifications />
    </>
  );
}
