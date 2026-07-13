import PasswordGenerator from "@/features/tools/password-generator/PasswordGenerator";

export const metadata = {
	title: "Password Generator | DevDeck",
	description:
		"Generate secure, customizable passwords with configurable length and character sets.",
};

export default function PasswordGeneratorPage() {
	return <PasswordGenerator />;
}