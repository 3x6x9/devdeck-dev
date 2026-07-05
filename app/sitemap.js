import { sitemapPages } from "@/lib/sitemap-pages";

const BASE_URL = process.env.SITE_URL;

export default function sitemap() {
	return sitemapPages.map((page) => ({
		url: `${BASE_URL}${page.route}`,
		lastModified: page.lastModified,
		changeFrequency: page.changeFrequency,
		priority: page.route === "/" ? 1 : 0.8
	}));
}
