"use client";

import { Button } from "@/components/ui/button";

export default function ToolActions({ actions = [] }) {
	return (
		<div className="flex flex-wrap gap-3">
			{actions.map(({ label, icon: Icon, variant = "default", onClick, disabled=false }) => (
				<Button key={label} variant={variant} onClick={onClick} disabled={disabled}>
					{Icon && <Icon className="mr-2 h-4 w-4" />}
					{label}
				</Button>
			))}
		</div>
	);
}
