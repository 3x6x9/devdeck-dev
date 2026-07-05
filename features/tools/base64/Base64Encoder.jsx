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

import { Copy, Check, Trash2, Binary } from "lucide-react";

import {
	encodeBase64,
	decodeBase64
} from "@/lib/encoding/base64";
import { isBase64 } from "@/lib/validators/base64";

import { INPUT_LIMITS } from "@/lib/constants";

export default function Base64Encoder() {
	const [input, setInput] = useState("");
	const [output, setOutput] = useState("");
	const [error, setError] = useState("");
	const [copied, setCopied] = useState(false);

	const handleEncode = () => {
		if (input.length > INPUT_LIMITS.DEFAULT) {
			setError(
				`Input cannot exceed ${INPUT_LIMITS.DEFAULT.toLocaleString()} characters.`
			);
			return;
		}

		setError("");
		setCopied(false);
		setOutput(encodeBase64(input));
	};

	const handleDecode = () => {
		if (input.length > INPUT_LIMITS.DEFAULT) {
			setError(
				`Input cannot exceed ${INPUT_LIMITS.DEFAULT.toLocaleString()} characters.`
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
			<div className="space-y-6">
				{/* INPUT */}
				<div className="space-y-2">
					<h2 className="text-sm font-medium text-muted-foreground">
						Input
					</h2>

					<Textarea
						value={input}
						onChange={(e) => {
							setInput(e.target.value);
							setOutput("");
							setError("");
							setCopied(false);
						}}
						placeholder="Enter text or Base64 string..."
						maxLength={INPUT_LIMITS.DEFAULT}
						className="min-h-36 resize-y"
					/>

					<div className="flex justify-between text-xs text-muted-foreground">
						<span>Supports UTF-8 text</span>
						<span>
              {input.length.toLocaleString()} /{" "}
							{INPUT_LIMITS.DEFAULT.toLocaleString()}
            </span>
					</div>
				</div>

				{/* ACTIONS */}
				<div className="flex flex-wrap gap-3">
					<Button onClick={handleEncode}>
						Encode
					</Button>

					<Button
						variant="secondary"
						onClick={handleDecode}
					>
						<Binary className="mr-2 h-4 w-4" />
						Decode
					</Button>

					<Button
						variant="outline"
						onClick={handleClear}
					>
						<Trash2 className="mr-2 h-4 w-4" />
						Clear
					</Button>
				</div>

				{/* ERROR */}
				{error && (
					<Alert variant="destructive">
						<AlertTitle>Error</AlertTitle>
						<AlertDescription>{error}</AlertDescription>
					</Alert>
				)}

				{/* OUTPUT */}
				<div className="space-y-2">
					<div className="flex items-center justify-between">
						<h2 className="text-sm font-medium text-muted-foreground">
							Output
						</h2>

						<Button
							variant="ghost"
							size="sm"
							onClick={handleCopy}
							disabled={!output}
						>
							{copied ? (
								<>
									<Check className="mr-2 h-4 w-4" />
									Copied
								</>
							) : (
								<>
									<Copy className="mr-2 h-4 w-4" />
									Copy
								</>
							)}
						</Button>
					</div>

					<Card>
						<CardContent className="min-h-36 whitespace-pre-wrap break-all p-4 text-sm">
							{output || (
								<span className="text-muted-foreground">
                  Your encoded or decoded output will appear here.
                </span>
							)}
						</CardContent>
					</Card>
				</div>
			</div>
		</ToolLayout>
	);
}