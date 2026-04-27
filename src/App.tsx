import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import WhatsAppButton from "./components/WhatsAppButton";

// Lazy loading — cada página se descarga solo cuando se visita
const HomePage = lazy(() => import("./pages/HomePage"));
const ProductsPage = lazy(() => import("./pages/ProductsPage"));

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

// Loader que se muestra mientras carga la página
const PageLoader = () => (
  <div style={{
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    fontFamily: "var(--font-body)",
    color: "var(--text-muted)",
    fontSize: "1.1rem"
  }}>
    Cargando...
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/productos" element={<ProductsPage />} />
          </Routes>
        </Suspense>
        <WhatsAppButton />
        <BackToHome />
      </div>
    </BrowserRouter>
  );
}

export default App;
