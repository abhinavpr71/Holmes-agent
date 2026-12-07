import Navbar from "./components/Navbar.jsx";
import Loader from "./components/Loader.jsx";
import Hero from "./components/Hero.jsx";
import ProductPreview from "./components/preview/ProductPreview.jsx";

export default function App() {
  return (
    <>
      <Loader />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <ProductPreview />
        {/* Milestone 3+ sections go here */}
      </main>
    </>
  );
}
