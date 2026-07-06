import JsonFormatter from "@/features/tools/json-formatter/JsonFormatter";

export const metadata = {
	title: "JSON Formatter",
	description: "Format, validate and minify JSON."
};

export default function JsonFormatterPage() {
	return <JsonFormatter />;
}
