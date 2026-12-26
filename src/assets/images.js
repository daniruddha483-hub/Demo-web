// Replace any photo here; every page reads from this file.
const u = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`
export default {
  hero: u('1772442363851-738a548f6c5c', 1600),
  workshop: u('1786480390442-ae9ce7db4c7e'),
  marking: u('1659930087003-2d64e33181f7'),
  carving: u('1759523146335-0069847ceb16'),
  tools: u('1761544775659-aaa6fa2e5b3d'),
  chisel: u('1497219055242-93359eeed651'),
  bench: u('1788296817269-8df0458ab799'),
  carpentry: u('1779031242515-205111711b23'),
  door: u('1758416835960-a76095724b32'),
  dining: u('1758977404039-6e834be8eca8'),
  coffee: u('1777513538143-8525eb3943f6'),
  sideboard: u('1532588213355-52317771cce6'),
  chest: u('1544691560-fc2053d97726'),
  custom: u('1611269154421-4e27233ac5c7'),
  room: u('1725197953105-cde488f3f5bf'),
  bed: u('1505693416388-ac5ce068fe85'),
  wardrobe: u('1558997519-83ea9252edf8'),
  kitchen: u('1556911220-bff31c812dba'),
  shelf: u('1594620302200-9a762244a156'),
  office: u('1518455027359-f3f8164ba6bd'),
}
