import UnixTimeConverter from "@/features/tools/unix-time-converter/UnixTimeConverter";

export const metadata = {
	title: "Unix Time Converter",
	description:
		"Convert Unix timestamps into readable dates instantly.",
};

export default function Page() {
	return <UnixTimeConverter />;
}
