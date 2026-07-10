export function decodeBase64Url(segment) {
	try {
		const base64 = segment
			.replace(/-/g, "+")
			.replace(/_/g, "/")
			.padEnd(Math.ceil(segment.length / 4) * 4, "=");

		const binary = atob(base64);
		const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
		return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
	} catch {
		return null;
	}
}

export function parseJwt(input) {
	if (typeof input !== "string" || !input.trim()) {
		return {
			success: false,
			error: "Please enter a JWT."
		};
	}

	const parts = input.split(".");

	if (parts.length !== 3) {
		return {
			success: false,
			error: "JWT must contain exactly 3 parts."
		};
	}

	const [headerPart, payloadPart, signature] = parts;

	const headerJson = decodeBase64Url(headerPart);
	const payloadJson = decodeBase64Url(payloadPart);

	if (!headerJson || !payloadJson) {
		return {
			success: false,
			error: "Invalid Base64URL encoding."
		};
	}

	try {
		return {
			success: true,
			data: {
				header: JSON.parse(headerJson),
				payload: JSON.parse(payloadJson),
				signature
			}
		};
	} catch {
		return {
			success: false,
			error: "JWT contains invalid JSON."
		};
	}
}
