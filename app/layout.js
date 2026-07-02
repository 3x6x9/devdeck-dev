import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import ThemeProvider from "@/components/theme-provider";
import { Inter } from "next/font/google";

export const metadata = {
	title: "DevDeck",
	description: "Modern developer utilities. Fast, private, and free."
};

const inter = Inter({
   // variable: '--font-inter',
    subsets: ["latin"]
});

export default function RootLayout({ children }) {
	return (
		<html lang="en" className={`${inter.className} h-full antialiased`} suppressHydrationWarning>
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