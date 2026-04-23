import { Link } from "react-router-dom";

const Banner = () => {
  return (
    <section className="banner">
      <div className="banner__overlay" />
      <div className="banner__content">
        <span className="banner__badge">Artesanía en Madera</span>
        <h1 className="banner__title">
          Muebles Hechos a Mano
          <br />
          <span className="banner__title--accent">con Alma y Tradición</span>
        </h1>
        <p className="banner__subtitle">
          Cada pieza es única. Fabricamos muebles de madera maciza con técnicas
          artesanales transmitidas por generaciones. Diseño, calidad y
          calidez para tu hogar.
        </p>
        <div className="banner__actions">
          <Link to="/productos" className="banner__btn banner__btn--primary">
            Ver Productos
          </Link>
          <a
            href={`https://wa.me/5356877959`}
            target="_blank"
            rel="noopener noreferrer"
            className="banner__btn banner__btn--secondary"
          >
            Cotizar por WhatsApp
          </a>
        </div>
      </div>
      <div className="banner__scroll-hint">
        <span>Scroll</span>
        <div className="banner__scroll-line" />
      </div>
    </section>
  );
};

export default Banner;
