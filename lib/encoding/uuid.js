import { INPUT_LIMITS } from "@/lib/constants";

export function generateUuid() {
	return crypto.randomUUID();
}

export function generateUuids(count = 1) {
	const safeCount = Math.min(Math.max(1, Math.trunc(count)), INPUT_LIMITS.UUID_COUNT ?? 100);
	return Array.from({ length: safeCount }, () => crypto.randomUUID());
}
