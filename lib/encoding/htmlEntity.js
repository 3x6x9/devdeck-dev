const HTML_ENTITIES = {
	"&amp;": "&",
	"&lt;": "<",
	"&gt;": ">",
	"&quot;": '"',
	"&#39;": "'",
	"&apos;": "'"
};

export function encodeHtmlEntities(text) {
	return text
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&#39;");
}

export function decodeHtmlEntities(text) {
	return text.replace(
		/&(?:amp|lt|gt|quot|apos|#39);/g,
		(entity) => HTML_ENTITIES[entity] ?? entity
	);
}
