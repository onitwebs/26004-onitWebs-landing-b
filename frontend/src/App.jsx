import { Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import PortfolioDetailPage from "./pages/PortfolioDetailPage";
import ContactPage from "./pages/ContactPage";
import ContactCompletePage from "./pages/ContactCompletePage";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/portfolio/:id" element={<PortfolioDetailPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/contact/complete" element={<ContactCompletePage />} />
      </Routes>
    </div>
  );
}

export default App;