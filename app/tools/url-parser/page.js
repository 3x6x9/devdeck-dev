import UrlParser from "@/features/tools/url-parser/UrlParser";

export const metadata = {
	title: "URL Parser",
	description:
		"Parse and inspect the components of a URL, including the protocol, hostname, path, query parameters, and hash."
};

export default function UrlParserPage() {
	return <UrlParser />;
}
