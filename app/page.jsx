import Hero from "@/components/home/Hero";
import Categories from "@/components/home/Categories";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import AboutPreview from "@/components/home/AboutPreview";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Industries from "@/components/home/Industries";
import CustomSignCTA from "@/components/home/CustomSignCTA";
import Process from "@/components/home/Process";
import TrustBar from "@/components/home/TrustBar";
import FinalCTA from "@/components/home/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <AboutPreview />
      <WhyChooseUs />
      <Industries />
      <CustomSignCTA />
      <Process />
      <TrustBar />
      <FinalCTA />
    </>
  );
}
