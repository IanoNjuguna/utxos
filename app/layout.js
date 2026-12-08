import "./globals.css";

export const metadata = {
  title: "UTXOS — Bitcoin, without the loose ends",
  description:
    "A clearer way to understand, organize, and spend your Bitcoin UTXOs.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
