import Loader from "./components/Loader.jsx";
import Hero from "./components/Hero.jsx";
import MeetWorkspace from "./components/workspace/MeetWorkspace.jsx";

export default function App() {
  return (
    <>
      <Loader />
      <Hero />
      <MeetWorkspace />
    </>
  );
}
