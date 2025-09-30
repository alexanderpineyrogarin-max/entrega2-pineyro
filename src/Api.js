// src/api.js

const products = [
  { id: '1', name: 'Laptop Pro', category: 'tecnologia', price: 1200, stock: 10 },
  { id: '2', name: 'Mouse Gamer', category: 'tecnologia', price: 75, stock: 25 },
  { id: '3', name: 'Silla de Oficina', category: 'hogar', price: 250, stock: 15 },
  { id: '4', name: 'Teclado Mecánico', category: 'tecnologia', price: 180, stock: 20 },
  { id: '5', name: 'Lámpara de Escritorio', category: 'hogar', price: 60, stock: 30 },
];

export const getProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products);
    }, 500); // Simula una demora de 500ms
  });
};

export const getProductById = (productId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products.find(prod => prod.id === productId));
    }, 500);
  });
};

export const getProductsByCategory = (categoryId) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(products.filter(prod => prod.category === categoryId));
        }, 500);
    });
};