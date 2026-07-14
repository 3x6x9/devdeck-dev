"use client";

import { Analytics } from "@vercel/analytics/next";
import { useConsent } from "@/hooks/useConsent";

export default function AnalyticsProvider() {
	const { loaded, consent } = useConsent();

	if (!loaded) {
		return null;
	}

	if (!consent?.analytics) {
		return null;
	}

	return <Analytics />;
}