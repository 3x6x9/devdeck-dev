import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";
import ThemeProvider from "@/components/theme-provider";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

export const metadata = {
	metadataBase: new URL(process.env.SITE_URL),
	title: {
		template: "DevDeck | %s",
		default: "DevDeck"
	},
	description: "Modern developer utilities. Fast, private, and free."
};

const inter = Inter({
	variable: "--font-inter",
	subsets: ["latin"]
});

const jetBrainsMono = JetBrains_Mono({
	subsets: ["latin"],
	variable: "--font-jetbrains-mono",
	display: "swap"
});

export default function RootLayout({ children }) {
	return (
		<html lang="en"
		      className={`${inter.variable} ${jetBrainsMono.variable} h-full antialiased`}
		      suppressHydrationWarning
		>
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