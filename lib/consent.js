const STORAGE_KEY = "devdeck-consent";

export function getConsent() {
	try {
		const stored = localStorage.getItem(STORAGE_KEY);

		return stored ? JSON.parse(stored) : null;
	} catch {
		return null;
	}
}

export function saveConsent(consent) {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
}