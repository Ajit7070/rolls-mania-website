import Header from "@/components/Header/Header";
import Hero from "@/sections/Home/Hero/Hero";
import Welcome from "@/components/Welcome/Welcome";
import Menu from "@/components/Menu/Menu";
import CustomerFavorites from "@/components/CustomerFavorites/CustomerFavorites";
import Ingredients from "@/components/Ingredients/Ingredients";
import VideoSection from "@/components/VideoSection/VideoSection";
import Testimonials from "@/components/Testimonials/Testimonials";
import Footer from "@/components/Footer/Footer";

// SEO Metadata
export const metadata = {
  title: "Rolls Mania | Signature Rolls, Wraps, Fries & More",
  description:
    "Explore delicious signature rolls, wraps, fries and more at Rolls Mania.",
};

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Welcome />
      <Menu />
      <CustomerFavorites />
      <Ingredients />
      <VideoSection />
      <Testimonials />
      <Footer />
    </>
  );
}
