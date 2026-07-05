const BASE_URL = process.env.SITE_URL;

export default function robots() {
	return {
		rules: {
			userAgent: "*",
			allow: "/",
			// disallow: "/private/"
		},
		sitemap: `${BASE_URL}/sitemap.xml`,
	};
}
