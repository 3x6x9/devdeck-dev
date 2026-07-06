export function formatJson(data, indent = 2) {
	return JSON.stringify(data, null, indent);
}

export function minifyJson(data) {
	return JSON.stringify(data);
}
