import UnixTimeConverter from "@/features/tools/unix-time/UnixTimeConverter";

export const metadata = {
	title: "Unix Time Converter | DevDeck",
	description:
		"Convert Unix timestamps into readable dates instantly.",
};

export default function Page() {
	return <UnixTimeConverter />;
}
