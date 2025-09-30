import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function ItemDetail({ id, title, price, category, description }) {
  const [qty, setQty] = useState(1);

  const increment = () => setQty((q) => q + 1);
  const decrement = () => setQty((q) => Math.max(1, q - 1));

  return (
    <article style={{ padding: 12, borderRadius: 8 }}>
      <h2>{title}</h2>
      <p style={{ fontStyle: "italic" }}>{description}</p>
      <p>Categoria: <strong>{category}</strong></p>
      <p>Precio: <strong>${price}</strong></p>

      <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 10 }}>
        <button onClick={decrement}>-</button>
        <input value={qty} onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))} style={{ width: 56, textAlign: "center" }} />
        <button onClick={increment}>+</button>

        <button onClick={() => alert(`Agregaste ${qty} unidad(es) de '${title}' al carrito (simulado).`)} style={{ marginLeft: 8 }}>
          Agregar al carrito
        </button>
      </div>

      <p style={{ marginTop: 12 }}><Link to="/">← Volver al catálogo</Link></p>
    </article>
  );
}
