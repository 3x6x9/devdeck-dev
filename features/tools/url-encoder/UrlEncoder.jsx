"use client";

import { Trash2, ArrowLeftRight } from "lucide-react";

import ToolLayout from "@/features/tools/ToolLayout";

import { INPUT_LIMITS } from "@/lib/constants";

import useTool from "@/hooks/useTool";

import ToolInput from "@/features/tools/shared/ToolInput";
import ToolActions from "@/features/tools/shared/ToolActions";
import ToolError from "@/features/tools/shared/ToolError";
import ToolOutput from "@/features/tools/shared/ToolOutput";

export default function UrlEncoder() {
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
		if (input.length > INPUT_LIMITS.DEFAULT) {
			setError(
				`Input cannot exceed ${INPUT_LIMITS.DEFAULT.toLocaleString()} characters.`
			);
			setOutput("");
			return true;
		}

		return false;
	};

	const handleEncode = () => {
		if (exceedsLimit()) return;

		try {
			resetStatus();
			setOutput(encodeURIComponent(input));
		} catch {
			setOutput("");
			setError("Invalid input for encoding.");
		}
	};

	const handleDecode = () => {
		if (exceedsLimit()) return;

		try {
			resetStatus();
			setOutput(decodeURIComponent(input));
		} catch {
			setOutput("");
			setError("Invalid encoded URL.");
		}
	};

	return (
		<ToolLayout
			title="URL Encoder"
			description="Encode or decode URL strings safely."
			category="Encoding"
		>
			<ToolInput
				value={input}
				onChange={(value) => {
					setInput(value);
					resetFeedback();
				}}
				onKeyDown={handleKeyDown(handleEncode)}
				placeholder="Enter text or a URL..."
				maxLength={INPUT_LIMITS.DEFAULT}
			/>

			<ToolActions
				actions={[
					{
						label: "Encode",
						onClick: handleEncode
					},
					{
						label: "Decode",
						icon: ArrowLeftRight,
						variant: "secondary",
						onClick: handleDecode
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
				placeholder="Your encoded or decoded output will appear here."
				copied={copied}
				onCopy={handleCopy}
			/>
		</ToolLayout>
	);
}