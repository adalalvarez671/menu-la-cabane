const PLACEHOLDER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='200' viewBox='0 0 240 200'%3E%3Crect width='240' height='200' fill='%23EFE2CB'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='52'%3E🍽️%3C/text%3E%3C/svg%3E";

export default function TarjetaPlatillo({ platillo }) {
  const { nombre, descripcion, precios, imagen, vegetariana, temporada, tartine } = platillo;
  const entradas = Object.entries(precios);
  const tieneTamanios = entradas.length > 1;

  return (
    <article className="tarjeta">
      <div className="tarjeta-img-wrap">
        <img
          src={imagen || PLACEHOLDER}
          alt={nombre}
          className="tarjeta-img"
          loading="lazy"
        />
        <div className="badges">
          {temporada  && <span className="badge badge-temp">⭐ Temporada</span>}
          {vegetariana && <span className="badge badge-veg">🌿 Veg</span>}
        </div>
      </div>

      <div className="tarjeta-info">
        <h3 className="tarjeta-nombre">{nombre}</h3>
        {descripcion && <p className="tarjeta-desc">{descripcion}</p>}

        <div className="tarjeta-precios">
          {tieneTamanios ? (
            entradas.map(([tam, precio]) => (
              <div key={tam} className="precio-fila">
                <span className="precio-tam">{tam}</span>
                <span className="precio-monto">${precio}</span>
              </div>
            ))
          ) : (
            <span className="precio-unico">${entradas[0][1]}</span>
          )}

          {tartine != null && (
            <div className="tartine-precio">
              <span className="tartine-label">🍞 Tartine</span>
              <span className="tartine-monto">${tartine}</span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
