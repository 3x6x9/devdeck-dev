"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";

import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";

import ToolLayout from "@/features/tools/ToolLayout";
import ToolActions from "@/features/tools/shared/ToolActions";
import ToolError from "@/features/tools/shared/ToolError";
import ToolOutput from "@/features/tools/shared/ToolOutput";

import useTool from "@/hooks/useTool";

import { generatePassword } from "@/lib/encoding/password";
import { calculatePasswordStrength } from "@/lib/analysis/passwordStrength";

export default function PasswordGenerator() {
	const [length, setLength] = useState(16);

	const [lowercase, setLowercase] = useState(true);
	const [uppercase, setUppercase] = useState(true);
	const [numbers, setNumbers] = useState(true);
	const [symbols, setSymbols] = useState(true);

	const {
		output,
		setOutput,

		error,
		setError,

		copied,

		resetStatus,
		resetFeedback,

		handleClear,
		handleCopy
	} = useTool();

	const strength = calculatePasswordStrength(output);

	const handleGenerate = () => {
		resetStatus();

		try {
			const password = generatePassword({
				length,
				lowercase,
				uppercase,
				numbers,
				symbols
			});

			setOutput(password);
		} catch (err) {
			console.error(err);
			setOutput("");
			setError(err.message);
		}
	};

	const handleClearTool = () => {
		handleClear();

		setLength(16);
		setLowercase(true);
		setUppercase(true);
		setNumbers(true);
		setSymbols(true);
	};

	const handleCheckedChange = (setter) => (checked) => {
		setter(Boolean(checked));
		resetFeedback();
	};

	return (
		<ToolLayout
			title="Password Generator"
			description="Generate secure, customizable passwords using cryptographically secure randomness."
			category="Generators"
		>
			<div className="space-y-6">
				<div className="space-y-3">
					<div className="flex items-center justify-between">
						<Label htmlFor="password-length">Password Length</Label>

						<span className="text-muted-foreground text-sm font-medium">
				{length}
			</span>
					</div>

					<Slider
						id="password-length"
						min={8}
						max={64}
						step={1}
						value={[length]}
						onValueChange={([value]) => {
							setLength(value);
							resetFeedback();
						}}
					/>
				</div>

				<div className="space-y-3">
					<Label>Character Types</Label>

					<div className="space-y-3">
						<div className="flex items-center space-x-2">
							<Checkbox
								id="lowercase"
								checked={lowercase}
								onCheckedChange={handleCheckedChange(setLowercase)}
							/>

							<Label htmlFor="lowercase">Lowercase (a-z)</Label>
						</div>

						<div className="flex items-center space-x-2">
							<Checkbox
								id="uppercase"
								checked={uppercase}
								onCheckedChange={handleCheckedChange(setUppercase)}
							/>

							<Label htmlFor="uppercase">Uppercase (A-Z)</Label>
						</div>

						<div className="flex items-center space-x-2">
							<Checkbox
								id="numbers"
								checked={numbers}
								onCheckedChange={handleCheckedChange(setNumbers)}
							/>

							<Label htmlFor="numbers">Numbers (0-9)</Label>
						</div>

						<div className="flex items-center space-x-2">
							<Checkbox
								id="symbols"
								checked={symbols}
								onCheckedChange={handleCheckedChange(setSymbols)}
							/>

							<Label htmlFor="symbols">Symbols (!@#$...)</Label>
						</div>
					</div>
				</div>
			</div>

			<ToolActions
				actions={[
					{
						label: "Generate",
						onClick: handleGenerate
					},
					{
						label: "Clear",
						icon: Trash2,
						variant: "outline",
						onClick: handleClearTool
					}
				]}
			/>

			<ToolError error={error} />


			{output && (
				<div className="mb-4 space-y-2">
					<div className="flex items-center justify-between">
			<span className="text-sm text-muted-foreground">
				Password Strength
			</span>
			<span className={`text-sm font-medium ${strength.color}`}>
				{strength.label}
			</span>
					</div>

					<div className="flex gap-1">
						{[0, 1, 2, 3, 4].map((level) => (
							<div
								key={level}
								className={`h-2 flex-1 rounded ${
									level <= strength.score
										? "bg-current"
										: "bg-muted"
								} ${strength.color}`}
							/>
						))}
					</div>
				</div>
			)}


			<ToolOutput
				output={output}
				placeholder="Generated password"
				copied={copied}
				onCopy={handleCopy}
			/>

		</ToolLayout>
	);
}
