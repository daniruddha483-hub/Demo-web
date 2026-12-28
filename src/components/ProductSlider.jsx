import LiquidDrag from './LiquidDrag'
import img from '../assets/images'

const items = [
  { title: 'Modular Kitchens', image: img.kitchen, background: '#F5F0E8', color: '#30251E' },
  { title: 'Wardrobes', image: img.wardrobe, background: '#D9C7AE', color: '#30251E' },
  { title: 'TV Units', image: img.tv, background: '#30251E', color: '#F5F0E8' },
  { title: 'Under-stair Storage', image: img.stairs, background: '#8A6A4E', color: '#FFFFFF' },
]

export default function ProductSlider() {
  return (
    <div style={{ height: 'clamp(360px, 70vh, 560px)' }}>
      <LiquidDrag items={items} ariaLabel="Our products" fontFamily="'Playfair Display', serif" dispersion={0.3} shine={0.5} />
    </div>
  )
}
