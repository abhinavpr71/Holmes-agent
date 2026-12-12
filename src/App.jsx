import { Navigate, Route, Routes } from "react-router-dom";
import Hero from "./components/Hero.jsx";
import Loader from "./components/Loader.jsx";
import MeetWorkspace from "./components/workspace/MeetWorkspace.jsx";
import WorkspacePage from "./workspace/WorkspacePage.jsx";

function LandingPage() {
  return (
    <>
      <Loader />
      <Hero />
      <MeetWorkspace />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/app" element={<WorkspacePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
