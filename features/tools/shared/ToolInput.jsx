"use client";

import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export default function ToolInput({
									  value = "",
									  onChange,
									  placeholder,
									  maxLength = 0,
									  extraText = false
								  }) {
	return (
		<div className="space-y-2">
			<h2 className="text-sm font-medium text-muted-foreground">
				Input
			</h2>

			<Textarea
				value={value}
				placeholder={placeholder}
				maxLength={maxLength}
				onChange={(e) => onChange(e.target.value)}
				className="min-h-36 resize-y font-mono"
				aria-label="Textarea Input"
			/>

			<div className={
				cn("flex text-xs text-muted-foreground",
					extraText ? "justify-between" : "justify-end")
			}
			>
				{extraText &&
					<span>Supports UTF-8 text</span>
				}
				<span>
					{value.length.toLocaleString()} /{" "}
					{maxLength.toLocaleString()}
				</span>
			</div>
		</div>
	);
}
