import { useState } from "react";

interface SearchBarProps {
  onSearch: (term: string) => void;
}

const WHATSAPP_NUMBER = "5356877959";

const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [value, setValue] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value;
    setValue(term);
    onSearch(term);
  };

  const clearSearch = () => {
    setValue("");
    onSearch("");
  };

  const message = encodeURIComponent(
    "Hola, no encontré lo que busco en su catálogo. Me gustaría hacer una consulta."
  );
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

  return (
    <div className="search-section">
      <div className="search-bar">
        <svg className="search-bar__icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          className="search-bar__input"
          placeholder="Buscar por título, descripción o categoría..."
          value={value}
          onChange={handleChange}
        />
        {value && (
          <button className="search-bar__clear" onClick={clearSearch}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>
      <p className="search-section__hint">
        ¿No encuentras lo que buscas?{" "}
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="search-section__link">
          Contáctanos por WhatsApp
        </a>{" "}
        y te ayudamos a resolverlo.
      </p>
    </div>
  );
};

export default SearchBar;
