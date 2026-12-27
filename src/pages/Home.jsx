import { Link } from "react-router-dom";
import img from "../assets/images";
import { products, services } from "../data";
import Card from "../components/Card";
import Split from "../components/Split";
import Rows from "../components/Rows";
import ProductSlider from "../components/ProductSlider";

const reasons = [
  ["Made to order", "Sizes, layout and finish are agreed before we cut."],
  ["Selected wood", "Boards are checked for moisture, knots and straightness."],
  ["Skilled joinery", "Joints are chosen to suit the load each piece carries."],
  [
    "Built for daily use",
    "Hardware and finishes picked for wear and easy cleaning.",
  ],
];
const quotes = [
  ["The wardrobe fits our uneven wall without a gap.", "Priya S."],
  ["They showed us drawings first and kept to them.", "Arjun M."],
  ["Our old dining table looks cared for again.", "Farah K."],
];

export default function Home() {
  return (
    <>
      <Split image={img.hero} alt="Wooden dining set in sunlight" tone="hero">
        <h1>Quality Woodwork, Made for Your Space.</h1>
        <p>
          Oak & Grain makes furniture, doors, cabinets, wardrobes and interior
          woodwork to your measurements.
        </p>
        <Link className="btn" to="/products">
          Explore Our Products
        </Link>
      </Split>
      <Split image={img.workshop} alt="Workbench with hand tools" flip>
        <h2>A workshop for homes and offices</h2>
        <p>
          We measure your room, draw the piece, agree the wood and finish, then
          build and fit it.
        </p>
        <Link to="/about">Read about the company</Link>
      </Split>
      <ProductSlider />
      <section className="white">
        <h2>Featured products</h2>
        <div className="grid">
          {products.slice(0, 3).map((p) => (
            <Card key={p.name} {...p} />
          ))}
        </div>
      </section>
      <section className="dark cols">
        <h2>Services</h2>
        <Rows data={services.map((s) => [s.name, s.text])} />
      </section>
      <section className="cols">
        <h2>Why choose Oak & Grain</h2>
        <Rows data={reasons} />
      </section>
      <section className="white">
        <h2>From our customers</h2>
        <p>Sample testimonials for this demo.</p>
        <div className="grid">
          {quotes.map(([q, n]) => (
            <blockquote key={n}>
              <p>“{q}”</p>
              <cite>{n}</cite>
            </blockquote>
          ))}
        </div>
      </section>
      <section className="dark">
        <h2>Tell us what you need made</h2>
        <p>Share your room size, a photo or a rough sketch.</p>
        <Link className="btn" to="/contact">
          Send an Enquiry
        </Link>
      </section>
    </>
  );
}
