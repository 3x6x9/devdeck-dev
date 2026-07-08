export function validateHashInput(input) {
	if (!input) {
		return {
			success: false,
			error: "Please enter some text to hash-generator-generator.",
		};
	}

	return {
		success: true,
		value: input,
	};
}