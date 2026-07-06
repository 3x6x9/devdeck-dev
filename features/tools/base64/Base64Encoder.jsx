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

import { Copy, Check, Trash2, Binary, ArrowLeftRight } from "lucide-react";

import {
	encodeBase64,
	decodeBase64
} from "@/lib/encoding/base64";
import { isBase64 } from "@/lib/validators/base64";

import { INPUT_LIMITS } from "@/lib/constants";
import ToolInput from "@/features/tools/shared/ToolInput";
import ToolActions from "@/features/tools/shared/ToolActions";
import ToolError from "@/features/tools/shared/ToolError";
import ToolOutput from "@/features/tools/shared/ToolOutput";

export default function Base64Encoder() {
	const [input, setInput] = useState("");
	const [output, setOutput] = useState("");
	const [error, setError] = useState("");
	const [copied, setCopied] = useState(false);

	const handleEncode = () => {
		if (input.length > INPUT_LIMITS.BASE64) {
			setError(
				`Input cannot exceed ${INPUT_LIMITS.BASE64.toLocaleString()} characters.`
			);
			return;
		}

		setError("");
		setCopied(false);
		setOutput(encodeBase64(input));
	};

	const handleDecode = () => {
		if (input.length > INPUT_LIMITS.BASE64) {
			setError(
				`Input cannot exceed ${INPUT_LIMITS.BASE64.toLocaleString()} characters.`
			);
			return;
		}

		const sanitized = input.replace(/\s+/g, "");
		if (!isBase64(sanitized)) {
			setError("Invalid Base64 string.");
			setOutput("");
			return;
		}

		try {
			setError("");
			setCopied(false);
			setOutput(decodeBase64(sanitized));
		} catch {
			setError("Invalid Base64 string.");
			setOutput("");
			setCopied(false);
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
			setTimeout(() => setCopied(false), 2000);
		} catch (err) {
			console.error(err);
		}
	};

	return (
		<ToolLayout
			title="Base64 Encoder"
			description="Encode and decode Base64 strings safely."
			category="Encoding"
		>
			{/* INPUT */}
			<ToolInput
				value={input}
				onChange={(value) => {
					setInput(value);
					setOutput("");
					setError("");
					setCopied(false);
				}}
				placeholder="Enter text or Base64 string..."
				maxLength={INPUT_LIMITS.BASE64}
				extraText={true}
			/>

			{/* ACTIONS */}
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

			{/* ERROR */}
			<ToolError error={error} />

			{/* OUTPUT */}
			<ToolOutput
				output={output}
				placeholder="Your encoded or decoded output will appear here."
				copied={copied}
				onCopy={handleCopy}
			/>
			
		</ToolLayout>
	);
}