"use client";

import {
	Alert,
	AlertDescription,
	AlertTitle,
} from "@/components/ui/alert";

export default function ToolError({ error }) {
	if (!error) return null;

	return (
		<Alert variant="destructive">
			<AlertTitle>Error</AlertTitle>
			<AlertDescription>{error}</AlertDescription>
		</Alert>
	);
}
