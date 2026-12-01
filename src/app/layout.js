import "./globals.css";

export const metadata = {
  title: "Glamour Store — Fashion, Style, You",
  description: "Discover your next favorite look at Glamour Store. Fashion, style, and pieces that feel like you.",
  icons: { icon: "/icon.png", apple: "/icon.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
