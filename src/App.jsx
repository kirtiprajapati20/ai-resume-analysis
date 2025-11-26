import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Upload from "./Upload";
import Report from "./Report";
import { useEffect } from "react";
import "./App.css";
import AOS from "aos";
import "aos/dist/aos.css";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      offset: 100,
      once: true,
    });
  }, []);
  return (

      <Routes>
        <Route path="/" element={<Navigate to="/upload" replace />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/report" element={<Report />} />
      </Routes>

  );
}

export default App;
	