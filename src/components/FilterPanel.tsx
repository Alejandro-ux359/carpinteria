import { useState } from "react";
import { categories } from "../data/product";

interface FilterPanelProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  priceRange: [number, number];
  onPriceChange: (range: [number, number]) => void;
  minRating: number;
  onRatingChange: (rating: number) => void;
  productCount: number;
  isMobileOpen: boolean;
  onMobileClose: () => void;
}

const FilterPanel = ({
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceChange,
  minRating,
  onRatingChange,
  productCount,
  isMobileOpen,
  onMobileClose,
}: FilterPanelProps) => {
  const [isRendered, setIsRendered] = useState(false);

 

  const handleClose = () => {
    onMobileClose();
  };

  const handleTransitionEnd = () => {
    if (!isMobileOpen) {
      setIsRendered(false);
    }
  };

  // Se renderiza cuando el padre abre, se desmonta al terminar la animación de cierre
  if (isMobileOpen && !isRendered) {
    setIsRendered(true);
  }

  const filterContent = (
    <>
      <div className="filter-panel__header">
        <h3 className="filter-panel__title">Filtros</h3>
        <span className="filter-panel__count">{productCount} productos</span>
      </div>

      <div className="filter-panel__section">
        <h4 className="filter-panel__label">Categoría</h4>
        <ul className="filter-panel__list">
          {categories.map((cat) => (
            <li key={cat}>
              <button
                className={`filter-panel__option ${selectedCategory === cat ? "filter-panel__option--active" : ""}`}
                onClick={() => onCategoryChange(cat)}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="filter-panel__section">
        <h4 className="filter-panel__label">Precio máximo</h4>
        <div className="filter-panel__range">
          <div className="filter-panel__range-labels">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}</span>
          </div>
          <input
            type="range"
            min={0}
            max={700}
            step={10}
            value={priceRange[1]}
            onChange={(e) =>
              onPriceChange([priceRange[0], Number(e.target.value)])
            }
            className="filter-panel__slider"
          />
        </div>
      </div>

      <div className="filter-panel__section">
        <h4 className="filter-panel__label">Calificación mínima</h4>
        <div className="filter-panel__rating-options">
          {[0, 3, 3.5, 4, 4.5].map((val) => (
            <button
              key={val}
              className={`filter-panel__rating-btn ${minRating === val ? "filter-panel__rating-btn--active" : ""}`}
              onClick={() => onRatingChange(val)}
            >
              {val === 0 ? (
                "Todas"
              ) : (
                <>
                  {val}+{" "}
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="var(--star-filled)">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                </>
              )}
            </button>
          ))}
        </div>
      </div>
    </>
  );

  return (
    <>
      <aside className="filter-panel">{filterContent}</aside>

      {isRendered && (
        <div className="filter-modal">
          <div
            className={`filter-modal__backdrop ${isMobileOpen ? "filter-modal__backdrop--visible" : ""}`}
            onClick={handleClose}
          />
          <div
            className={`filter-modal__sheet ${isMobileOpen ? "filter-modal__sheet--visible" : ""}`}
            onTransitionEnd={handleTransitionEnd}
          >
            <div className="filter-modal__topbar">
              <h3>Filtros</h3>
              <button className="filter-modal__close" onClick={handleClose}>
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <div className="filter-modal__body">{filterContent}</div>
            <button className="filter-modal__apply" onClick={handleClose}>
              Ver {productCount} productos
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default FilterPanel;
