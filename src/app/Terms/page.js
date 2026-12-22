import Terms from "@/component_terms/Terms";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

export const metadata = {
  title: "Terms and Conditions | Rolls Mania",
  description:
    "Read the Terms and Conditions for using the Rolls Mania website and services.",
};

export default function TermsPage() {
  return (
    <>
      <Header />

      <main>
        <Terms />
      </main>

      <Footer />
    </>
  );
}
