"use client";

import { Trash2 } from "lucide-react";

import ToolLayout from "@/features/tools/ToolLayout";
import ToolInput from "@/features/tools/shared/ToolInput";
import ToolActions from "@/features/tools/shared/ToolActions";
import ToolError from "@/features/tools/shared/ToolError";
import ToolOutput from "@/features/tools/shared/ToolOutput";

import useTool from "@/hooks/useTool";

import { parseJwt } from "@/lib/validators/jwt";
import { INPUT_LIMITS } from "@/lib/constants";
import { formatJson } from "@/lib/formatting/json";

export default function JwtDecoderPage() {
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

	const handleDecode = () => {
		resetFeedback();

		const result = parseJwt(input);

		if (!result.success) {
			setError(result.error);
			return;
		}

		const decoded = result.data;

		const formattedOutput = [
			"Header",
			"------",
			formatJson(decoded.header),
			"",
			"Payload",
			"-------",
			formatJson(decoded.payload),
			"",
			"Signature",
			"---------",
			decoded.signature
		].join("\n");

		setOutput(formattedOutput);
	};

	return (
		<ToolLayout
			title="JWT Decoder"
			description="Decode JWT headers and payloads without verifying the signature."
			category="Encoding"
		>
			<ToolInput
				value={input}
				onChange={(value) => {
					setInput(value);
					resetFeedback();
				}}
				onKeyDown={handleKeyDown(handleDecode)}
				placeholder="Paste your JWT here..."
				maxLength={INPUT_LIMITS.JWT}
				extraText={true}
			/>

			<ToolActions
				actions={[
					{
						label: "Decode",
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
				placeholder="Decoded JWT"
				copied={copied}
				onCopy={handleCopy}
			/>
		</ToolLayout>
	);
}