import { Suspense } from "react";
import SiteHeader from "@/components/SiteHeader";
import ProductListing from "@/features/catalog/ProductListing";

export const metadata = {
  title: "Shop the Collection — Glamour Store",
  description: "Explore the latest styles, search the collection, and filter by category, price, and availability.",
};

const PRODUCTS_URL = "https://dummyjson.com/products?limit=0&select=id,title,description,category,price,discountPercentage,rating,stock,brand,thumbnail,images";

async function getFashionProducts() {
  try {
    const response = await fetch(PRODUCTS_URL, { cache: "no-store" });
    if (!response.ok) return [];
    const data = await response.json();
    const products = Array.isArray(data.products) ? data.products : [];
    return products.filter((product) => {
      const category = product.category || "";
      return category.startsWith("womens-") || category.startsWith("mens-") || category === "tops" || category === "sunglasses";
    });
  } catch {
    return [];
  }
}

async function ShopResults({ searchParams }) {
  const params = await searchParams;
  const products = await getFashionProducts();
  const category = params?.category || "all";

  return <ProductListing key={`${category}-${params?.q || ""}-${params?.price || "all"}-${params?.stock || "0"}-${params?.sort || "featured"}`} products={products} initialCategory={category} initialQuery={params?.q || ""} initialMaxPrice={params?.price || "all"} initialInStockOnly={params?.stock === "1"} initialSort={params?.sort || "featured"} />;
}

function ShopResultsFallback() {
  return (
    <div className="shop-layout shop-layout--loading" aria-busy="true" aria-label="Loading the collection">
      <aside className="shop-filters-loading"><span /><span /><span /><span /><span /></aside>
      <div className="shop-results-loading">
        <div className="shop-toolbar"><span>Loading the collection…</span></div>
        <div className="listing-grid">
          {[1, 2, 3, 4, 5, 6].map((item) => <div className="listing-skeleton" key={item}><span /><i /><i /></div>)}
        </div>
      </div>
    </div>
  );
}

export default function ShopPage({ searchParams }) {
  return (
    <main className="shop-page">
      <SiteHeader />
      <section className="shop-intro section-wrap">
        <p className="eyebrow">THE COLLECTION <span>—</span> 01 / 26</p>
        <h1>Find your <em>everyday.</em></h1>
        <p>Pieces for your own kind of beautiful. Explore the collection and make it yours.</p>
      </section>
      <Suspense fallback={<ShopResultsFallback />}>
        <ShopResults searchParams={searchParams} />
      </Suspense>
      <footer className="site-footer">
        <p>Fashion, style, you.</p>
        <span>© 2026 GLAMOUR STORE</span>
      </footer>
    </main>
  );
}
