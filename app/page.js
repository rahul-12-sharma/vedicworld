import AnnouncementBar from "./(home)/home/AnnouncementBar";
import Banner from "./(home)/home/Banner";
import ProductsSection from "./(home)/home/ProductsSection";
import ManufacturingSection from "./(home)/home/ManufacturingSection";
import WhyChooseUs from "./(home)/home/WhyChooseUs";

export default function Home() {
  return (
    <div className="">
      < AnnouncementBar />
      <Banner />
      <ProductsSection />
      <ManufacturingSection />
      <WhyChooseUs />
    </div>
  );
}