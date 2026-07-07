// data/tools.js

import { QrCode, Clock3, CodeXml, Binary, Braces, KeyRound } from "lucide-react";

/**
 * DevDeck Tool Registry
 * Single source of truth for all tools in the application
 */

export const tools = [
	{
		id: "qr-code",

		title: "QR Code Generator",
		description: "Generate QR codes instantly from text or URLs.",

		href: "/tools/qr-code",

		status: "available", // available | coming-soon | planned

		category: "Encoding",

		icon: QrCode,

		accent: "emerald",

		featured: true,

		tags: ["qr", "encode", "utility", "generator"]
	},

	{
		id: "unix-time",

		title: "Unix Time Converter",
		description: "Convert Unix timestamps to readable local time.",

		href: "/tools/unix-time",

		status: "available",

		category: "Time",

		icon: Clock3,

		accent: "cyan",

		featured: false,

		tags: ["time", "unix", "date"]
	},
	{
		id: "url-encoder",
		title: "URL Encoder",
		description: "Encode and decode URLs safely.",
		href: "/tools/url-encoder",
		status: "available",
		category: "Encoding",
		icon: CodeXml,
		accent: "slate",
		featured: false,
		tags: ["url", "encode", "decode", "uri"]
	},
	{
		id: "base64",
		title: "Base64 Encoder",
		description: "Encode and decode Base64 strings.",
		href: "/tools/base64",
		status: "available",
		category: "Encoding",
		accent: "orange",
		icon: Binary,
		tags: [
			"base64",
			"encode",
			"decode",
			"text"
		],
		featured: true
	},
	{
		id: "json-formatter",
		title: "JSON Formatter",
		description: "Format, validate and minify JSON.",
		href: "/tools/json-formatter",
		category: "Developer Utilities",
		accent: "red",
		featured: true,
		tags: ["json", "formatter", "validator"],
		icon: Braces,
		status: "available"
	},
	{
		id: "jwt-decoder",
		title: "JWT Decoder",
		description: "Decode JWT headers and payloads instantly.",
		href: "/tools/jwt-decoder",
		category: "Encoding",
		accent: "purple",
		featured: false,
		tags: ["jwt", "token", "json", "auth"],
		icon: KeyRound,
		status: "available"
	}
];

/**
 * Helper: get featured tools for homepage
 */
export function getFeaturedTools() {
	return tools.filter((tool) => tool.featured);
}

/**
 * Helper: get tool by id (used for dynamic pages later)
 */
export function getToolById(id) {
	return tools.find((tool) => tool.id === id);
}

/**
 * Helper: get tools by status
 */
export function getToolsByStatus(status) {
	return tools.filter((tool) => tool.status === status);
}