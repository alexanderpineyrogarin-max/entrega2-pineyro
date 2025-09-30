// src/components/Item.jsx
import { Link } from 'react-router-dom';

const Item = ({ id, name, price }) => {
  return (
    <article className="CardItem">
      <header>
        <h2>{name}</h2>
      </header>
      <section>
        <p>Precio: ${price}</p>
      </section>
      <footer>
        <Link to={`/item/${id}`}>Ver detalle</Link>
      </footer>
    </article>
  );
};

export default Item;