import Header from "@/components/Header/Header";
import Hero from "@/sections/Home/Hero/Hero";
import Welcome from "@/components/Welcome/Welcome";
import Menu from "@/components/Menu/Menu";
import Ingredients from "@/components/Ingredients/Ingredients";
import VideoSection from "@/components/VideoSection/VideoSection";
import Testimonials from "@/components/Testimonials/Testimonials";
import Footer from "@/components/Footer/Footer";
import ContactPage from "@/components_contact/contact/contact";

export const metadata = {
  title: "Contact Rolls Mania | Customer & Business Enquiries",
  description:
    "Get in touch with Rolls Mania for customer support, business enquiries and franchise opportunities.",
};

export default function Home() {
  return (
    <>
      {/* <Header /> */}
      <ContactPage />
      {/* <Hero />
      <Welcome />
      <Menu />
      <Ingredients />
      <VideoSection />
      <Testimonials /> */}
      {/* <Footer /> */}
    </>
  );
}
