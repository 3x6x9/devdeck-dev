"use client";

import { Trash2 } from "lucide-react";

import ToolLayout from "@/features/tools/ToolLayout";
import ToolInput from "@/features/tools/shared/ToolInput";
import ToolActions from "@/features/tools/shared/ToolActions";
import ToolError from "@/features/tools/shared/ToolError";
import ToolOutput from "@/features/tools/shared/ToolOutput";

import useTool from "@/hooks/useTool";

import { validateUrl } from "@/lib/validators/url";
import { parseUrl } from "@/lib/encoding/url";
import { INPUT_LIMITS } from "@/lib/constants";
import { formatJson } from "@/lib/formatting/json";

export default function UrlParserPage() {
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

		const result = validateUrl(input);

		if (!result.valid) {
			setError(result.error);
			return;
		}

		const parsed = parseUrl(result.value);

		setOutput(formatJson(parsed));
	};

	return (
		<ToolLayout
			title="URL Parser"
			description="Parse and inspect the components of a URL."
			category="Parsing"
		>
			<ToolInput
				value={input}
				onChange={(value) => {
					setInput(value);
					resetFeedback();
				}}
				onKeyDown={handleKeyDown(handleParse)}
				placeholder="https://john:secret123@example.com/path/to/page?query=1#section"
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
				placeholder="Parsed URL"
				copied={copied}
				onCopy={handleCopy}
			/>
		</ToolLayout>
	);
}