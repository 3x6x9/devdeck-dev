"use client";

import { createContext, useEffect, useMemo, useState } from "react";
import { getConsent, saveConsent } from "@/lib/consent";

export const ConsentContext = createContext(null);

export default function ConsentProvider({ children }) {
	const [loaded, setLoaded] = useState(false);
	const [consent, setConsent] = useState(null);

	// Reading from localStorage must happen after hydration to avoid SSR/client mismatches.
	useEffect(() => {
		setConsent(getConsent());
		setLoaded(true);
	}, []);

	const accept = () => {
		const value = {
			analytics: true,
		};

		saveConsent(value);
		setConsent(value);
	};

	const reject = () => {
		const value = {
			analytics: false,
		};

		saveConsent(value);
		setConsent(value);
	};

	const value = useMemo(
		() => ({
			loaded,
			consent,
			accept,
			reject,
		}),
		[loaded, consent]
	);

	return (
		<ConsentContext.Provider value={value}>
			{children}
		</ConsentContext.Provider>
	);
}