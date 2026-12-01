import Image from "next/image";
import SiteHeader from "@/components/SiteHeader";
import WishlistContent from "@/features/wishlist/WishlistContent";

export const metadata = {
  title: "Saved Pieces — Glamour Store",
  description: "Return to the pieces you have saved at Glamour Store.",
};

export default function WishlistPage() {
  return (
    <main className="wishlist-page">
      <SiteHeader />
      <WishlistContent />
      <footer className="site-footer">
        <p>Good things, worn often.</p>
        <span>© 2026 GLAMOUR STORE</span>
      </footer>
    </main>
  );
}
