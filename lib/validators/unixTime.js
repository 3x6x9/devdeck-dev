/**
 * Lightweight validation (Tier 2 strategy)
 * No Zod needed — just functional validation
 */
export function isValidUnixInput(value) {
	if (typeof value !== "string" || !value) return false;

	const trimmed = value.trim();
	if (!/^-?\d{1,15}$/.test(trimmed)) return false;
	const magnitude = Math.abs(Number(trimmed));
	return magnitude < 1e10 || magnitude >= 1e12;
}

export function parseUnixTimestamp(value) {
	const trimmed = value.trim();
	const num = Number(trimmed);

	if (!Number.isFinite(num)) return null;

	const magnitude = Math.abs(num);
	if (magnitude >= 1e10 && magnitude < 1e12) return null;

	const date =
		magnitude < 1e10
			? new Date(num * 1000)
			: new Date(num);

	if (isNaN(date.getTime())) return null;

	return date;
}
