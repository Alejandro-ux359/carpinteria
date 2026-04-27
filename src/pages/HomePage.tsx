import { lazy, Suspense } from "react";
import Banner from "../components/Banner";

const ProductGrid = lazy(() => import("../components/ProductGrid"));
const Footer = lazy(() => import("../components/Footer"));

const HomePage = () => {
  return (
    <>
      <Banner />
      <Suspense fallback={null}>
        <ProductGrid />
      </Suspense>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  );
};

export default HomePage;
