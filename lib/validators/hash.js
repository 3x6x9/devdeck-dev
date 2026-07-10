import { INPUT_LIMITS } from "@/lib/constants";

export function validateHashInput(input) {
	if (!input) {
		return {
			success: false,
			error: "Please enter some text to hash."
		};
	}

	if (input.length > INPUT_LIMITS.DEFAULT) {
		return {
			success: false,
			error: `Input cannot exceed ${INPUT_LIMITS.DEFAULT.toLocaleString()} characters.`
		};
	}

	return {
		success: true,
		value: input
	};
}