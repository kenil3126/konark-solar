import { ShieldCheck, TrendingUp, RefreshCw, Grid3x3 } from "lucide-react";
import Hero from "../components/Hero";
import FeatureGridLight from "../components/FeatureGridLight";
import SpecTierCard from "../components/SpecTierCard";
import ApplicationsShowcase from "../components/ApplicationsShowcase";
import Certifications from "../components/Certifications";

const ptypeFeatures = [
  { icon: ShieldCheck, label: "Economical and reliable" },
  { icon: TrendingUp, label: "Mature and widely used technology" },
  { icon: RefreshCw, label: "Stable performance" },
  { icon: Grid3x3, label: "Suitable for large deployments" },
];

export default function PTypeSolarModules() {
  return (
    <>
      <Hero
        eyebrow="Solar Modules"
        title="P-type solar modules"
        subtitle="P-type modules are a proven and widely adopted solar technology known for cost-effectiveness and reliable performance."
        tone="light"
        backgroundImage="/assets/hero-ptype-solar-modules-bg.png"
      />

      <FeatureGridLight
        title="Step into smarter solar with P-type solar PV modules"
        intro="Konark Energy&rsquo;s P-type Solar PV Modules are based on proven Mono PERC technology, offering a perfect balance of cost-effectiveness, reliability and stable performance. These modules are widely adopted across the industry due to their maturity, affordability and consistent energy generation."
        features={ptypeFeatures}
      />

      <SpecTierCard
        title="Konark 550 Wp"
        copy="High-performance Mono PERC modules designed for commercial and industrial applications."
        points={[
          "Power output around 550 Wp",
          "Mature Mono PERC technology",
          "Module efficiency of 22 — 24%",
          "Strong mechanical load resistance",
          "Stable long-term performance",
          "Cost-effective solution for large projects",
        ]}
        image="/assets/ptype-550wp-module.png"
        imageAlt="Konark 550 Wp P-type Solar Module"
        tone="dark"
      />

      <ApplicationsShowcase
        images={[
          "/assets/ptype-applications-rooftop.png",
          "/assets/ptype-applications-2.png",
          "/assets/ptype-applications-rooftop-installation.png",
          "/assets/ptype-applications-4.png",
        ]}
        imageAlt="P-type solar module applications"
      />

      <Certifications />

    </>
  );
}
