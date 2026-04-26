import { useState, useMemo } from "react";
import BannerSimple from "../components/BannerSimple";
import SearchBar from "../components/SearchBar";
import FilterPanel from "../components/FilterPanel";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";
import Footer from "../components/Footer";
import { products } from "../data/product";
import type { Product } from "../types";

const ProductsPage = () => {
  const [category, setCategory] = useState("Todas");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 700]);
  const [minRating, setMinRating] = useState(0);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCategory = category === "Todas" || p.category === category;
      const matchPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
      const matchRating = p.rating >= minRating;

      const matchSearch = searchTerm
        ? p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.shortDescription.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.longDescription.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.category.toLowerCase().includes(searchTerm.toLowerCase())
        : true;

      return matchCategory && matchPrice && matchRating && matchSearch;
    });
  }, [category, priceRange, minRating, searchTerm]);

  return (
    <>
      <BannerSimple />
      <SearchBar onSearch={setSearchTerm} />
      <div className="products-layout">
        <FilterPanel
          selectedCategory={category}
          onCategoryChange={setCategory}
          priceRange={priceRange}
          onPriceChange={setPriceRange}
          minRating={minRating}
          onRatingChange={setMinRating}
          productCount={filtered.length}
          isMobileOpen={mobileFilterOpen}
          onMobileClose={() => setMobileFilterOpen(false)}
        />
        <main className="products-main">
          <div className="products-grid">
            {filtered.length > 0 ? (
              filtered.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={index}
                  onSelect={setSelectedProduct}
                />
              ))
            ) : (
              <div className="products-empty">
                <p>No se encontraron productos con estos filtros.</p>
              </div>
            )}
          </div>
        </main>
      </div>

      <button
        className="filter-fab"
        onClick={() => setMobileFilterOpen(true)}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <path d="M3 5a1 1 0 011-1h16a1 1 0 01.8 1.6L15 13v6.5a1 1 0 01-.4.8l-3 2.5A1 1 0 0110 22v-8.5L3.2 5.6A1 1 0 013 5z" />
        </svg>
        Filtros
      </button>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <Footer />
    </>
  );
};

export default ProductsPage;
