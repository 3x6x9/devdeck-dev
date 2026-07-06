export function parseJson(input) {
	try {
		return {
			success: true,
			data: JSON.parse(input),
			error: null,
		};
	} catch (error) {
		return {
			success: false,
			data: null,
			error: error.message,
		};
	}
}
