import { useState } from "react";
import { Link } from "react-router-dom";
import img from "../assets/images";
import { products, services } from "../data";
import Card from "../components/Card";
import Split from "../components/Split";
import Rows from "../components/Rows";
import ProductSlider from "../components/ProductSlider";
import ScrollExpand from "../components/ScrollExpand";
import RotatingText from "../components/RotatingText";
import AnimatedContent from "../components/AnimatedContent";
import AeroShards from "../components/Areoshards";

const reasons = [
  ["Made to measure", "Each project follows your measurements and design."],
  [
    "Chosen materials",
    "Boards, fittings and handles are selected for the job.",
  ],
  [
    "Quality checked",
    "Measurements, joints and finish are checked before delivery.",
  ],
  ["Fitted for you", "We transport and install the furniture at your home."],
];

export default function Home() {
  const [shardError, setShardError] = useState("");
  return (
    <>
      <ScrollExpand
        src={img.kitchen}
        alt="Teal and white modular kitchen"
        title="Made for your space"
        scrollHint="Scroll"
        useWindowScroll
        style={{ height: "auto" }}
      >
        <div className="over">
          <h1>Oak & Grain</h1>
          <p>
            Wardrobes, modular kitchens and cabinets made to your measurements.
          </p>
          <Link className="btn" to="/products">
            Explore Our Products
          </Link>
        </div>
      </ScrollExpand>

      <Split image={img.wardrobe} alt="White fitted wardrobe" flip>
        <h2>We build</h2>
        <RotatingText
          texts={["wardrobes", "modular kitchens", "TV units", "storage"]}
          mainClassName="rotator"
          staggerDuration={0.02}
          rotationInterval={2500}
        />
        <p>
          From measurement and design to installation, for homes in Mangalore
          and nearby.
        </p>
        <Link to="/about">Read about the company</Link>
      </Split>
      <ProductSlider />
      <section className="white">
        <h2>Featured products</h2>
        <AnimatedContent className="grid" stagger={0.12} distance={50}>
          {products.slice(0, 3).map((p) => (
            <Card key={p.name} {...p} />
          ))}
        </AnimatedContent>
      </section>
      <section className="dark cols">
        <h2>Services</h2>
        <Rows data={services.map((s) => [s.name, s.text])} />
      </section>
      <section className="cols">
        <h2>Why choose Oak & Grain</h2>
        <Rows data={reasons} />
      </section>
      <section className="dark band">
        <div className="backdrop" aria-hidden="true">
          {shardError ? (
            <img className="fallback" src={img.walnut} alt="" />
          ) : (
            <AeroShards
              shardColor="#D9C7AE"
              accentColor="#FFB45C"
              count={1300}
              mouseInteraction={false}
              onError={(e) => {
                console.error("AeroShards:", e);
                setShardError(e.message);
              }}
            />
          )}
        </div>
        <h2>Tell us what you need made</h2>
        <p>Share your room size, a photo or a rough sketch.</p>
        <Link className="btn" to="/contact">
          Send an Enquiry
        </Link>
      </section>
    </>
  );
}
