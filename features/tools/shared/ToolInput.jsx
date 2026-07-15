"use client";

import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { INPUT_LIMITS } from "@/lib/constants";

export default function ToolInput({
									  value = "",
									  onChange,
									  onKeyDown,
									  placeholder,
									  maxLength = INPUT_LIMITS.DEFAULT,
									  extraText = false,
									  compact = false,
									  label = "Input"
								  }) {
	return (
		<div className="space-y-2">
			<label htmlFor="tool-input-textarea" className="text-sm font-medium text-muted-foreground flex mb-2.5">
				{label}
			</label>

			<Textarea
				id="tool-input-textarea"
				value={value}
				placeholder={placeholder}
				maxLength={maxLength}
				onChange={(e) => onChange(e.target.value)}
				onKeyDown={onKeyDown}
				className={cn(compact ? "min-h-10" : "min-h-36", "resize-y font-mono")}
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
