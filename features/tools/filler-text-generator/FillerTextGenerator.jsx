"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";

import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue
} from "@/components/ui/select";

import ToolLayout from "@/features/tools/ToolLayout";
import ToolActions from "@/features/tools/shared/ToolActions";
import ToolError from "@/features/tools/shared/ToolError";
import ToolOutput from "@/features/tools/shared/ToolOutput";

import useTool from "@/hooks/useTool";

import { generateFillerText } from "@/lib/encoding/fillerText";

const TEXT_TYPES = [
	{
		value: "words",
		label: "Words"
	},
	{
		value: "sentences",
		label: "Sentences"
	},
	{
		value: "paragraphs",
		label: "Paragraphs"
	}
];

const AMOUNT_OPTIONS = {
	words: ["10", "25", "50", "100"],
	sentences: ["1", "3", "5", "10"],
	paragraphs: ["1", "3", "5"]
};

export default function FillerTextGenerator() {
	const [type, setType] = useState("words");
	const [amount, setAmount] = useState("50");

	const {
		output,
		setOutput,

		error,
		setError,

		copied,

		resetStatus,
		resetFeedback,

		handleClear,
		handleCopy
	} = useTool();

	const handleGenerate = () => {
		resetStatus();

		try {
			const text = generateFillerText({
				type,
				amount: Number(amount)
			});

			setOutput(text);
		} catch (err) {
			console.error(err);
			setOutput("");
			setError("Failed to generate filler text.");
		}
	};

	const handleClearTool = () => {
		handleClear();
		setType("words");
		setAmount("50");
	};

	const handleTypeChange = (value) => {
		setType(value);
		setAmount(AMOUNT_OPTIONS[value][0]);
		resetFeedback();
	};

	return (
		<ToolLayout
			title="Filler Text Generator"
			description="Generate developer-themed placeholder text for mockups, prototypes, and UI testing."
			category="Generators"
		>
			<div className="mb-4 space-y-3">
				<Select
					value={type}
					onValueChange={handleTypeChange}
				>
					<SelectTrigger aria-label="Text type">
						<SelectValue />
					</SelectTrigger>

					<SelectContent>
						{TEXT_TYPES.map((item) => (
							<SelectItem
								key={item.value}
								value={item.value}
							>
								{item.label}
							</SelectItem>
						))}
					</SelectContent>
				</Select>

				<Select
					value={amount}
					onValueChange={(value) => {
						setAmount(value);
						resetFeedback();
					}}
				>
					<SelectTrigger aria-label="Amount">
						<SelectValue />
					</SelectTrigger>

					<SelectContent>
						{AMOUNT_OPTIONS[type].map((value) => (
							<SelectItem
								key={value}
								value={value}
							>
								{value} {type}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</div>

			<ToolActions
				actions={[
					{
						label: "Generate",
						onClick: handleGenerate
					},
					{
						label: "Clear",
						icon: Trash2,
						variant: "outline",
						onClick: handleClearTool
					}
				]}
			/>

			<ToolError error={error} />

			<ToolOutput
				output={output}
				placeholder="Generated filler text"
				copied={copied}
				onCopy={handleCopy}
			/>
		</ToolLayout>
	);
}