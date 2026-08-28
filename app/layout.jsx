import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const heading = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["500", "600", "700", "800"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  metadataBase: new URL("https://www.torontobylawsigns.com"),
  title: {
    default: "BYLAW SIGNS | Professional Bylaw & Property Signs",
    template: "%s | BYLAW SIGNS",
  },
  description:
    "Professional bylaw, parking, private property, safety and custom signs backed by over 15 years of industry experience.",
  openGraph: {
    title: "BYLAW SIGNS | Professional Bylaw & Property Signs",
    description:
      "Professional bylaw, parking, private property, safety and custom signs backed by over 15 years of industry experience.",
    siteName: "BYLAW SIGNS",
    type: "website",
    locale: "en_CA",
  },
  twitter: {
    card: "summary_large_image",
    title: "BYLAW SIGNS | Professional Bylaw & Property Signs",
    description:
      "Professional bylaw, parking, private property, safety and custom signs backed by over 15 years of industry experience.",
  },
  alternates: {
    canonical: "/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "BYLAW SIGNS",
  telephone: "+1-416-409-4373",
  email: "paul@torontobylawsigns.com",
  url: "https://www.torontobylawsigns.com",
  areaServed: "CA",
  description:
    "Professional bylaw, parking, private property, safety and custom signage backed by over 15 years of industry experience.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-CA">
      <body className={`${heading.variable} ${body.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
