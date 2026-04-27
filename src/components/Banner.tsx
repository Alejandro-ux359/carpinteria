import { Link } from "react-router-dom";

const WHATSAPP_NUMBER = "5356877959";

const Banner = () => {
  const message = encodeURIComponent(
    "Hola, me gustaría obtener más información sobre sus productos.",
  );
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

  return (
    <section className="banner">
      <picture>
        <source
          media="(max-width: 768px)"
          srcSet="/banner/bannerHome-mobile.webp"
        />
        <img
          src="/banner/bannerHome.webp"
          alt="Artesanía en madera"
          className="banner__image"
          width="1920"
          height="1080"
          fetchPriority="high"
        />
      </picture>

      <div className="banner__overlay" />
      <Link to="/" className="banner__logo-link">
        <img
          src="/logo/logomf.webp"
          alt="Logo"
          className="banner__logo"
          width="110"
          height="110"
          fetchPriority="high"
        />
      </Link>
      <div className="banner__content">
        <span className="banner__badge">Artesanía en Madera</span>
        <h1 className="banner__title">
          Hechos a Mano
          <br />
          <span className="banner__title--accent">con Alma y Tradición</span>
        </h1>
        <p className="banner__subtitle">
          Artesanía en madera fina hecha a mano con técnicas tradicionales.
          Llaveros, repisas, portaobjetos y decoración artesanal. Diseño
          funcional de carpintería que embellece tu hogar.
        </p>

        <div className="banner__actions">
          <Link to="/productos" className="banner__btn banner__btn--primary">
            Ver Productos
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="banner__btn banner__btn--secondary"
          >
            Ir a WhatsApp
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
