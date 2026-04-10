import React from 'react';
import ProductCard from './ProductCard';
import './App.css';

function App() {
  return (
    <div>
      <h1 className="heading">Products</h1>

      <div className="product-container">

        <ProductCard 
          title="Smart Phone"
          price={9999}
          images="https://placehold.co/150x150?text=Phone"
          description="Best smartphone with great features"
        />

        <ProductCard 
          title="Laptop"
          price={49999}
          images="https://placehold.co/150x150?text=Laptop"
          description="Powerful laptop for work and gaming"
        />

      </div>
    </div>
  );
}

export default App;
