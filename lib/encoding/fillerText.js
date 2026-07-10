// lib/encoding/fillerText.js

const WORDS = [
	"component",
	"system",
	"module",
	"interface",
	"function",
	"runtime",
	"service",
	"request",
	"response",
	"state",
	"logic",
	"structure",
	"platform",
	"developer",
	"workflow",
	"configuration",
	"framework",
	"utility",
	"pipeline",
	"database",
	"network",
	"application",
	"feature",
	"integration",
	"deployment",
	"environment",
	"architecture",
	"repository",
	"package",
	"library",
	"template",
	"process",
	"engine",
	"resource",
	"handler",
	"controller",
	"context",
	"element",
	"layout",
	"interface",
	"pattern",
	"solution",
	"workflow",
	"development",
	"testing",
	"optimization"
];

function getRandomWord() {
	return WORDS[Math.floor(Math.random() * WORDS.length)];
}

function generateWords(amount) {
	return Array.from({ length: amount }, getRandomWord).join(" ");
}

function capitalize(text) {
	return text.charAt(0).toUpperCase() + text.slice(1);
}

function generateSentence(wordCount) {
	const sentence = generateWords(wordCount);

	return `${capitalize(sentence)}.`;
}

function generateSentences(amount) {
	return Array.from(
		{ length: amount },
		() => generateSentence(randomBetween(8, 14))
	).join(" ");
}

function generateParagraphs(amount) {
	return Array.from(
		{ length: amount },
		() => generateSentences(randomBetween(3, 6))
	).join("\n\n");
}

function randomBetween(min, max) {
	return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateFillerText({
									   type = "words",
									   amount = 50
								   }) {
	switch (type) {
		case "sentences":
			return generateSentences(amount);

		case "paragraphs":
			return generateParagraphs(amount);

		case "words":
		default:
			return generateWords(amount);
	}
}