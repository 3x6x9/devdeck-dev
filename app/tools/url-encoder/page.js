import UrlEncoder from "@/features/tools/url-encoder/UrlEncoder";

export const metadata = {
	title: "URL Encoder",
	description: "Encode and decode URL strings safely with DevDeck.",
};

export default function UrlEncoderPage() {
	return <UrlEncoder />;
}
