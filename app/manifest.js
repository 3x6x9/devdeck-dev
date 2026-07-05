export default function manifest() {
	return {
		name: "DevDeck",
		short_name: "DevDeck",
		description: "Modern developer utilities. Fast, private, and free.",
		start_url: "/",
		display: "standalone",
		background_color: "#ffffff",
		theme_color: "#0a0a0a",
		icons: [
			{
				src: "/favicon.ico",
				sizes: "any",
				type: "image/x-icon"
			}
		]
	};
}
