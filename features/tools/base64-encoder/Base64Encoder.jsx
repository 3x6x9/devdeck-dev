"use client";

import ToolLayout from "@/features/tools/ToolLayout";

import { Trash2, ArrowLeftRight } from "lucide-react";

import {
	encodeBase64,
	decodeBase64
} from "@/lib/encoding/base64";

import { isBase64 } from "@/lib/validators/base64";
import { INPUT_LIMITS } from "@/lib/constants";

import useTool from "@/hooks/useTool";

import ToolInput from "@/features/tools/shared/ToolInput";
import ToolActions from "@/features/tools/shared/ToolActions";
import ToolError from "@/features/tools/shared/ToolError";
import ToolOutput from "@/features/tools/shared/ToolOutput";

export default function Base64Encoder() {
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
		if (input.length > INPUT_LIMITS.BASE64) {
			setError(
				`Input cannot exceed ${INPUT_LIMITS.BASE64.toLocaleString()} characters.`
			);
			setOutput("");
			return true;
		}
		return false;
	};

	const handleEncode = () => {
		if (exceedsLimit()) return;

		resetStatus();

		setOutput(encodeBase64(input));
	};

	const handleDecode = () => {
		if (exceedsLimit()) return;

		const sanitized = input.replace(/\s+/g, "");

		if (!isBase64(sanitized)) {
			setError("Invalid Base64 string.");
			setOutput("");
			return;
		}

		try {
			resetStatus();
			setOutput(decodeBase64(sanitized));
		} catch {
			setError("Invalid Base64 string.");
			setOutput("");
		}
	};

	return (
		<ToolLayout
			title="Base64 Encoder"
			description="Encode and decode Base64 strings safely."
			category="Encoding"
		>
			<ToolInput
				value={input}
				onChange={(value) => {
					setInput(value);
					resetFeedback();
				}}
				onKeyDown={handleKeyDown(handleEncode)}
				placeholder="Enter text or Base64 string..."
				maxLength={INPUT_LIMITS.BASE64}
				extraText={true}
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