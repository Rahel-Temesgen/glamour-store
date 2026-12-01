"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { getCartItems, removeCartItem, updateCartQuantity } from "@/lib/cart";

function formatPrice(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(value);
}

export default function ShoppingCart() {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);
  const [checkoutMessage, setCheckoutMessage] = useState("");

  useEffect(() => {
    setItems(getCartItems());
    setReady(true);
  }, []);

  const subtotal = useMemo(() => items.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0), 0), [items]);
  const shipping = subtotal === 0 || subtotal >= 150 ? 0 : 12;
  const itemCount = items.reduce((sum, item) => sum + Number(item.quantity || 0), 0);

  function syncCart() {
    setItems(getCartItems());
    setCheckoutMessage("");
  }

  if (!ready) return <div className="cart-loading" aria-busy="true">Loading your bag…</div>;

  return (
    <section className="cart-content" aria-labelledby="cart-title">
      <div className="cart-heading">
        <div><p className="eyebrow">GLAMOUR STORE / YOUR BAG</p><h1 id="cart-title">A few good <em>things.</em></h1></div>
        <span className="cart-heading__count">{itemCount} {itemCount === 1 ? "piece" : "pieces"}</span>
      </div>
      {items.length === 0 ? (
        <div className="cart-empty">
          <span className="cart-empty__mark" aria-hidden="true">✳</span>
          <h2>Your bag is taking a breather.</h2>
          <p>When something feels like you, it can live here until you’re ready.</p>
          <Link className="button button--dark" href="/shop">Explore the collection <span aria-hidden="true">↗</span></Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-lines" aria-label="Items in your bag">
            {items.map((item) => (
              <article className="cart-line" key={item.cartId || item.id}>
                <Link className="cart-line__image" href={`/products/${item.id}`} aria-label={`View ${item.title}`}>
                  {item.image ? <img src={item.image} alt={item.title} /> : <span aria-hidden="true" />}
                </Link>
                <div className="cart-line__details">
                  <p className="eyebrow">{(item.category || "THE EDIT").replaceAll("-", " ")}</p>
                  <h2><Link href={`/products/${item.id}`}>{item.title}</Link></h2>
                  <span className="cart-line__price">{formatPrice(item.price)}</span>
                  {(item.size || item.color) && <p className="cart-line__variants">{item.size && `Size: ${item.size}`}{item.size && item.color ? " · " : ""}{item.color && `Color: ${item.color}`}</p>}
                  <div className="cart-line__controls">
                    <div className="quantity-control" aria-label={`Quantity for ${item.title}`}>
                      <button type="button" aria-label="Decrease quantity" onClick={() => { updateCartQuantity(item.cartId || item.id, Number(item.quantity) - 1); syncCart(); }} disabled={Number(item.quantity) <= 1}>−</button>
                      <output aria-live="polite">{item.quantity}</output>
                      <button type="button" aria-label="Increase quantity" onClick={() => { updateCartQuantity(item.cartId || item.id, Number(item.quantity) + 1); syncCart(); }} disabled={Number(item.quantity) >= Number(item.stock || item.quantity)}>+</button>
                    </div>
                    <button className="cart-line__remove" type="button" onClick={() => { removeCartItem(item.cartId || item.id); syncCart(); }}>Remove</button>
                  </div>
                </div>
                <strong className="cart-line__total">{formatPrice(Number(item.price || 0) * Number(item.quantity || 0))}</strong>
              </article>
            ))}
            <Link className="cart-continue" href="/shop">← Continue shopping</Link>
          </div>
          <aside className="cart-summary" aria-label="Order summary">
            <p className="eyebrow">YOUR SUMMARY</p>
            <h2>Order summary</h2>
            <div className="cart-summary__row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="cart-summary__row"><span>Delivery</span><span>{shipping === 0 ? "Complimentary" : formatPrice(shipping)}</span></div>
            {subtotal > 0 && subtotal < 150 && <p className="cart-summary__hint">You’re {formatPrice(150 - subtotal)} away from complimentary delivery.</p>}
            <div className="cart-summary__total"><span>Estimated total</span><strong>{formatPrice(subtotal + shipping)}</strong></div>
            <button className="button button--dark cart-summary__checkout" type="button" onClick={() => setCheckoutMessage("Checkout is not connected in this portfolio demo yet.")}>Continue to checkout <span aria-hidden="true">↗</span></button>
            <p className="cart-summary__note">Taxes and payment are not processed in this demo.</p>
            {checkoutMessage && <p className="cart-summary__message" role="status">{checkoutMessage}</p>}
          </aside>
        </div>
      )}
    </section>
  );
}
