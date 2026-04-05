import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import LandingPage from "./pages/LandingPage";
import ScrollToTop from "./components/ScrollToTop";
import CapturePortal from "./pages/CapturePortal";
import Studio from "./pages/Studio";
import DecisionGraph from "./pages/DecisionGraph";
import OutcomeEngine from "./pages/OutcomeEngine";
import About from "./pages/About";
import EarlyAccess from "./pages/EarlyAccess";
import { RealityProvider } from "./contexts/RealityContext";

function App() {
  return (
    <RealityProvider>
      <Router>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/capture" element={<CapturePortal />} />
            <Route path="/studio" element={<Studio />} />
            <Route path="/graph" element={<DecisionGraph />} />
            <Route path="/engine" element={<OutcomeEngine />} />
            <Route path="/about" element={<About />} />
            <Route path="/early-access" element={<EarlyAccess />} />
          </Routes>
        </Layout>
      </Router>
    </RealityProvider>
  );
}

export default App;
