export function generateUuid() {
	return crypto.randomUUID();
}

export function generateUuids(count = 1) {
	return Array.from({ length: count }, () => crypto.randomUUID());
}