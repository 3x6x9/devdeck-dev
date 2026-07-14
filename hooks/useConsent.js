"use client";

import { useContext } from "react";
import { ConsentContext } from "@/components/analytics/ConsentProvider";

export function useConsent() {
	const context = useContext(ConsentContext);

	if (!context) {
		throw new Error(
			"useConsent must be used within a ConsentProvider."
		);
	}

	return context;
}