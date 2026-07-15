/**
 * Lightweight validation (Tier 2 strategy)
 * No Zod needed — just functional validation
 */

const UNIX_TIMESTAMP_PATTERN = /^-?\d{1,15}$/;
const SECONDS_MS_BOUNDARY_LOW = 1e10;
const SECONDS_MS_BOUNDARY_HIGH = 1e12;

export function isValidUnixInput(value) {
	if (typeof value !== "string" || !value) return false;

	const trimmed = value.trim();
	if (!UNIX_TIMESTAMP_PATTERN.test(trimmed)) return false;
	const magnitude = Math.abs(Number(trimmed));
	return magnitude < SECONDS_MS_BOUNDARY_LOW || magnitude >= SECONDS_MS_BOUNDARY_HIGH;
}

export function parseUnixTimestamp(value) {
	const trimmed = value.trim();
	const num = Number(trimmed);

	if (!Number.isFinite(num)) return null;

	const magnitude = Math.abs(num);
	if (magnitude >= SECONDS_MS_BOUNDARY_LOW && magnitude < SECONDS_MS_BOUNDARY_HIGH) return null;

	const date =
		magnitude < SECONDS_MS_BOUNDARY_LOW
			? new Date(num * 1000)
			: new Date(num);

	if (isNaN(date.getTime())) return null;

	return date;
}
