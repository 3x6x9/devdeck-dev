"use client";

import { useState } from "react";

import ToolLayout from "@/features/tools/ToolLayout";

import { Card } from "@/components/ui/card";
import { INPUT_LIMITS } from "@/lib/constants";
import { isValidUnixInput, parseUnixTimestamp } from "@/lib/validators/unixTime";
import ToolInput from "@/features/tools/shared/ToolInput";
import ToolError from "@/features/tools/shared/ToolError";
import { Trash2 } from "lucide-react";
import ToolActions from "@/features/tools/shared/ToolActions";

export default function UnixTimeConverter() {
	const [input, setInput] = useState("");
	const [result, setResult] = useState(null);
	const [error, setError] = useState("");

	const handleKeyDown = (e) => {
		if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
			e.preventDefault();
			convert();
		}

		if (e.key === "Escape") {
			clear();
		}
	};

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
			iso: date.toISOString()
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
				<ToolInput
					value={input}
					onChange={(value) => {
						setInput(value);
						setResult(null);
						setError("");
					}}
					onKeyDown={handleKeyDown}
					placeholder="Enter Unix timestamp (e.g. 1700000000)"
					maxLength={INPUT_LIMITS.UNIX_TIME}
					unixTime={true}
				/>

				<ToolError error={error} />

				<ToolActions
					actions={[
						{
							label: "Convert",
							onClick: convert
						}, {
							label: "Clear",
							icon: Trash2,
							variant: "outline",
							onClick: clear
						}
					]}
				/>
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