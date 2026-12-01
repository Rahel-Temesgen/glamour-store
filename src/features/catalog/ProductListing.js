"use client";

import { useEffect, useMemo, useState } from "react";
import WishlistButton from "@/features/wishlist/WishlistButton";

const CATEGORIES = [
  { slug: "all", label: "All pieces" },
  { slug: "womens-dresses", label: "Women's clothing" },
  { slug: "mens-shirts", label: "Men's shirts" },
  { slug: "tops", label: "Tops" },
  { slug: "womens-shoes", label: "Women's shoes" },
  { slug: "mens-shoes", label: "Men's shoes" },
  { slug: "womens-bags", label: "Bags" },
  { slug: "womens-jewellery", label: "Jewellery" },
  { slug: "womens-watches", label: "Women's watches" },
  { slug: "mens-watches", label: "Men's watches" },
  { slug: "sunglasses", label: "Sunglasses" },
];

const PRICE_LIMITS = [
  { value: "all", label: "Any price" },
  { value: "50", label: "Under $50" },
  { value: "100", label: "Under $100" },
  { value: "150", label: "Under $150" },
  { value: "250", label: "Under $250" },
];

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: low to high" },
  { value: "price-high", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
  { value: "name", label: "Name: A to Z" },
];

const CATEGORY_NAMES = Object.fromEntries(CATEGORIES.map(({ slug, label }) => [slug, label]));

function formatPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

function StarIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="currentColor">
      <path d="m8 1.5 1.85 3.75L14 5.85l-3 2.92.71 4.13L8 10.95l-3.71 1.95L5 8.77 2 5.85l4.15-.6L8 1.5Z" />
    </svg>
  );
}

function ProductCard({ product }) {
  const image = product.images?.[1] || product.images?.[0] || product.thumbnail;
  const categoryName = CATEGORY_NAMES[product.category] || product.category;

  return (
    <article className="listing-card">
      <a className="listing-card__image-wrap" href={`/products/${product.id}`} aria-label={`View ${product.title}`}>
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="listing-card__image" src={image} alt={product.title} loading="lazy" />
        ) : (
          <span className="listing-card__image listing-card__image--empty" aria-hidden="true" />
        )}
        <span className="listing-card__quick">New season <span aria-hidden="true">✳</span></span>
      </a>
      <WishlistButton product={product} compact />
      <div className="listing-card__info">
        <div className="listing-card__copy">
          <p>{categoryName}</p>
          <h2><a href={`/products/${product.id}`}>{product.title}</a></h2>
          <div className="listing-card__rating"><StarIcon /> <span>{Number(product.rating || 0).toFixed(1)}</span><span className="listing-card__stock">{product.stock > 0 ? "In stock" : "Sold out"}</span></div>
        </div>
        <span className="listing-card__price">{formatPrice(product.price)}</span>
      </div>
    </article>
  );
}

export default function ProductListing({ products, initialCategory = "all", initialQuery = "", initialMaxPrice = "all", initialInStockOnly = false, initialSort = "featured" }) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(() => CATEGORIES.some((item) => item.slug === initialCategory) ? initialCategory : "all");
  const [maxPrice, setMaxPrice] = useState(() => PRICE_LIMITS.some((item) => item.value === initialMaxPrice) ? initialMaxPrice : "all");
  const [inStockOnly, setInStockOnly] = useState(initialInStockOnly);
  const [sort, setSort] = useState(() => SORT_OPTIONS.some((item) => item.value === initialSort) ? initialSort : "featured");

  useEffect(() => {
    const url = new URL(window.location.href);
    const filters = { q: query.trim(), category, maxPrice, stock: inStockOnly ? "1" : "", sort };
    Object.entries(filters).forEach(([key, value]) => {
      if (!value || value === "all" || value === "featured") url.searchParams.delete(key === "maxPrice" ? "price" : key);
      else url.searchParams.set(key === "maxPrice" ? "price" : key, value);
    });
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
    window.dispatchEvent(new Event("glamour:location-change"));
  }, [query, category, maxPrice, inStockOnly, sort]);

  const filteredProducts = useMemo(() => {
    const searchTerm = query.trim().toLocaleLowerCase();
    const matching = products.filter((product) => {
      const matchesSearch = !searchTerm || `${product.title} ${product.description} ${product.category} ${product.brand || ""}`.toLocaleLowerCase().includes(searchTerm);
      const matchesCategory = category === "all" || product.category === category;
      const matchesPrice = maxPrice === "all" || Number(product.price) <= Number(maxPrice);
      const matchesStock = !inStockOnly || Number(product.stock) > 0;
      return matchesSearch && matchesCategory && matchesPrice && matchesStock;
    });

    if (sort === "price-low") matching.sort((a, b) => a.price - b.price);
    if (sort === "price-high") matching.sort((a, b) => b.price - a.price);
    if (sort === "rating") matching.sort((a, b) => b.rating - a.rating);
    if (sort === "name") matching.sort((a, b) => a.title.localeCompare(b.title));
    return matching;
  }, [products, query, category, maxPrice, inStockOnly, sort]);

  const clearFilters = () => {
    setQuery("");
    setCategory("all");
    setMaxPrice("all");
    setInStockOnly(false);
    setSort("featured");
  };

  return (
    <div className="shop-layout" id="products">
      <aside className="shop-filters" aria-label="Product filters">
        <div className="filter-heading">
          <h2>Refine</h2>
          <button type="button" onClick={clearFilters}>Clear all</button>
        </div>

        <fieldset className="filter-group">
          <legend>Category</legend>
          <div className="category-options">
            {CATEGORIES.map((item) => (
              <label className={`category-option${category === item.slug ? " is-selected" : ""}`} key={item.slug}>
                <input type="radio" name="category" value={item.slug} checked={category === item.slug} onChange={() => setCategory(item.slug)} />
                <span>{item.label}</span>
                <span className="category-option__count">{item.slug === "all" ? products.length : products.filter((product) => product.category === item.slug).length}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="filter-group">
          <label htmlFor="max-price">Price</label>
          <select id="max-price" value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)}>
            {PRICE_LIMITS.map((limit) => <option value={limit.value} key={limit.value}>{limit.label}</option>)}
          </select>
        </div>

        <fieldset className="filter-group filter-group--stock">
          <legend>Availability</legend>
          <label className="stock-option"><input type="checkbox" checked={inStockOnly} onChange={(event) => setInStockOnly(event.target.checked)} /> <span>In stock only</span></label>
        </fieldset>
      </aside>

      <section className="shop-results" aria-label="Fashion products">
        <div className="shop-toolbar">
          <label className="shop-search">
            <span className="visually-hidden">Search products</span>
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><circle cx="8.8" cy="8.8" r="5.8" stroke="currentColor" strokeWidth="1.35" /><path d="m13.2 13.2 4 4" stroke="currentColor" strokeWidth="1.35" /></svg>
            <input type="search" placeholder="Search the collection" value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
          <label className="sort-control"><span>Sort by</span><select aria-label="Sort products" value={sort} onChange={(event) => setSort(event.target.value)}>{SORT_OPTIONS.map((option) => <option value={option.value} key={option.value}>{option.label}</option>)}</select></label>
        </div>

        <p className="results-count" aria-live="polite">Showing <strong>{filteredProducts.length}</strong> {filteredProducts.length === 1 ? "piece" : "pieces"}</p>
        {filteredProducts.length ? (
          <div className="listing-grid">{filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div>
        ) : (
          <div className="listing-empty"><span>NOTHING HERE, FOR NOW</span><h2>No pieces found.</h2><p>Try another search or clear a filter to see more of the collection.</p><button className="button button--dark" type="button" onClick={clearFilters}>Clear filters</button></div>
        )}
      </section>
    </div>
  );
}
