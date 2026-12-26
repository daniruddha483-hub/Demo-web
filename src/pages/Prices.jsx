import { Link } from "react-router-dom";
import { products } from "../data";
import Rows from "../components/Rows";

const notes = {
  "Wooden Doors": ["Shutter and polish", "Frame and hardware are extra"],
  "Dining Tables": ["Table and finish", "Chairs are extra"],
  "Coffee Tables": ["Table and finish", "Glass tops are extra"],
  "Beds and Bed Frames": ["Frame and base", "Mattress and storage are extra"],
  "Wooden Wardrobes": [
    "Carcass, shutters, basic shelves",
    "Mirrors and fittings are extra",
  ],
  "Kitchen Cabinets": [
    "Carcass, shutters, basic hinges",
    "Countertop and appliances are extra",
  ],
  "Wooden Shelves": [
    "Shelves, brackets, finish",
    "Special wall anchoring is extra",
  ],
  "Office Furniture": [
    "One basic unit with finish",
    "Chairs and wiring are extra",
  ],
  "Custom Furniture": ["Drawing, build and finish", "Quoted after discussion"],
};
const factors = [
  ["Wood type", "Solid teak costs more than plywood or MDF."],
  ["Dimensions", "Larger pieces need more material and labour."],
  ["Finish", "Polish, PU and laminate are priced differently."],
  ["Design complexity", "Carving, curves and drawers add work."],
];

export default function Prices() {
  return (
    <>
      <section>
        <h1>Prices</h1>
        <p>
          These are demonstration prices. Your final quotation depends on your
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
