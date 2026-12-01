"use client";

import { useState } from "react";

export default function ProductGallery({ product }) {
  const productImages = product.images || [];
  const images = [...new Set([
    productImages[1],
    productImages[0],
    product.thumbnail,
    ...productImages.slice(2),
  ].filter(Boolean))];
  const [activeImage, setActiveImage] = useState(images[0] || "");

  return (
    <div className="product-gallery">
      <div className="product-gallery__main">
        {activeImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={activeImage} alt={product.title} />
        ) : (
          <div className="product-gallery__placeholder" aria-label="Product image unavailable" />
        )}
        <span className="product-gallery__label">GLAMOUR STORE / THE EDIT</span>
      </div>
      {images.length > 1 && (
        <div className="product-gallery__thumbs" aria-label="More product images">
          {images.map((image, index) => (
            <button className={activeImage === image ? "is-active" : ""} type="button" key={image} onClick={() => setActiveImage(image)} aria-label={`Show image ${index + 1}`} aria-pressed={activeImage === image}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
