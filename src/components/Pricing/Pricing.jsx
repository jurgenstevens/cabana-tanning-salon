import "./Pricing.css";

const levels = [
  { name: "Level 2", monthly: "$40", twoWeek: "$25", pkg100: "$55", pkg200: "$100", single: "10 min $8 \u00b7 15 min $10 \u00b7 20 min $12" },
  { name: "Level 3", monthly: "$50", twoWeek: "$30", pkg100: "$65", pkg200: "$120", single: "9 min $9 \u00b7 12 min $11 \u00b7 15 min $13" },
  { name: "Level 4", monthly: "$55", twoWeek: null, pkg100: "$75", pkg200: "$140", single: "6 min $9 \u00b7 9 min $12 \u00b7 12 min $15" },
  { name: "Level 5 Stand-Up", monthly: "9 min $65 \u00b7 12 min $80", twoWeek: null, pkg100: "$100", pkg200: "$190", single: "6 min $10 \u00b7 9 min $14 \u00b7 12 min $18" },
  { name: "Level 6", monthly: "6 min $60 \u00b7 8 min $75 \u00b7 10 min $90", twoWeek: null, pkg100: "$130", pkg200: "$250", single: "6 min $11 \u00b7 8 min $15 \u00b7 10 min $19" },
];

export default function Pricing() {
  return (
    <section id="pricing" className="pricing" aria-label="Pricing and packages">
      <p className="section-eyebrow">Real Pricing, No Surprises</p>
      <h2>Pricing &amp; Packages</h2>
      <div className="pricing-grid">
        {levels.map((l) => (
          <div className="pricing-card" key={l.name}>
            <h3>{l.name}</h3>
            {l.monthly && <p><span>Monthly Membership</span>{l.monthly}</p>}
            {l.twoWeek && <p><span>2 Week Membership</span>{l.twoWeek}</p>}
            <p><span>Package (100 min)</span>{l.pkg100}</p>
            <p><span>Package (200 min)</span>{l.pkg200}</p>
            <p className="single-sessions"><span>Single Sessions</span>{l.single}</p>
          </div>
        ))}
      </div>
      <p className="section-note">Student discount available on Level 2 &amp; Level 3 memberships.</p>
    </section>
  );
}
