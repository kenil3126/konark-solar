import ContentPage from "../components/ContentPage";

export default function SolarModules() {
  return (
    <ContentPage
      eyebrow="Solar PV Modules"
      title="High-efficiency PV modules engineered for endurance"
      subtitle="N-type, P-type, Made in USA and Residential modules built for maximum yield across every deployment scale."
      showPlaceholder={false}
      backgroundImage="/assets/hero-solar-modules-fields.png"
      greenTint
      fullScreen
      sections={[
        {
          heading: "Advanced cell technology",
          copy: "High-efficiency monocrystalline modules engineered using advanced technologies like TOPCon and bifacial cells, designed to deliver superior performance with efficiencies of 22–24%.",
        },
        {
          heading: "Built for every scale",
          copy: "Rooftops, Konark delivers cutting-edge technology tailored for maximum yield and long-term reliability.",
        },
      ]}
    />
  );
}
