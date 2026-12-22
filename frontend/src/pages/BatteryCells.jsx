import ContentPage from "../components/ContentPage";

export default function BatteryCells() {
  return (
    <ContentPage
      eyebrow="Battery Cells"
      title="Prismatic cells engineered for stability and longevity"
      subtitle="Prismatic lithium-ion and prismatic sodium-ion cells built to power our energy storage systems."
      showPlaceholder={false}
      backgroundImage="/assets/hero-battery-cells-sunlight.png"
      greenTint
      sections={[
        {
          heading: "Prismatic lithium-ion",
          copy: "High-energy-density lithium-ion cells engineered for long cycle life, thermal stability and consistent performance across demanding applications.",
        },
        {
          heading: "Prismatic sodium-ion",
          copy: "Next-generation sodium-ion cells offering a safer, more resource-abundant alternative for large-scale and cost-sensitive energy storage deployments.",
        },
      ]}
    />
  );
}
