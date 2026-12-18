import Hero from "../components/Hero";
import WhoWeAre from "../components/WhoWeAre";
import MissionBanner from "../components/MissionBanner";
import ProductStack from "../components/ProductStack";
import Certifications from "../components/Certifications";

export default function Home() {
  return (
    <>
      <Hero
        eyebrow="Battery Energy Storage Systems"
        title=""
        subtitle={
          <>
            Empower Your Future
            <br />
            with clean energy.
          </>
        }
        slideSubtitles={[
          <>
            Empower Your Future
            <br />
            with clean energy.
          </>,
          <>
            Partner with us to power
            <br />
            a sustainable future
          </>,
          <>
            Premium solar technology
            <br />
            with global compliance
          </>,
        ]}
        ctaLabel="Explore Energy Storage Solutions"
        ctaTo="/solar-modules"
        subtitleSize="text-[30px] lg:text-[48px]"
        subtitleClass="font-semibold tracking-[-0.02em] text-white"
        subtitleMaxWidth="max-w-4xl"
        backgroundImages={[
          "/assets/home-main-banner.png",
          "/assets/home-main-banner-2.jpg",
          "/assets/home-main-banner-3.jpg",
        ]}
        greenTint
        belowNavbarBackgroundIndex={1}
      />

      <Hero
        title="Powering the future with high-efficiency PV modules engineered for endurance"
        subtitle="From residential rooftop to utility-scale projects, Konark delivers cutting-edge technology tailored for maximum yield."
        ctaLabel="Explore Solar Modules"
        ctaTo="/solar-modules/n-type"
        tone="light"
        backgroundImage="/assets/hero-solar-modules-bg.png"
        greenTint={false}
        fullScreen={false}
        titleSize="text-3xl sm:text-4xl lg:text-5xl"
        titleWeight="font-semibold"
        contentBox
      />

      <WhoWeAre />
      <MissionBanner />
      <ProductStack
        items={[
          {
            title: "Solar PV Modules",
            copy: "High-efficiency monocrystalline solar modules featuring advanced TOPCon and bifacial technologies deliver exceptional performance, with efficiency exceeding 22–24%. Engineered for long-term reliability, they maximize energy generation and provide an ideal solution for large-scale solar installations.",
            ctaLabel: "Know More",
            ctaTo: "/solar-modules/n-type",
            image: "/assets/home-solar-pv-sunset.png",
            imageAlt: "Solar PV modules reflecting the setting sun",
          },
          {
            title: "Energy Storage Systems",
            copy: "Smart energy storage systems engineered to maximize efficiency and reliability through intelligent energy management. Featuring peak shaving, load balancing, backup power, and seamless renewable energy integration, these solutions ensure a stable and uninterrupted power supply.",
            ctaLabel: "Know More",
            ctaTo: "/energy-storage/electric-energy-storage",
            image: "/assets/home-energy-storage-sunset.png",
            imageAlt: "Solar panels and battery energy storage at sunset",
          },
        ]}
      />

      <Certifications />
    </>
  );
}
