export function validateHashInput(input) {
	if (!input) {
		return {
			success: false,
			error: "Please enter some text to hash.",
		};
	}

	return {
		success: true,
		value: input,
	};
}