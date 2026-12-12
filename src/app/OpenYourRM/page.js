import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

import OpenYourRM from "@/components_OpenYourRM/OpenYourRM/OpenYourRM";

export const metadata = {
  title: "Food Franchise Opportunities in India | Rolls Mania",
  description:
    "Explore food franchise opportunities with Rolls Mania and build your own business with our support.",
};
export default function OpenYourRMPage() {
  return (
    <>
      <Header />
      <OpenYourRM />
      <Footer />
    </>
  );
}
