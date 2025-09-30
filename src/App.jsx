// src/App.jsx

import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom'; // No importes BrowserRouter aquí
import NavBar from './components/NavBar';
import ItemListContainer from './components/ItemListContainer';
import ItemDetailContainer from './components/ItemDetailContainer';

function App() {
  const [cart, setCart] = useState([]);

  const addItem = (itemToAdd) => {
    console.log('PASO 2: La función addItem en App.jsx fue llamada con:', itemToAdd);

    if(!cart.some(prod => prod.id === itemToAdd.id)) {
        setCart(prev => [...prev, itemToAdd]);
    } else {
        console.error('El producto ya fue agregado al carrito');
    }
  };

  useEffect(() => {
    console.log('PASO 3: El estado del carrito se actualizó:', cart);
  }, [cart]);

  const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    // ❌ Elimina el <BrowserRouter> de este archivo
    <div>
      <NavBar totalQuantity={totalQuantity} />
      
      <h1>Mi Tienda</h1>
      <Routes>
        <Route path="/" element={<ItemListContainer />} />
        <Route path="/category/:categoryId" element={<ItemListContainer />} />
        <Route 
          path="/item/:itemId" 
          element={<ItemDetailContainer addItem={addItem} />} 
        />
        <Route path="*" element={<h1>404 NOT FOUND</h1>} />
      </Routes>
    </div>
  );
}

export default App;