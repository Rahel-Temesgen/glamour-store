"use client";

import { useEffect, useState } from "react";
import { isInWishlist, toggleWishlist } from "@/lib/wishlist";

function HeartIcon({ filled }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill={filled ? "currentColor" : "none"}>
      <path d="M10 17s-7-4.35-7-9.1A3.9 3.9 0 0 1 10 5.8a3.9 3.9 0 0 1 7 2.1C17 12.65 10 17 10 17Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
    </svg>
  );
}

export default function WishlistButton({ product, compact = false }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const syncWishlist = () => setSaved(isInWishlist(product.id));
    syncWishlist();
    window.addEventListener("glamour:wishlist-change", syncWishlist);
    window.addEventListener("storage", syncWishlist);
    return () => {
      window.removeEventListener("glamour:wishlist-change", syncWishlist);
      window.removeEventListener("storage", syncWishlist);
    };
  }, [product.id]);

  function handleToggle() {
    setSaved(toggleWishlist(product));
  }

  const label = saved ? "Remove from wishlist" : "Add to wishlist";
  return (
    <button
      className={`wishlist-button${compact ? " wishlist-button--compact" : ""}${saved ? " is-saved" : ""}`}
      type="button"
      aria-label={`${label}: ${product.title}`}
      aria-pressed={saved}
      onClick={handleToggle}
    >
      <HeartIcon filled={saved} />
      {!compact && <span>{saved ? "Saved to wishlist" : "Save to wishlist"}</span>}
    </button>
  );
}
