export async function generateHash(input, algorithm) {
	const encoder = new TextEncoder();
	const data = encoder.encode(input);

	const buffer = await crypto.subtle.digest(algorithm, data);

	return Array.from(new Uint8Array(buffer))
		.map((byte) => byte.toString(16).padStart(2, "0"))
		.join("");
}
