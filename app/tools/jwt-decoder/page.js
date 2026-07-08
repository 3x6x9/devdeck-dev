import JwtDecoder from "@/features/tools/jwt-decoder/JwtDecoder";

export const metadata = {
	title: "JWT Decoder",
	description:
		"Decode JWT headers and payloads instantly without verifying the signature."
};

export default function JwtDecoderPage() {
	return <JwtDecoder />;
}
