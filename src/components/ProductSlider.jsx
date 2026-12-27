import LiquidDrag from "./LiquidDrag";
import img from "../assets/images";

const items = [
  {
    title: "Dining Tables",
    image: img.dining,
    background: "#F5F0E8",
    color: "#30251E",
  },
  {
    title: "Wooden Doors",
    image: img.door,
    background: "#D9C7AE",
    color: "#30251E",
  },
  {
    title: "Cabinets",
    image: img.sideboard,
    background: "#30251E",
    color: "#F5F0E8",
  },
  {
    title: "Coffee Tables",
    image: img.coffee,
    background: "#8A6A4E",
    color: "#FFFFFF",
  },
];

export default function ProductSlider() {
  return (
    <div style={{ height: "clamp(360px, 70vh, 560px)" }}>
      <LiquidDrag
        items={items}
        ariaLabel="Our products"
        fontFamily="'Playfair Display', serif"
        dispersion={0.3}
        shine={0.5}
      />
    </div>
  );
}
