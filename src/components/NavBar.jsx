// src/components/NavBar.jsx

import { Link } from 'react-router-dom';
import CartWidget from './CartWidget';

// Recibimos "totalQuantity" como prop
const NavBar = ({ totalQuantity }) => {
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        <Link to="/"><h3>Mi E-commerce</h3></Link>
        <ul style={{ display: 'flex', listStyle: 'none', gap: '1rem' }}>
          <li><Link to="/category/tecnologia">Tecnología</Link></li>
          <li><Link to="/category/hogar">Hogar</Link></li>
        </ul>
      </div>
      
      {/* Pasamos la prop hacia el CartWidget */}
      <CartWidget totalQuantity={totalQuantity} />
    </nav>
  );
};

export default NavBar;