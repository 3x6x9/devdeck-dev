"use client";

import { useState } from "react";
import { z } from "zod";

import ToolLayout from "@/features/tools/ToolLayout";

import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const schema = z.string().regex(/^-?\d{1,20}$/, "Must be a numeric timestamp");

function formatTimestamp(value) {
	const num = Number(value);

	if (Number.isNaN(num)) return null;

	// Handle seconds vs milliseconds
	const digitLength = value.replace("-", "").length;
	const date =
		digitLength <= 10
			? new Date(num * 1000)
			: new Date(num);

	if (isNaN(date.getTime())) return null;

	return date;
}

export default function UnixTimeToolPage() {
	const [input, setInput] = useState("");
	const [result, setResult] = useState(null);
	const [error, setError] = useState(null);

	function convert() {
		setError(null);
		setResult(null);

		const check = schema.safeParse(input);

		if (!check.success) {
			setError("Must be a numeric timestamp");
			return;
		}

		const date = formatTimestamp(input);

		if (!date) {
			setError("Invalid Unix timestamp.");
			return;
		}

		setResult({
			local: date.toLocaleString(),
			iso: date.toISOString(),
		});
	}

	function clear() {
		setInput("");
		setResult(null);
		setError(null);
	}

	return (
		<ToolLayout
			title="Unix Time Converter"
			description="Convert Unix timestamps into readable dates."
			category="Time"
		>

			{/* Input */}
			<Card className="p-5 bg-background border border-input text-foreground space-y-4">

				<Input
					value={input}
					onChange={(e) => setInput(e.target.value)}
					placeholder="Enter Unix timestamp (e.g. 1700000000)"
					className="bg-background border border-input text-foreground"
				/>

				{error && (
					<p className="text-sm text-red-400">
						{error}
					</p>
				)}

				<div className="flex gap-2">
					<Button onClick={convert}>
						Convert
					</Button>

					<Button variant="secondary" onClick={clear}>
						Clear
					</Button>
				</div>

			</Card>

			{/* Output */}
			{result && (
				<Card className="mt-8 p-5 bg-background border border-input text-foreground space-y-3">

					<div>
						<p className="text-xs text-muted-foreground">Local Time</p>
						<p className="text-sm">{result.local}</p>
					</div>

					<div>
						<p className="text-xs text-muted-foreground">ISO Format</p>
						<p className="text-sm">{result.iso}</p>
					</div>

				</Card>
			)}

		</ToolLayout>
	);
}