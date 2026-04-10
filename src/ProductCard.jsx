import React, { useEffect, useState } from 'react';
import "./ProductCard.css"

function ProductCard({ title, price, images, description }) {

  const [quantity, setQuantity] = useState(1);
  const [discount, setDiscount] = useState(0);

  const totalPrice = price * quantity;

  useEffect(() => {
    if (totalPrice > 500) {
      setDiscount((totalPrice * 5) / 100);
    } else {
      setDiscount(0);
    }
  }, [totalPrice]);

  return (
    <div className="product-card">
      {discount > 0 && (
        <span className="discount-badge">5% OFF</span>
      )}

      <img src={images} alt={title} className="product-image" />
      
      <h2 className="product-title">{title}</h2>
      <p className="product-description">{description}</p>
      <p className="product-price">₹{price}</p>

      <div>
        <button onClick={() => quantity > 1 && setQuantity(quantity - 1)}>
          -
        </button>

        <span>{quantity}</span>

        <button onClick={() => setQuantity(quantity + 1)}>
          +
        </button>
      </div>

      <div>
        <p>
          Total Price:{" "}
          {discount > 0 && <del>₹{totalPrice}</del>} ₹
          {totalPrice - discount}
        </p>
      </div>
    </div>
  );
}

export default ProductCard;
