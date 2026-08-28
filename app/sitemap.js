import { products } from "@/data/products";

export default function sitemap() {
  const base = "https://www.torontobylawsigns.com";

  const staticRoutes = ["", "/about", "/services", "/shop", "/contact"].map(
    (route) => ({
      url: `${base}${route}`,
      lastModified: new Date(),
    })
  );

  const productRoutes = products.map((p) => ({
    url: `${base}/shop/${p.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...productRoutes];
}
