import img from './assets/images'
const item = (name, category, image, price, text) => ({ name, category, image, price, text })
export const products = [
  item('Wooden Doors', 'Doors', img.door, '₹8,000', 'Solid and engineered wood doors for entrances and rooms.'),
  item('Dining Tables', 'Furniture', img.dining, '₹12,000', 'Four to eight seaters, sized to your dining space.'),
  item('Coffee Tables', 'Furniture', img.coffee, '₹4,500', 'Low tables with open shelves or drawers.'),
  item('Beds and Bed Frames', 'Furniture', img.bed, '₹18,000', 'Sturdy frames with optional storage below.'),
  item('Wooden Wardrobes', 'Storage', img.wardrobe, '₹15,000', 'Hinged or sliding wardrobes planned around what you store.'),
  item('Kitchen Cabinets', 'Storage', img.kitchen, '₹1,200 per sq. ft.', 'Base, wall and tall units with moisture-resistant boards.'),
  item('Wooden Shelves', 'Storage', img.shelf, '₹2,500', 'Wall-mounted and freestanding shelving.'),
  item('Office Furniture', 'Furniture', img.office, '₹7,500', 'Desks, meeting tables and file storage.'),
  item('Custom Furniture', 'Furniture', img.custom, null, 'A piece made from your drawing, photo or room measurements.'),
]
export const services = [
  item('Custom Furniture Manufacturing', 'Services', img.carpentry, null, 'Design, build and finishing in our workshop.'),
  item('Kitchen Woodwork', 'Services', img.bench, '₹1,200 per sq. ft.', 'Cabinets, shutters and drawer systems.'),
  item('Interior Woodwork', 'Services', img.room, null, 'Panelling, partitions and built-ins.'),
  item('Door and Frame Installation', 'Services', img.marking, '₹1,500', 'Measuring, fitting frames, hanging doors and hardware.'),
  item('Furniture Restoration', 'Services', img.chisel, '₹2,000', 'Joint repair, sanding and refinishing.'),
  item('Custom Measurements and Designs', 'Services', img.tools, '₹500', 'A site visit, measurements and a drawing to approve.'),
]
