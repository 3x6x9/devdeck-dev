"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";

import ToolLayout from "@/features/tools/ToolLayout";
import ToolInput from "@/features/tools/shared/ToolInput";
import ToolActions from "@/features/tools/shared/ToolActions";
import ToolError from "@/features/tools/shared/ToolError";
import ToolOutput from "@/features/tools/shared/ToolOutput";

import { parseJwt } from "@/lib/validators/jwt";
import { decodeJwt } from "@/lib/encoding/jwt";
import { INPUT_LIMITS } from "@/lib/constants";
import { formatJson } from "@/lib/formatting/json";

export default function JwtDecoderPage() {
	const [input, setInput] = useState("");
	const [output, setOutput] = useState("");
	const [error, setError] = useState("");
	const [copied, setCopied] = useState(false);

	const handleKeyDown = (e) => {
		if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
			e.preventDefault();
			handleDecode();
		}

		if (e.key === "Escape") {
			handleClear();
		}
	};

	const handleDecode = () => {
		setCopied(false);
		setError("");
		setOutput("");

		const result = parseJwt(input);

		if (!result.success) {
			setError(result.error);
			return;
		}

		const decoded = decodeJwt(result.data);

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
			setError("Failed to copy output.");
		}
	};

	return (
		<ToolLayout
			title="JWT Decoder"
			description="Decode JWT headers and payloads without verifying the signature."
			category="Encoding"
		>
			<ToolInput
				// label="JWT"
				value={input}
				onChange={(value) => {
					setInput(value);
					setOutput("");
					setError("");
					setCopied(false);
				}}
				onKeyDown={handleKeyDown}
				placeholder="Paste your JWT here..."
				maxLength={INPUT_LIMITS.JWT}
				extraText={true}
			/>

			<ToolActions
				actions={[
					{
						label: "Decode",
						onClick: handleDecode
					}, {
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

// sub → Subject
//
// iss → Issuer
//
// aud → Audience
//
// exp → Expiration
//
// iat → Issued At
//
// nbf → Not Before
//
// jti → JWT ID