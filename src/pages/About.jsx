import img from "../assets/images";
import Split from "../components/Split";
import Rows from "../components/Rows";

const woods = [
  [
    "Teak",
    "Durable and water resistant; used for doors and premium furniture.",
  ],
  ["Sheesham", "Dense with strong grain; used for tables and beds."],
  ["Oak and walnut", "Used for visible surfaces and veneers."],
  ["BWP plywood and MDF", "Stable boards for cabinets and wardrobes."],
];
const steps = [
  "Measure the site and discuss use",
  "Approve drawings, material and price",
  "Season, cut and join",
  "Sand and apply polish, oil or laminate",
  "Inspect, deliver and fit",
];
const values = [
  ["Honest materials", "The quotation names every wood and board used."],
  ["Clear pricing", "Changes are priced before they are made."],
  ["Care after delivery", "We explain upkeep and take repair requests."],
];

export default function About() {
  return (
    <>
      <Split
        image={img.carving}
        alt="Wood carving at a workshop table"
        tone="hero"
      >
        <h1>About Oak & Grain</h1>
        <p>
          We are a woodworking company making custom furniture, doors, cabinets
          and interior fittings.
        </p>
      </Split>
      <section className="white cols">
        <h2>Our story</h2>
        <div>
          <p>
            Oak & Grain began as a small repair workshop. Customers who brought
            in broken chairs started asking for new tables and shelves, and
            made-to-order work became the core of the business.
          </p>
          <p>
            Today we specialize in furniture and fitted woodwork for rooms where
            standard sizes do not fit. We start with how a piece will be used,
            and keep the design simple enough to repair.
          </p>
        </div>
      </section>
      <section className="cols">
        <h2>Wood and materials</h2>
        <Rows data={woods} />
      </section>
      <Split image={img.marking} alt="Marking a wooden board" tone="dark">
        <h2>Making and finishing</h2>
        <ol>
          {steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </Split>
      <Split
        image={img.sideboard}
        alt="Finished wooden sideboard"
        flip
        tone="white"
      >
        <h2>Quality standards</h2>
        <p>
          Before delivery we check that joints are tight, doors and drawers run
          smoothly, edges are sealed and the finish is even.
        </p>
      </Split>
      <section className="cols">
        <h2>Our values</h2>
        <Rows data={values} />
      </section>
    </>
  );
}
