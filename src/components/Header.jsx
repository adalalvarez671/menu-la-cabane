import { restaurante } from "../data/menu";

export default function Header() {
  return (
    <header className="header">
      <div className="header-logo">🌴</div>
      <h1 className="header-nombre">{restaurante.nombre}</h1>
      <p className="header-slogan">{restaurante.slogan}</p>
      <p className="header-ubicacion">📍 {restaurante.ubicacion}</p>
      <div className="header-horarios">
        <span className="header-horario-item">🕐 {restaurante.horario}</span>
      </div>
    </header>
  );
}
