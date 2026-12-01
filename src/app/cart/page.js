import SiteHeader from "@/components/SiteHeader";
import ShoppingCart from "@/features/cart/ShoppingCart";

export const metadata = {
  title: "Your Bag — Glamour Store",
  description: "Review your selected pieces and estimated delivery before checkout.",
};

export default function CartPage() {
  return (
    <main className="cart-page">
      <SiteHeader />
      <ShoppingCart />
      <footer className="site-footer">
        <p>Fashion, style, you.</p>
        <span>© 2026 GLAMOUR STORE</span>
      </footer>
    </main>
  );
}
