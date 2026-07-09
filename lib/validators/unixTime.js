/**
 * Lightweight validation (Tier 2 strategy)
 * No Zod needed — just functional validation
 */
export function isValidUnixInput(value) {
	if (typeof value !== "string" || !value) return false;

	return /^-?\d{1,15}$/.test(value.trim());
}

export function parseUnixTimestamp(value) {
	const trimmed = value.trim();
	const num = Number(trimmed);

	if (!Number.isFinite(num)) return null;

	const digitLength = trimmed.replace("-", "").length;

	if (digitLength > 10 && digitLength < 13) return null;

	const date =
		digitLength <= 10
			? new Date(num * 1000)
			: new Date(num);

	if (isNaN(date.getTime())) return null;

	return date;
}
