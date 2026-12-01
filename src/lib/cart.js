const CART_KEY = "glamour-store-cart";

export function getCartItems() {
  if (typeof window === "undefined") return [];
  try {
    const parsed = JSON.parse(window.localStorage.getItem(CART_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart(items) {
  if (typeof window === "undefined") return [];
  const nextItems = items.filter((item) => Number(item.quantity) > 0);
  window.localStorage.setItem(CART_KEY, JSON.stringify(nextItems));
  window.dispatchEvent(new Event("glamour:cart-change"));
  return nextItems;
}

export function addToCart(product, quantity = 1, options = {}) {
  const items = getCartItems();
  const id = String(product.id);
  const size = options.size || "";
  const color = options.color || "";
  const cartId = `${id}:${size}:${color}`;
  const existing = items.find((item) => String(item.id) === id && (item.size || "") === size && (item.color || "") === color);
  const stock = Math.max(0, Number(product.stock) || 0);
  const requested = Math.max(1, Number(quantity) || 1);
  const image = product.images?.[1] || product.images?.[0] || product.thumbnail || "";
  const nextItems = existing
    ? items.map((item) => (String(item.id) === id && (item.size || "") === size && (item.color || "") === color)
      ? { ...item, cartId, image, quantity: Math.min(stock, Number(item.quantity) + requested) }
      : item)
    : [...items, { cartId, id: product.id, title: product.title, price: Number(product.price) || 0, image, category: product.category || "", size, color, quantity: Math.min(stock, requested), stock }];
  return saveCart(nextItems);
}

export function updateCartQuantity(id, quantity) {
  const items = getCartItems();
  const nextItems = items.map((item) => {
    if (String(item.cartId || item.id) !== String(id)) return item;
    const stock = Math.max(1, Number(item.stock) || Number(item.quantity) || 1);
    return { ...item, quantity: Math.min(stock, Math.max(1, Number(quantity) || 1)) };
  });
  return saveCart(nextItems);
}

export function removeCartItem(id) {
  return saveCart(getCartItems().filter((item) => String(item.cartId || item.id) !== String(id)));
}
