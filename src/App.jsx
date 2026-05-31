import { useState } from "react";
import Header from "./components/Header";
import Categorias from "./components/Categorias";
import TarjetaPlatillo from "./components/TarjetaPlatillo";
import { platillos, categorias, restaurante } from "./data/menu";
import "./App.css";

export default function App() {
  const [categoriaActiva, setCategoriaActiva] = useState(categorias[0].id);

  const platillosFiltrados = platillos.filter(
    (p) => p.categoria === categoriaActiva
  );

  // Agrupa por subcategoria manteniendo orden
  const grupos = [];
  let subcatActual = null;
  for (const p of platillosFiltrados) {
    const sub = p.subcategoria || null;
    if (sub !== subcatActual) {
      subcatActual = sub;
      grupos.push({ tipo: "subcat", label: sub });
    }
    grupos.push({ tipo: "platillo", data: p });
  }

  return (
    <div className="app">
      <Header />
      <div className="sticky-nav">
        <Categorias activa={categoriaActiva} onChange={setCategoriaActiva} />
      </div>

      {categoriaActiva === "pizzas" && (
        <p className="nota-tartine">
          🍞 <strong>Tartine:</strong> rebanada grande de pan casero de masa madre servida con papas fritas y ensalada.
        </p>
      )}

      <main className="grid">
        {grupos.map((item, i) => {
          if (item.tipo === "subcat" && item.label) {
            return <div key={`sub-${i}`} className="subcat-header">{item.label}</div>;
          }
          if (item.tipo === "platillo") {
            return <TarjetaPlatillo key={item.data.id} platillo={item.data} />;
          }
          return null;
        })}
      </main>

      <footer className="footer">
        <p className="footer-logo">🌴 La Cabane</p>
        <p>{restaurante.nota}</p>
      </footer>
    </div>
  );
}
