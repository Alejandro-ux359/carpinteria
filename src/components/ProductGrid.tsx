import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";
import { products } from "../data/product";

const ProductGrid = () => {
  const featured = products.slice(0, 6);

  return (
    <section className="product-grid" id="productos">
      <div className="product-grid__header">
        <span className="product-grid__label">Nuestros Productos</span>
        <h2 className="product-grid__title">Piezas Artesanales</h2>
        <p className="product-grid__subtitle">
          Creamos piezas únicas de madera con técnicas artesanales. Llaveros,
          portaobjetos, repisas y más. Diseño funcional que embellece tu hogar.
        </p>
      </div>
      <div className="product-grid__container">
        {featured.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            index={index}
            onSelect={() => {}}
          />
        ))}
      </div>
      <div className="product-grid__footer">
        <Link to="/productos" className="product-grid__view-all">
          Ver todos los productos
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </Link>
      </div>
    </section>
  );
};

export default ProductGrid;
