import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import MenuHighlights from "./components/MenuHighlights";
import Gallery from "./components/Gallery";
import Reservations from "./components/Reservations";
import Testimonials from "./components/Testimonials";
import LocationHours from "./components/LocationHours";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <MenuHighlights />
      <Gallery />
      <Reservations />
      <Testimonials />
      <LocationHours />
      <Footer />
    </main>
  );
}
