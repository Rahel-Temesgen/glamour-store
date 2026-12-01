"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { getCartItems } from "@/lib/cart";
import { getWishlistItems } from "@/lib/wishlist";

function SearchIcon() {
  return <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><circle cx="8.8" cy="8.8" r="5.8" stroke="currentColor" strokeWidth="1.35" /><path d="m13.2 13.2 4 4" stroke="currentColor" strokeWidth="1.35" /></svg>;
}

function ArrowIcon() {
  return <svg aria-hidden="true" viewBox="0 0 18 18" fill="none"><path d="M4.25 13.75 13.5 4.5M5.25 4.5h8.25v8.25" stroke="currentColor" strokeWidth="1.4" /></svg>;
}

function HeartIcon() {
  return <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="M10 17s-7-4.35-7-9.1A3.9 3.9 0 0 1 10 5.8a3.9 3.9 0 0 1 7 2.1C17 12.65 10 17 10 17Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" /></svg>;
}

export default function SiteHeader({ overlay = false }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [activePath, setActivePath] = useState("");
  const [activeCategory, setActiveCategory] = useState("");
  const shopAllActive = (activePath === "/shop" && !activeCategory) || activePath.startsWith("/products/");

  useEffect(() => {
    const syncActiveLocation = () => {
      setActivePath(window.location.pathname);
      setActiveCategory(new URLSearchParams(window.location.search).get("category") || "");
    };
    syncActiveLocation();
    window.addEventListener("popstate", syncActiveLocation);
    window.addEventListener("glamour:location-change", syncActiveLocation);
    return () => {
      window.removeEventListener("popstate", syncActiveLocation);
      window.removeEventListener("glamour:location-change", syncActiveLocation);
    };
  }, []);

  useEffect(() => {
    const syncCart = () => setCartCount(getCartItems().reduce((total, item) => total + Number(item.quantity || 0), 0));
    syncCart();
    window.addEventListener("glamour:cart-change", syncCart);
    window.addEventListener("storage", syncCart);
    return () => {
      window.removeEventListener("glamour:cart-change", syncCart);
      window.removeEventListener("storage", syncCart);
    };
  }, []);

  useEffect(() => {
    const syncWishlist = () => setWishlistCount(getWishlistItems().length);
    syncWishlist();
    window.addEventListener("glamour:wishlist-change", syncWishlist);
    window.addEventListener("storage", syncWishlist);
    return () => {
      window.removeEventListener("glamour:wishlist-change", syncWishlist);
      window.removeEventListener("storage", syncWishlist);
    };
  }, []);

  useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > (overlay ? 34 : 12));
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, [overlay]);

  return (
    <>
      <div className={`announcement${overlay ? " announcement--overlay" : ""}`}>
        <span>Complimentary delivery on orders over $150</span>
        <a href="/shop">Discover the collection <ArrowIcon /></a>
      </div>
      <div className={`site-header-bar${overlay ? " site-header-bar--overlay" : ""}${isScrolled ? " is-scrolled" : ""}`}>
        <header className="site-header">
          <a className="brand-logo" href="/" aria-label="Glamour Store home">
            <Image src="/glamour-store-logo.webp" alt="Glamour Store — Fashion, Style, You" width={768} height={512} priority />
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="/shop" aria-current={shopAllActive ? "page" : undefined}>Shop all</a>
            <a href="/shop?category=womens-dresses" aria-current={activePath === "/shop" && activeCategory === "womens-dresses" ? "page" : undefined}>For her</a>
            <a href="/shop?category=mens-shirts" aria-current={activePath === "/shop" && activeCategory === "mens-shirts" ? "page" : undefined}>For him</a>
            <a href="/story" aria-current={activePath === "/story" ? "page" : undefined}>Our story</a>
          </nav>
          <a className="header-cta" href="/shop#products"><SearchIcon /><span>Search styles</span></a>
          <a className="header-saved" href="/wishlist" aria-current={activePath === "/wishlist" ? "page" : undefined} aria-label={`Wishlist, ${wishlistCount} saved pieces`}><HeartIcon /><span>Saved</span><span className="header-saved__count">{wishlistCount}</span></a>
          <a className="header-bag" href="/cart" aria-current={activePath === "/cart" ? "page" : undefined} aria-label={`Shopping bag, ${cartCount} items`}><span>Bag</span><span className="header-bag__count">{cartCount}</span></a>
          <details className="mobile-menu">
            <summary aria-label="Toggle navigation menu"><span /><span /><span /></summary>
            <nav aria-label="Mobile navigation">
              <a href="/shop" aria-current={shopAllActive ? "page" : undefined}>Shop all</a>
              <a href="/shop?category=womens-dresses" aria-current={activePath === "/shop" && activeCategory === "womens-dresses" ? "page" : undefined}>For her</a>
              <a href="/shop?category=mens-shirts" aria-current={activePath === "/shop" && activeCategory === "mens-shirts" ? "page" : undefined}>For him</a>
              <a href="/story" aria-current={activePath === "/story" ? "page" : undefined}>Our story</a>
              <a href="/wishlist" aria-current={activePath === "/wishlist" ? "page" : undefined}>Saved pieces ({wishlistCount})</a>
              <a href="/cart" aria-current={activePath === "/cart" ? "page" : undefined}>Shopping bag ({cartCount})</a>
            </nav>
          </details>
        </header>
      </div>
    </>
  );
}
