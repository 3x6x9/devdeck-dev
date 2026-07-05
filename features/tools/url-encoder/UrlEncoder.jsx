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

import { Copy, Check, Trash2, ArrowLeftRight } from "lucide-react";
import { INPUT_LIMITS } from "@/lib/constants";

export default function UrlEncoder() {
	const [input, setInput] = useState("");
	const [output, setOutput] = useState("");
	const [error, setError] = useState("");
	const [copied, setCopied] = useState(false);

	const exceedsLimit = () => {
		if (input.length > INPUT_LIMITS.DEFAULT) {
			setError(
				`Input cannot exceed ${INPUT_LIMITS.DEFAULT.toLocaleString()} characters.`
			);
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
			<div className="space-y-6">
				{/* Input */}

				<div className="space-y-2">
					<h2 className="text-sm font-medium text-muted-foreground">
						Input
					</h2>

					<Textarea
						placeholder="Enter text or a URL..."
						value={input}
						onChange={(e) => {
							setInput(e.target.value);
							setOutput("");
							setError("");
							setCopied(false);
						}}
						className="min-h-36 resize-y"
						maxLength={INPUT_LIMITS.DEFAULT}
					/>
					<div className="flex justify-end text-xs text-muted-foreground">
						<span>
    {input.length.toLocaleString()} /{" "}
							{INPUT_LIMITS.DEFAULT.toLocaleString()}
  </span>
					</div>
				</div>

				{/* Actions */}

				<div className="flex flex-wrap gap-3">
					<Button onClick={handleEncode}>
						Encode
					</Button>

					<Button
						variant="secondary"
						onClick={handleDecode}
					>
						<ArrowLeftRight className="mr-2 h-4 w-4" />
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

				{/* Error */}

				{error && (
					<Alert variant="destructive">
						<AlertTitle>Error</AlertTitle>
						<AlertDescription>{error}</AlertDescription>
					</Alert>
				)}

				{/* Output */}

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