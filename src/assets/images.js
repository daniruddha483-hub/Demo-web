// Every photo on the site is listed here (files are in public/images).
const i = (name) => `/images/${name}.webp`
export default {
  kitchen: i('kitchen-teal'),
  wardrobe: i('wardrobe-white'),
  walnut: i('wardrobe-walnut'),
  open: i('wardrobe-open'),
  tv: i('tv-unit'),
  stairs: i('under-stair-storage'),
  edgeBander: i('machine-edge-bander'),
  panelSaw: i('machine-panel-saw'),
  slidingSaw: i('machine-sliding-saw'),
  cnc: i('machine-cnc-drill'),
}
