import img from './assets/images'
const item = (name, category, image, text) => ({ name, category, image, price: null, text })
export const products = [
  item('Modular Kitchens', 'Kitchens', img.kitchen, 'Organised cabinets that make good use of kitchen space.'),
  item('Wardrobes', 'Wardrobes', img.wardrobe, 'Planned around your space, storage needs and taste.'),
  item('Modular Wardrobes', 'Wardrobes', img.walnut, 'Flexible compartments, shelves and sections.'),
  item('Modern Kitchen Cabinets', 'Kitchens', img.kitchen, 'Made to your measurements and design.'),
  item('TV Units', 'Interiors', img.tv, 'Wall units with panelling and storage.'),
  item('Under-stair Storage', 'Interiors', img.stairs, 'Cabinets and drawers fitted below the staircase.'),
]
export const services = [
  item('Design and Measurement', 'Services', img.open, 'We measure your space and prepare a suitable design.'),
  item('Manufacturing and Finishing', 'Services', img.cnc, 'Cutting, assembly, finishing and quality checks.'),
  item('Delivery and Installation', 'Services', img.walnut, 'Careful transport and fitting to the approved design.'),
]
