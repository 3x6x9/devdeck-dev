import FillerTextGenerator from "@/features/tools/filler-text-generator/FillerTextGenerator";
import { getToolById } from "../../../data/tools";

const tool = getToolById("filler-text-generator");

export const metadata = {
	title: tool.title,
	description: tool.description
};

export default function FillerTextGeneratorPage() {
	return <FillerTextGenerator />;
}