/**
 * Encodes a UTF-8 string into Base64.
 *
 * @param {string} value
 * @returns {string}
 */
export function encodeBase64(value) {
	const bytes = new TextEncoder().encode(value);

	const CHUNK_SIZE = 0x8000;
	let binary = "";
	for (let i = 0; i < bytes.length; i += CHUNK_SIZE) {
		binary += String.fromCharCode.apply(null, bytes.subarray(i, i + CHUNK_SIZE));
	}
	return btoa(binary);
}

/**
 * Decodes a Base64 string into UTF-8.
 *
 * @param {string} value
 * @returns {string}
 */
export function decodeBase64(value) {
	const binary = atob(value);

	const bytes = Uint8Array.from(binary, (char) =>
		char.charCodeAt(0)
	);

	return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}
