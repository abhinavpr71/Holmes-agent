import Loader from "./components/Loader.jsx";
import Hero from "./components/Hero.jsx";

// The previous marketing landing sections are kept on disk for reference, but
// the rebuild now renders only the new hero (which owns the new Navbar).
// import Navbar from "./components/Navbar.jsx";
// import ProductPreview from "./components/preview/ProductPreview.jsx";

export default function App() {
  return (
    <>
      <Loader />
      <Hero />
    </>
  );
}
