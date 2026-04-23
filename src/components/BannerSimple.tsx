const BannerSimple = () => {
  return (
    <section className="banner-simple">
      <img
        src="/banner-catalogo.jpg"
        alt="Catálogo de carpintería"
        className="banner-simple__image"
      />
      <div className="banner-simple__overlay" />
      <div className="banner-simple__content">
        <span className="banner-simple__badge">Catálogo Completo</span>
        <h1 className="banner-simple__title">Nuestros Productos</h1>
        <p className="banner-simple__subtitle">
          Explora nuestra colección completa de muebles artesanales.
          Cada pieza es única, fabricada a mano con maderas seleccionadas.
        </p>
      </div>
    </section>
  );
};

export default BannerSimple;
