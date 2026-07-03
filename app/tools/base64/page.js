import Base64Encoder from "@/features/tools/base64/Base64Encoder";

export const metadata = {
	title: "Base64 Encoder | DevDeck",
	description:
		"Encode and decode Base64 strings safely with DevDeck.",
};

export default function Base64Page() {
	return <Base64Encoder />;
}
