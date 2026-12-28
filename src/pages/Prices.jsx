import { Link } from "react-router-dom";
import { products } from "../data";
import Rows from "../components/Rows";

const notes = {
  "Modular Kitchens": ["Cabinets and shutters", "Countertop and appliances quoted separately"],
  "Wardrobes": ["Frame, shutters, shelves", "Mirrors and fittings quoted separately"],
  "Modular Wardrobes": ["Sections and shelves", "Accessories quoted separately"],
  "Modern Kitchen Cabinets": ["Cabinets and shutters", "Hardware choice affects price"],
  "TV Units": ["Unit and panelling", "Electrical work quoted separately"],
  "Under-stair Storage": ["Drawers and cabinets", "Depends on staircase shape"],
};
const factors = [
  ["Materials", "The boards and fittings you choose change the cost."],
  ["Dimensions", "Larger pieces need more material and labour."],
  ["Finish", "Different finishes are priced differently."],
  ["Design complexity", "Extra compartments and drawers add work."],
];

export default function Prices() {
  return (
    <>
      <section>
        <h1>Prices</h1>
        <p>
          Every order is quoted after measurement. Your final quotation depends on your
          requirements. Taxes, transport and installation are quoted separately.
        </p>
        <div className="table">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Starting price</th>
                <th>Included</th>
                <th>Pricing notes</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.name}>
                  <td>
                    <img src={p.image} alt={p.name} loading="lazy" />
                    {p.name}
                  </td>
                  <td className="price">
                    {p.price || "Based on requirements"}
                  </td>
                  <td>{notes[p.name][0]}</td>
                  <td>{notes[p.name][1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="white cols">
        <h2>What changes the price</h2>
        <Rows data={factors} />
      </section>
      <section className="dark">
        <h2>Get a price for your measurements</h2>
        <Link className="btn" to="/contact?subject=Custom%20Quote">
          Request a Custom Quote
        </Link>
      </section>
    </>
  );
}
