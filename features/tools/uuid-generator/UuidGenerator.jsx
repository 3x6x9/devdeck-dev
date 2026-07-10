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

import { generateUuids } from "@/lib/encoding/uuid";

const UUID_COUNTS = ["1", "5", "10", "25", "50", "100"];

export default function UuidGenerator() {
	const [count, setCount] = useState("1");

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
			const uuids = generateUuids(Number(count));
			setOutput(uuids.join("\n"));
		} catch (err) {
			console.error(err);
			setOutput("");
			setError("Failed to generate UUIDs.");
		}
	};

	const handleClearTool = () => {
		handleClear();
		setCount("1");
	};

	return (
		<ToolLayout
			title="UUID Generator"
			description="Generate one or more RFC 4122 version 4 UUIDs."
			category="Utilities"
		>
			<div className="mb-4">
				<Select
					value={count}
					onValueChange={(value) => {
						setCount(value);
						resetFeedback();
					}}
				>
					<SelectTrigger aria-label="Number of UUIDs">
						<SelectValue />
					</SelectTrigger>

					<SelectContent>
						{UUID_COUNTS.map((value) => (
							<SelectItem
								key={value}
								value={value}
							>
								{value} {value === "1" ? "UUID" : "UUIDs"}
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
				placeholder="Generated UUIDs"
				copied={copied}
				onCopy={handleCopy}
			/>
		</ToolLayout>
	);
}