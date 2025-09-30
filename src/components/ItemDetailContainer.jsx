// src/components/ItemDetailContainer.jsx

import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getProductById } from '../Api';

const ItemDetailContainer = ({ addItem }) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { itemId } = useParams();

  useEffect(() => {
    setLoading(true);
    getProductById(itemId)
      .then(response => {
        setProduct(response);
      })
      .catch(error => {
        console.error(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [itemId]);

  const handleOnAdd = (quantity) => {
    // --- CONSOLE LOG PARA DEPURACIÓN ---
    console.log('PASO 1: Clic en "Agregar al carrito". Cantidad:', quantity);
    
    const item = {
        id: product.id,
        name: product.name,
        price: product.price
    };
    addItem({ ...item, quantity });
  }

  if(loading) {
    return <h2>Cargando detalle...</h2>;
  }

  if(!product) {
    return <h2>Producto no encontrado.</h2>
  }

  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem auto', maxWidth: '600px', textAlign: 'center' }}>
        <h1>{product.name}</h1>
        <p><strong>Categoría:</strong> {product.category}</p>
        <p><strong>Precio:</strong> ${product.price}</p>
        <p><strong>Stock disponible:</strong> {product.stock}</p>
        <button onClick={() => handleOnAdd(1)}>
            Agregar al carrito (1)
        </button>
    </div>
  );
};

export default ItemDetailContainer;