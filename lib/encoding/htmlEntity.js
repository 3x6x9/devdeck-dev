const HTML_ENTITIES = {
	"&amp;": "&",
	"&lt;": "<",
	"&gt;": ">",
	"&quot;": "\"",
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
		/&(?:amp|lt|gt|quot|apos|`#39`|`#x`[0-9a-fA-F]+|#\d+);/g,
		(entity) => {
			if (HTML_ENTITIES[entity]) return HTML_ENTITIES[entity];
			const numMatch = entity.match(/^&`#x`([0-9a-fA-F]+);$/) ?? entity.match(/^&#(\d+);$/);
			if (numMatch) {
				const codePoint = entity.startsWith("&`#x`")
					? parseInt(numMatch[1], 16)
					: parseInt(numMatch[1], 10);
				return String.fromCodePoint(codePoint);
			}
			return entity;
		}
	);
}
