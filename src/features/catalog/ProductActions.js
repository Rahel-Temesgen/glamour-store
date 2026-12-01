"use client";

import { useState } from "react";
import { addToCart } from "@/lib/cart";
import WishlistButton from "@/features/wishlist/WishlistButton";

const CLOTHING_CATEGORIES = ["womens-dresses", "mens-shirts", "tops"];
const SHOE_CATEGORIES = ["womens-shoes", "mens-shoes"];
const CLOTHING_SIZES = ["XS", "S", "M", "L", "XL"];
const SHOE_SIZES = ["6", "7", "8", "9", "10", "11"];
const COLOR_OPTIONS = ["Onyx", "Ivory", "Rose", "Olive"];

export default function ProductActions({ product }) {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [message, setMessage] = useState("");
  const stock = Math.max(0, Number(product.stock) || 0);
  const soldOut = stock === 0;
  const hasSize = CLOTHING_CATEGORIES.includes(product.category) || SHOE_CATEGORIES.includes(product.category);
  const sizes = SHOE_CATEGORIES.includes(product.category) ? SHOE_SIZES : CLOTHING_SIZES;

  function handleAddToBag() {
    if (soldOut) {
      setMessage("This piece is currently sold out.");
      return;
    }
    if (!selectedColor || (hasSize && !selectedSize)) {
      setMessage(hasSize ? "Choose a size and color before adding this piece." : "Choose a color before adding this piece.");
      return;
    }

    addToCart(product, quantity, { size: selectedSize, color: selectedColor });
    setMessage(`${quantity} ${quantity === 1 ? "piece" : "pieces"} added to your bag.`);
  }

  return (
    <div className="product-actions">
      <WishlistButton product={product} />
      {hasSize && (
        <label className="product-variant-select">
          <span>Size <em aria-hidden="true">*</em></span>
          <select value={selectedSize} onChange={(event) => { setSelectedSize(event.target.value); setMessage(""); }}>
            <option value="" disabled>Choose your size</option>
            {sizes.map((size) => <option key={size} value={size}>{size}</option>)}
          </select>
        </label>
      )}
      <label className="product-variant-select">
        <span>Color <em aria-hidden="true">*</em></span>
        <select value={selectedColor} onChange={(event) => { setSelectedColor(event.target.value); setMessage(""); }}>
          <option value="" disabled>Choose a color</option>
          {COLOR_OPTIONS.map((color) => <option key={color} value={color}>{color}</option>)}
        </select>
      </label>
      <div className="product-actions__availability">
        <span className={soldOut ? "stock-dot stock-dot--out" : "stock-dot"} />
        {soldOut ? "Currently unavailable" : product.availabilityStatus || `${stock} available`}
      </div>
      <div className="product-actions__controls">
        <div className="quantity-control" aria-label="Quantity">
          <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((value) => Math.max(1, value - 1))} disabled={quantity <= 1}>−</button>
          <output aria-live="polite">{quantity}</output>
          <button type="button" aria-label="Increase quantity" onClick={() => setQuantity((value) => Math.min(stock, value + 1))} disabled={soldOut || quantity >= stock}>+</button>
        </div>
        <button className="button button--dark product-actions__add" type="button" onClick={handleAddToBag} disabled={soldOut}>
          {soldOut ? "Sold out" : "Add to bag"}<span aria-hidden="true">↗</span>
        </button>
      </div>
      <p className="product-actions__message" role="status" aria-live="polite">{message}</p>
      <div className="product-service">
        <p><span>01</span> Complimentary delivery on orders over $150</p>
        <p><span>02</span> {product.returnPolicy || "Easy returns within 30 days"}</p>
        {product.shippingInformation && <p><span>03</span> {product.shippingInformation}</p>}
      </div>
    </div>
  );
}
