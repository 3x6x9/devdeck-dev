export function validateUrl(input) {
	const value = input.trim();

	if (!value) {
		return {
			valid: false,
			error: "Please enter a URL.",
		};
	}

	try {
		new URL(value);

		return {
			valid: true,
			value,
		};
	} catch {
		return {
			valid: false,
			error: "Please enter a valid URL.",
		};
	}
}