import Navigation from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import About from "./components/About";
import Product from "./components/Product";
import MediaSocial from "./components/MediaSocial"; // <-- import baru
import Testimonial from "./components/Testimonial";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navigation />
      <Hero />
      <Menu />
      <About />
      <Product />
      <MediaSocial />
      <Testimonial />
      <Footer />
    </>
  );
}

export default App;
