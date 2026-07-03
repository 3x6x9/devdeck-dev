/**
 * Lightweight validation (Tier 2 strategy)
 * No Zod needed — just functional validation
 */
export function isValidUnixInput(value) {
	if (!value) return false;

	return /^-?\d{1,15}$/.test(value.trim());
}

export function parseUnixTimestamp(value) {
	const num = Number(value);

	if (!Number.isFinite(num)) return null;

	const digitLength = value.replace("-", "").length;

	const date =
		digitLength <= 10
			? new Date(num * 1000)
			: new Date(num);

	if (isNaN(date.getTime())) return null;

	return date;
}
