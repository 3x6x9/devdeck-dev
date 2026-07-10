import FillerTextGenerator from "@/features/tools/filler-text-generator/FillerTextGenerator";
import { tools } from "@/data/tools";

export const metadata = {
	title: tools.title,
	description: tools.description
};

export default function FillerTextGeneratorPage() {
	return <FillerTextGenerator />;
}