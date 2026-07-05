"use client";

import { useState } from "react";

import ToolLayout from "@/features/tools/ToolLayout";

import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { INPUT_LIMITS } from "@/lib/constants";
import {
	isValidUnixInput,
	parseUnixTimestamp,
} from "@/lib/validators/unixTime";

export default function UnixTimeConverter() {
	const [input, setInput] = useState("");
	const [result, setResult] = useState(null);
	const [error, setError] = useState("");

	function convert() {
		setError("");
		setResult(null);

		if (!isValidUnixInput(input)) {
			setError("Must be a numeric timestamp.");
			return;
		}

		const date = parseUnixTimestamp(input);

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
		setError("");
	}

	return (
		<ToolLayout
			title="Unix Time Converter"
			description="Convert Unix timestamps into readable dates."
			category="Time"
		>
			{/* INPUT */}
			<Card className="p-5 space-y-4">
				<Input
					value={input}
					onChange={(e) => setInput(e.target.value)}
					placeholder="Enter Unix timestamp (e.g. 1700000000)"
					maxLength={INPUT_LIMITS.UNIX_TIME}
				/>

				{error && (
					<p className="text-sm text-red-500" role="alert">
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

			{/* OUTPUT */}
			{result && (
				<Card className="mt-8 p-5 space-y-3">
					<div>
						<p className="text-xs text-muted-foreground">
							Local Time
						</p>
						<p className="text-sm">{result.local}</p>
					</div>

					<div>
						<p className="text-xs text-muted-foreground">
							ISO Format
						</p>
						<p className="text-sm">{result.iso}</p>
					</div>
				</Card>
			)}
		</ToolLayout>
	);
}