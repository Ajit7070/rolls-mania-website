import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import StoreLocator from "@/components_storelocator/StoreLocator/StoreLocator";

export const metadata = {
  title: "Find Rolls Mania Near You | Store Locator",
  description:
    "Find your nearest Rolls Mania outlet and visit us for your favourite rolls and snacks.",
};
export default function StoreLocatorPage() {
  return (
    <>
      <Header />
      <StoreLocator />
      <Footer />
    </>
  );
}
