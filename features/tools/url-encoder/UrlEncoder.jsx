"use client";

import { useState } from "react";
import ToolLayout from "@/features/tools/ToolLayout";

import { Trash2, ArrowLeftRight } from "lucide-react";
import { INPUT_LIMITS } from "@/lib/constants";
import ToolInput from "@/features/tools/shared/ToolInput";
import ToolActions from "@/features/tools/shared/ToolActions";
import ToolError from "@/features/tools/shared/ToolError";
import ToolOutput from "@/features/tools/shared/ToolOutput";

export default function UrlEncoder() {
	const [input, setInput] = useState("");
	const [output, setOutput] = useState("");
	const [error, setError] = useState("");
	const [copied, setCopied] = useState(false);

	const handleKeyDown = (e) => {
		if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
			e.preventDefault();
			handleEncode();
		}

		if (e.key === "Escape") {
			handleClear();
		}
	};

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
			setError("");
			setCopied(false);
			setOutput(encodeURIComponent(input));
		} catch {
			setOutput("");
			setCopied(false);
			setError("Invalid input for encoding.");
		}
	};

	const handleDecode = () => {
		if (exceedsLimit()) return;
		try {
			setError("");
			setCopied(false);
			setOutput(decodeURIComponent(input));
		} catch {
			setOutput("");
			setCopied(false);
			setError("Invalid encoded URL.");
		}
	};

	const handleClear = () => {
		setInput("");
		setOutput("");
		setError("");
		setCopied(false);
	};

	const handleCopy = async () => {
		if (!output) return;

		try {
			await navigator.clipboard.writeText(output);

			setCopied(true);

			setTimeout(() => {
				setCopied(false);
			}, 2000);
		} catch (err) {
			console.error(err);
			setError("Unable to copy to clipboard.");
		}
	};

	return (
		<ToolLayout
			title="URL Encoder"
			description="Encode or decode URL strings safely."
			category="Encoding"
		>

			{/* Input */}

			<ToolInput
				value={input}
				onChange={(value) => {
					setInput(value);
					setOutput("");
					setError("");
					setCopied(false);
				}}
				onKeyDown={handleKeyDown}
				placeholder="Enter text or a URL..."
				maxLength={INPUT_LIMITS.DEFAULT}
			/>

			{/* Actions */}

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

			{/* Error */}

			<ToolError error={error} />

			{/* Output */}

			<ToolOutput
				output={output}
				placeholder="Your encoded or decoded output will appear here."
				copied={copied}
				onCopy={handleCopy}
			/>
		</ToolLayout>
	);
}
