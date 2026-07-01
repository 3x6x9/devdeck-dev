import "./globals.css";
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import ThemeProvider from "@/components/theme-provider";

export const metadata = {
  title: "DevDeck",
  description: "Modern developer utilities. Fast, private, and free.",
};

export default function RootLayout({ children }) {
  return (
      <html lang="en" className="h-full antialiased" suppressHydrationWarning>
        <body className="min-h-full flex flex-col">
          <ThemeProvider>
              {children}
          </ThemeProvider>
            <Analytics />
            <SpeedInsights />
        </body>
      </html>
  );
}