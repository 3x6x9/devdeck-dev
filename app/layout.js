import "./globals.css";

export const metadata = {
  title: "DevDeck",
  description: "Modern developer utilities. Fast, private, and free.",
};

export default function RootLayout({ children }) {
  return (
      <html lang="en" className="h-full antialiased">
        <body className="min-h-full flex flex-col">
          {children}
        </body>
      </html>
  );
}