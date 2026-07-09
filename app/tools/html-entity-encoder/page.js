import HtmlEntityEncoder from "@/features/tools/html-entity-encoder/HtmlEntityEncoder";

export const metadata = {
	title: "HTML Entity Encoder",
	description: "Encode and decode HTML entities for safe use in HTML documents.",
};

export default function Page() {
	return <HtmlEntityEncoder />;
}
