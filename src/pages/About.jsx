import img from "../assets/images";
import Split from "../components/Split";
import Rows from "../components/Rows";
import AnimatedContent from "../components/AnimatedContent";

const woods = [
  ["Boards", "Chosen to suit each design and requirement."],
  ["Fittings and handles", "Selected along with accessories for daily use."],
];
const steps = [
  "Collect your requirements",
  "Measure the space",
  "Prepare the design",
  "Select materials",
  "Cut, process and assemble",
  "Finish and check quality",
  "Transport and install",
];
const values = [
  ["Customer focus", "We aim to understand and meet your requirements."],
  ["Quality", "We keep improving our products and finishing."],
  ["Timely service", "Delivery and installation on time."],
];
const machines = [
  ["Edge banding machine", img.edgeBander],
  ["Panel saw", img.panelSaw],
  ["Sliding table saw", img.slidingSaw],
  ["CNC drilling machine", img.cnc],
];

export default function About() {
  return (
    <>
      <Split
        image={img.walnut}
        alt="Walnut finish wardrobe frame"
        tone="hero"
      >
        <h1>About Oak & Grain</h1>
        <p>A furniture and interior manufacturer in Yeyyadi, Mangalore, established in 2025.</p>
      </Split>
      <section className="white cols">
        <h2>Our vision</h2>
        <div>
          <p>To become a trusted and innovative furniture and interior company with modern, customer-focused solutions.</p>
          <p>Our team works together on every order, from the first discussion to final installation.</p>
        </div>
      </section>
      <section className="cols">
        <h2>Materials</h2>
        <Rows data={woods} />
      </section>
      <Split image={img.edgeBander} alt="Edge banding machine" tone="dark">
        <h2>Making and finishing</h2>
        <ol>
          {steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </Split>
      <Split
        image={img.open}
        alt="Wardrobe compartments"
        flip
        tone="white"
      >
        <h2>Quality standards</h2>
        <p>
          Before delivery we check measurements, joints, finishing and overall product quality.
        </p>
      </Split>
      <section className="white">
        <h2>Our machines</h2>
        <AnimatedContent className="machines" stagger={0.1} distance={40}>
          {machines.map(([name, src]) => (
            <figure key={name}>
              <img src={src} alt={name} loading="lazy" />
              <figcaption>{name}</figcaption>
            </figure>
          ))}
        </AnimatedContent>
      </section>
      <section className="cols">
        <h2>Our values</h2>
        <Rows data={values} />
      </section>
    </>
  );
}
