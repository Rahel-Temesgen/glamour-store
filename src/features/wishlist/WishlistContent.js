"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getWishlistItems, removeFromWishlist } from "@/lib/wishlist";

function formatPrice(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(value);
}

function categoryLabel(category = "") {
  return category.replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export default function WishlistContent() {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const syncWishlist = () => setItems(getWishlistItems());
    syncWishlist();
    setReady(true);
    window.addEventListener("glamour:wishlist-change", syncWishlist);
    window.addEventListener("storage", syncWishlist);
    return () => {
      window.removeEventListener("glamour:wishlist-change", syncWishlist);
      window.removeEventListener("storage", syncWishlist);
    };
  }, []);

  return (
    <section className="wishlist-content" aria-labelledby="wishlist-title">
      <header className="wishlist-heading">
        <div><p className="eyebrow">GLAMOUR STORE / SAVED PIECES</p><h1 id="wishlist-title">Things to <em>come back to.</em></h1></div>
        {ready && <span>{items.length} {items.length === 1 ? "piece" : "pieces"}</span>}
      </header>
      {!ready ? (
        <p className="wishlist-loading" aria-busy="true">Loading saved pieces…</p>
      ) : items.length === 0 ? (
        <div className="wishlist-empty">
          <span aria-hidden="true">♡</span>
          <h2>Your saved list is waiting.</h2>
          <p>Keep the pieces you love close by adding them to your wishlist.</p>
          <Link className="button button--dark" href="/shop">Explore the collection <span aria-hidden="true">↗</span></Link>
        </div>
      ) : (
        <div className="wishlist-grid">
          {items.map((item) => (
            <article className="wishlist-card" key={item.id}>
              <Link className="wishlist-card__image" href={`/products/${item.id}`} aria-label={`View ${item.title}`}>
                {item.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.image} alt={item.title} />
                ) : <span aria-hidden="true" />}
              </Link>
              <div className="wishlist-card__info">
                <div><p className="eyebrow">{categoryLabel(item.category) || "THE EDIT"}</p><h2><Link href={`/products/${item.id}`}>{item.title}</Link></h2></div>
                <span>{formatPrice(item.price)}</span>
              </div>
              <div className="wishlist-card__actions">
                <Link className="text-link" href={`/products/${item.id}`}>View piece <span aria-hidden="true">↗</span></Link>
                <button type="button" onClick={() => removeFromWishlist(item.id)}>Remove</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
