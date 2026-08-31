export const categories = [
  "All Signs",
  "Custom Signs",
  "Property Management",
  "Parking",
];

export const products = [
  {
    slug: "door-escutcheon-metal-plates",
    title: "Door Escutcheon Metal Plates",
    category: "Custom Signs",
    description:
      "Custom cut brushed metal escutcheon plates with unit numbers and precision hardware cutouts, built to match your door hardware exactly.",
    image: "/clint1.jpg",
  },
  {
    slug: "metal-cutout-address-numbers",
    title: "Metal Cutout Address Numbers",
    category: "Custom Signs",
    description:
      "Dimensional brushed metal address numbers for building exteriors, giving properties a clean, premium identification sign.",
    image: "/clint2.jpg",
  },
  {
    slug: "metal-cutout-logos",
    title: "Metal Cutout Logos",
    category: "Custom Signs",
    description:
      "Precision-cut mirror-finish metal logo signs for lobbies, feature walls and building branding.",
    image: "/clint3.jpg",
  },
  {
    slug: "elevator-exit-suite-directionals",
    title: "Elevator Exit Suite Directionals",
    category: "Property Management",
    description:
      "Directional wayfinding signs marking suite ranges near elevators and exits, keeping visitors and residents moving with confidence.",
    image: "/clint4.jpg",
  },
  {
    slug: "elevator-exit-suite-directionals-braille",
    title: "Elevator Exit Suite Directionals with Braille",
    category: "Property Management",
    description:
      "Accessible directional signage with raised text and Braille, supporting compliant wayfinding near elevators and exits.",
    image: "/clint5.jpg",
  },
  {
    slug: "amenity-name-plate-sign",
    title: "Amenity Plastic Name Plate Sign",
    category: "Property Management",
    description:
      "Professional brushed name plate signage for offices, suites and amenity spaces, custom engraved with names and titles.",
    image: "/clint6.jpg",
  },
  {
    slug: "amenity-conference-room-sign",
    title: "Amenity Plastic Conference Room Sign",
    category: "Property Management",
    description:
      "Polished gold-tone room identification sign, ideal for conference rooms, offices and shared amenity spaces.",
    image: "/clint7.jpg",
  },
  {
    slug: "parking-level-exit-safety-sign",
    title: "Parking Level Exit & Vehicle Safety Sign",
    category: "Parking",
    description:
      "Combined exit and vehicle safety notice sign for parking levels, reminding drivers to stay alert and secure their vehicles.",
    image: "/clint8.jpg",
  },
  {
    slug: "parking-level-convex-mirror",
    title: "Parking Level Convex Safety Mirror",
    category: "Parking",
    description:
      "Wide-angle convex safety mirror for parking levels and garages, improving visibility around blind corners.",
    image: "/clint9.jpg",
  },
  {
    slug: "parking-level-exit-signage-set",
    title: "Parking Level Exit Signage Set",
    category: "Parking",
    description:
      "A full set of directional exit signs for stairwells and parking levels, available in multiple arrow and orientation configurations.",
    image: "/clint10.jpg",
  },
];

export const sizeOptions = ["Small", "Medium", "Large", "Custom"];
export const materialOptions = [
  "Aluminum",
  "Stainless Steel",
  "Brass",
  "Coroplast",
  "Custom",
];

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(product, count = 4) {
  return products
    .filter((p) => p.slug !== product.slug && p.category === product.category)
    .slice(0, count)
    .concat(
      products
        .filter((p) => p.slug !== product.slug && p.category !== product.category)
        .slice(0, count)
    )
    .slice(0, count);
}
