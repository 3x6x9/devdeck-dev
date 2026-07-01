import "./globals.css";
import ThemeProvider from "@/components/theme-provider";
import ThemeToggle from "@/components/theme-toggle";

export const metadata = {
  title: "DevDeck",
  description: "Modern developer utilities. Fast, private, and free.",
};

export default function RootLayout({ children }) {
  return (
      <html lang="en" className="h-full antialiased" suppressHydrationWarning>
        <body className="min-h-full flex flex-col">
          <ThemeProvider>
              <ThemeToggle />
              {children}
          </ThemeProvider>
        </body>
      </html>
  );
}