"use client";

import { useState } from "react";

import ToolLayout from "@/features/tools/ToolLayout";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
	Alert,
	AlertDescription,
	AlertTitle
} from "@/components/ui/alert";

import {
	Check,
	Copy,
	Trash2,
	Minimize2,
	Maximize2, ArrowLeftRight
} from "lucide-react";

import { INPUT_LIMITS } from "@/lib/constants";
import { formatJson, minifyJson } from "@/lib/formatting/json";
import { parseJson } from "@/lib/validators/json";
import ToolInput from "@/features/tools/shared/ToolInput";
import ToolActions from "@/features/tools/shared/ToolActions";
import ToolError from "@/features/tools/shared/ToolError";
import ToolOutput from "@/features/tools/shared/ToolOutput";

export default function JsonFormatter() {
	const [input, setInput] = useState("");
	const [output, setOutput] = useState("");
	const [error, setError] = useState("");
	const [copied, setCopied] = useState(false);

	const exceedsLimit = () => {
		if (input.length > INPUT_LIMITS.JSON) {
			setError(
				`Input cannot exceed ${INPUT_LIMITS.JSON.toLocaleString()} characters.`
			);
			return true;
		}

		return false;
	};

	const handleFormat = () => {
		if (exceedsLimit()) return;

		try {
			setError("");
			setCopied(false);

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

			setOutput(formatJson(result.data));
		} catch {
			setOutput("");
			setError("Unable to format JSON.");
		}
	};

	const handleMinify = () => {
		if (exceedsLimit()) return;

		try {
			setError("");
			setCopied(false);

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

			setOutput(minifyJson(result.data));
		} catch {
			setOutput("");
			setError("Unable to minify JSON.");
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
			title="JSON Formatter"
			description="Format, validate and minify JSON."
			category="Developer Utilities"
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
				placeholder="Paste your JSON here..."
				maxLength={INPUT_LIMITS.JSON}
			/>

			{/* Actions */}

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

			{/* Error */}

			<ToolError error={error} />

			{/* Output */}

			<ToolOutput
				output={output}
				placeholder="Your JSON output will appear here."
				copied={copied}
				onCopy={handleCopy}
			/>

		</ToolLayout>
	);
}
