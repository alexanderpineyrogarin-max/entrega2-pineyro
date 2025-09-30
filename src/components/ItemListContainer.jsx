// src/components/ItemListContainer.jsx

import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getProducts, getProductsByCategory } from '../Api';
import Item from './Item';

const ItemList = ({ products }) => (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        {products.map(prod => <Item key={prod.id} {...prod} />)}
    </div>
);

const ItemListContainer = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { categoryId } = useParams();

  useEffect(() => {
    setLoading(true);
    const asyncFunc = categoryId ? getProductsByCategory : getProducts;

    asyncFunc(categoryId)
      .then(response => {
        setProducts(response);
      })
      .catch(error => {
        console.error(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [categoryId]);

  if(loading) {
    return <h2>Cargando productos...</h2>;
  }

  return (
    <div>
      <h2 style={{ textAlign: 'center', margin: '2rem 0' }}>{categoryId ? `Categoría: ${categoryId}` : 'Todos nuestros productos'}</h2>
      <ItemList products={products} />
    </div>
  );
};

export default ItemListContainer;