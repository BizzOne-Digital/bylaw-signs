export const categories = [
  "All Signs",
  "Parking",
  "Private Property",
  "Fire Route",
  "Safety",
  "Property Management",
  "Custom Signs",
];

export const products = [
  {
    slug: "no-parking-any-time",
    title: "No Parking Any Time",
    category: "Parking",
    description:
      "A clear, high-visibility sign restricting parking at all times, ideal for laneways, fire access routes and private driveways.",
    image: "/img1.png",
  },
  {
    slug: "reserved-parking",
    title: "Reserved Parking",
    category: "Parking",
    description:
      "Designate specific parking spots for staff, tenants or visitors with a professional reserved parking sign.",
    image: "/img2.png",
  },
  {
    slug: "visitor-parking",
    title: "Visitor Parking",
    category: "Parking",
    description:
      "Direct guests and visitors to designated parking areas with a clean, easy-to-read visitor parking sign.",
    image: "/img3.png",
  },
  {
    slug: "private-property",
    title: "Private Property",
    category: "Private Property",
    description:
      "Establish clear property boundaries and deter unauthorized use with a durable private property sign.",
    image: "/img4.png",
  },
  {
    slug: "unauthorized-vehicles-towed",
    title: "Unauthorized Vehicles Will Be Towed",
    category: "Private Property",
    description:
      "Protect private parking areas by clearly stating tow-away enforcement for unauthorized vehicles.",
    image: "/img5.png",
  },
  {
    slug: "fire-route-no-parking",
    title: "Fire Route – No Parking",
    category: "Fire Route",
    description:
      "Keep fire access routes clear and compliant with municipal bylaws using a standard fire route sign.",
    image: "/img6.png",
  },
  {
    slug: "speed-limit-10",
    title: "Speed Limit 10 km/h",
    category: "Safety",
    description:
      "Help manage vehicle speed within parking areas and private roadways with clear speed limit signage.",
    image: "/img7.png",
  },
  {
    slug: "speed-limit-15",
    title: "Speed Limit 15 km/h",
    category: "Safety",
    description:
      "Improve pedestrian and vehicle safety in commercial and residential properties with visible speed control signs.",
    image: "/img8.png",
  },
];

export const sizeOptions = ["Small", "Medium", "Large", "Custom"];
export const materialOptions = ["Aluminum", "Coroplast", "Custom"];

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
