import PrivacyPolicy from "@/components_privacy-policy/PrivacyPolicy";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

export const metadata = {
  title: "Privacy Policy | Rolls Mania",
  description:
    "Read the Privacy Policy of Rolls Mania to understand how we collect, use and protect your information.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />

      <main>
        <PrivacyPolicy />
      </main>

      <Footer />
    </>
  );
}
