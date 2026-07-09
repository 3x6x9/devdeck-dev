import UuidGenerator from "@/features/tools/uuid-generator/UuidGenerator";

export const metadata = {
	title: "UUID Generator",
	description: "Generate one or more RFC 4122 version 4 UUIDs instantly.",
};

export default function Page() {
	return <UuidGenerator />;
}