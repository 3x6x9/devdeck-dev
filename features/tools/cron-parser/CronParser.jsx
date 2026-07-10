"use client";

import { Trash2 } from "lucide-react";

import ToolLayout from "@/features/tools/ToolLayout";
import ToolInput from "@/features/tools/shared/ToolInput";
import ToolActions from "@/features/tools/shared/ToolActions";
import ToolError from "@/features/tools/shared/ToolError";
import ToolOutput from "@/features/tools/shared/ToolOutput";

import useTool from "@/hooks/useTool";

import { INPUT_LIMITS } from "@/lib/constants";
import { validateCron } from "@/lib/validators/cron";
import { parseCron } from "@/lib/encoding/cron";
import { formatJson } from "@/lib/formatting/json";

export default function CronParserPage() {
	const {
		input,
		setInput,

		output,
		setOutput,

		error,
		setError,

		copied,

		resetFeedback,

		handleClear,
		handleCopy,
		handleKeyDown
	} = useTool();

	const handleParse = () => {
		resetFeedback();

		const result = validateCron(input);

		if (!result.valid) {
			setError(result.error);
			return;
		}

		const parsed = parseCron(result.value);

		setOutput(formatJson(parsed));
	};

	return (
		<ToolLayout
			title="Cron Parser"
			description="Parse and inspect cron expressions by breaking them into their individual time fields."
			category="Parsing"
		>
			<ToolInput
				value={input}
				onChange={(value) => {
					setInput(value);
					resetFeedback();
				}}
				onKeyDown={handleKeyDown(handleParse)}
				placeholder="*/5 * * * *"
				maxLength={INPUT_LIMITS.DEFAULT}
			/>

			<ToolActions
				actions={[
					{
						label: "Parse",
						onClick: handleParse
					},
					{
						label: "Clear",
						icon: Trash2,
						variant: "outline",
						onClick: handleClear
					}
				]}
			/>

			<ToolError error={error} />

			<ToolOutput
				output={output}
				placeholder="Parsed Cron"
				copied={copied}
				onCopy={handleCopy}
			/>
		</ToolLayout>
	);
}