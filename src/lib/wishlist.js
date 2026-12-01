const WISHLIST_KEY = "glamour-store-wishlist";

export function getWishlistItems() {
  if (typeof window === "undefined") return [];
  try {
    const parsed = JSON.parse(window.localStorage.getItem(WISHLIST_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveWishlist(items) {
  if (typeof window === "undefined") return [];
  window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("glamour:wishlist-change"));
  return items;
}

export function isInWishlist(id) {
  return getWishlistItems().some((item) => String(item.id) === String(id));
}

export function toggleWishlist(product) {
  const items = getWishlistItems();
  const exists = items.some((item) => String(item.id) === String(product.id));
  if (exists) {
    saveWishlist(items.filter((item) => String(item.id) !== String(product.id)));
    return false;
  }
  const image = product.images?.[1] || product.images?.[0] || product.thumbnail || product.image || "";
  const favorite = {
    id: product.id,
    title: product.title,
    price: Number(product.price) || 0,
    category: product.category || "",
    rating: Number(product.rating) || 0,
    stock: Number(product.stock) || 0,
    image,
  };
  saveWishlist([...items, favorite]);
  return true;
}

export function removeFromWishlist(id) {
  return saveWishlist(getWishlistItems().filter((item) => String(item.id) !== String(id)));
}
