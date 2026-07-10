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
		/&(?:amp|lt|gt|quot|apos|#(?:x|X)[0-9a-fA-F]+|#\d+);/g,
		(entity) => {
			if (HTML_ENTITIES[entity]) return HTML_ENTITIES[entity];
			const hexMatch = entity.match(/^&`#x`([0-9a-fA-F]+);$/i);
			const decimalMatch = entity.match(/^&#(\d+);$/);
			const numMatch = hexMatch ?? decimalMatch;
			if (numMatch) {
				const codePoint = hexMatch
					? parseInt(hexMatch[1], 16)
					: parseInt(decimalMatch[1], 10);
				return codePoint <= 0x10ffff
					? String.fromCodePoint(codePoint)
					: entity;
			}
			return entity;
		}
	);
}
