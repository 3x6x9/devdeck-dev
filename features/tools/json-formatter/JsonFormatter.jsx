"use client";

import { Trash2, Minimize2, Maximize2 } from "lucide-react";

import ToolLayout from "@/features/tools/ToolLayout";

import { INPUT_LIMITS } from "@/lib/constants";
import { formatJson, minifyJson } from "@/lib/formatting/json";
import { parseJson } from "@/lib/validators/json";

import useTool from "@/hooks/useTool";

import ToolInput from "@/features/tools/shared/ToolInput";
import ToolActions from "@/features/tools/shared/ToolActions";
import ToolError from "@/features/tools/shared/ToolError";
import ToolOutput from "@/features/tools/shared/ToolOutput";

export default function JsonFormatter() {
	const {
		input,
		setInput,

		output,
		setOutput,

		error,
		setError,

		copied,

		resetStatus,
		resetFeedback,

		handleClear,
		handleCopy,
		handleKeyDown
	} = useTool();

	const exceedsLimit = () => {
		if (input.length > INPUT_LIMITS.JSON) {
			setError(
				`Input cannot exceed ${INPUT_LIMITS.JSON.toLocaleString()} characters.`
			);
			setOutput("");
			return true;
		}

		return false;
	};

	const runTransform = (transformFn, errorMessage) => {
		if (exceedsLimit()) return;

		resetStatus();

		try {
			if (!input.trim()) {
				setOutput("");
				setError("Please enter some JSON.");
				return;
			}

			const result = parseJson(input);

			if (!result.success) {
				setOutput("");
				setError(result.error);
				return;
			}

			setOutput(transformFn(result.data));
		} catch {
			setOutput("");
			setError(errorMessage);
		}
	};

	const handleFormat = () => {
		runTransform(formatJson, "Unable to format JSON.");
	};

	const handleMinify = () => {
		runTransform(minifyJson, "Unable to minify JSON.");
	};

	return (
		<ToolLayout
			title="JSON Formatter"
			description="Format, validate and minify JSON."
			category="Developer Utilities"
		>
			<ToolInput
				value={input}
				onChange={(value) => {
					setInput(value);
					resetFeedback();
				}}
				onKeyDown={handleKeyDown(handleFormat)}
				placeholder="Paste your JSON here..."
				maxLength={INPUT_LIMITS.JSON}
			/>

			<ToolActions
				actions={[
					{
						label: "Format",
						icon: Maximize2,
						onClick: handleFormat
					},
					{
						label: "Minify",
						icon: Minimize2,
						variant: "secondary",
						onClick: handleMinify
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
				placeholder="Your JSON output will appear here."
				copied={copied}
				onCopy={handleCopy}
			/>
		</ToolLayout>
	);
}