import { categorias } from "../data/menu";

export default function Categorias({ activa, onChange }) {
  return (
    <nav className="categorias">
      {categorias.map((cat) => (
        <button
          key={cat.id}
          className={`cat-btn ${activa === cat.id ? "activa" : ""}`}
          onClick={() => onChange(cat.id)}
        >
          <span className="cat-emoji">{cat.emoji}</span>
          <span className="cat-label">{cat.label}</span>
        </button>
      ))}
    </nav>
  );
}
