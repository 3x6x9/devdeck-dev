/**
 * Returns true if a string appears to be valid Base64.
 *
 * This is intentionally permissive—`atob()` performs the final validation.
 *
 * @param {string} value
 * @returns {boolean}
 */
export function isBase64(value) {
	if (!value.trim()) {
		return false;
	}

	const sanitized = value.replace(/\s+/g, "");

	if (sanitized.length % 4 !== 0) {
		return false;
	}

	return /^[A-Za-z0-9+/]*={0,2}$/.test(sanitized);
}
