import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SectionAbout from "./components/SectionAbout";
import SectionSplit from "./components/SectionSplit";
import SectionPromise from "./components/SectionPromise";
import SectionHelp from "./components/SectionHelp";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <SectionAbout />
        <SectionSplit />
        <SectionPromise />
        <SectionHelp />
      </main>

      <Footer />
    </>
  );
}
