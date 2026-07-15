"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import { Copy, Check } from "lucide-react";

export default function ToolOutput({
									   output,
									   placeholder,
									   copied,
									   onCopy
								   }) {
	return (
		<div className="space-y-2">
			<div className="flex items-center justify-between">
				<label htmlFor="tool-output-textarea" className="text-sm font-medium text-muted-foreground">
					Output
				</label>

				<Button
					variant="ghost"
					size="sm"
					onClick={onCopy}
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
				<CardContent id="tool-output-textarea" aria-live="polite" className="min-h-36 whitespace-pre-wrap break-all p-4 text-sm font-mono">
					{output || (
						<span className="text-muted-foreground">
							{placeholder}
						</span>
					)}
				</CardContent>
			</Card>
		</div>
	);
}
