import { useState } from "react";
import { products, services } from "../data";
import Card from "../components/Card";

const all = [...products, ...services];
const filters = ["All", "Furniture", "Doors", "Storage", "Services"];

export default function Products() {
  const [active, setActive] = useState("All");
  return (
    <section>
      <h1>Products and services</h1>
      <p>Prices are demonstration starting prices.</p>
      <div className="filters">
        {filters.map((f) => (
          <button
            key={f}
            aria-pressed={active === f}
            onClick={() => setActive(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="grid">
        {all
          .filter((p) => active === "All" || p.category === active)
          .map((p) => (
            <Card key={p.name} {...p} />
          ))}
      </div>
    </section>
  );
}
