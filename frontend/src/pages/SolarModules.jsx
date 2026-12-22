import { Link } from "react-router-dom";
import ContentPage from "../components/ContentPage";

const moduleTypes = [
  { label: "N-type modules", to: "/solar-modules/n-type" },
  { label: "P-type modules", to: "/solar-modules/p-type" },
  { label: "Made in USA modules", to: "/solar-modules/made-in-usa" },
  { label: "Residential modules", to: "/solar-modules/residential" },
];

export default function SolarModules() {
  return (
    <>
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
            copy: "High-efficiency monocrystalline modules engineered using advanced technologies like TOPCon and bifacial cells, designed to deliver superior performance with efficiencies of 22 — 24%.",
          },
          {
            heading: "Built for every scale",
            copy: "Rooftops, Konark delivers cutting-edge technology tailored for maximum yield and long-term reliability.",
          },
        ]}
      />

      <section className="bg-paper pb-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <h2 className="mb-8 font-display text-3xl font-medium tracking-[-0.02em] text-ink lg:text-5xl">
            Explore solar module types
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {moduleTypes.map((module) => (
              <Link
                key={module.to}
                to={module.to}
                className="group flex min-h-32 items-center justify-between rounded-sm border border-line bg-white px-6 py-5 font-semibold text-ink transition-colors hover:border-forest hover:bg-forest hover:text-white"
              >
                {module.label}
                <span aria-hidden="true" className="text-xl transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
