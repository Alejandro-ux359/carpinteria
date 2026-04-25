import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const whatsappNumber = import.meta.env.VITE_WHATSAPP || "5356877959";

  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <h3 className="footer__logo">Carpintería Artesanal</h3>
          <p className="footer__tagline">
            Creamos piezas únicas de madera con técnicas artesanales. Llaveros,
            portaobjetos, repisas y más. Diseño funcional que embellece tu
            hogar.
          </p>
        </div>
        <div className="footer__links">
          <div className="footer__col">
            <h4 className="footer__col-title">Navegación</h4>
            <ul>
              <li>
                <Link to="/productos">Productos</Link>
              </li>
              <li>
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Contacto
                </a>
              </li>
            </ul>
          </div>
          <div className="footer__col">
            <h4 className="footer__col-title">Contacto</h4>
            <ul>
              <li>
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a href="mailto:info@carpinteria.com">info@carpinteria.com</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer__bottom">
        <p>
          &copy; {currentYear} Carpintería Artesanal. Todos los derechos
          reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
