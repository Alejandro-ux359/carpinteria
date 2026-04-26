import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import WhatsAppButton from "./components/WhatsAppButton";

const BackToHome = () => {
  const location = useLocation();

  if (location.pathname !== "/productos") return null;

  return (
    <Link to="/" className="back-to-home">
      <span className="back-to-home__tooltip">Volver al Inicio</span>
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
        <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
      </svg>
    </Link>
  );
};


function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/productos" element={<ProductsPage />} />
        </Routes>
        <WhatsAppButton />
        <BackToHome />
      </div>
    </BrowserRouter>
  );
}

export default App;
