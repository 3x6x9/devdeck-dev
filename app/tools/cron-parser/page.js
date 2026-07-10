import CronParser from "@/features/tools/cron-parser/CronParser";

export const metadata = {
	title: "Cron Parser",
	description:
		"Parse and inspect cron expressions by breaking them into their individual time fields."
};

export default function CronParserPage() {
	return <CronParser />;
}
