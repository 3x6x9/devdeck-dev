import HashGenerator from "../../../features/tools/hash-generator/HashGenerator";

export const metadata = {
	title: "Hash Generator",
	description:
		"Generate SHA-1, SHA-256, SHA-384, and SHA-512 hashes from text using your browser."
};

export default function HashGeneratorPage() {
	return <HashGenerator />;
}
