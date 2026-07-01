// data/tools.js

import { QrCode, Clock3 } from "lucide-react";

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

		tags: ["qr", "encode", "utility", "generator"],
	},

	{
		id: "unix-time",

		title: "Unix Time Converter",
		description: "Convert Unix timestamps to readable local time.",

		href: "/tools/unix-time",

		status: "coming-soon",

		category: "Time",

		icon: Clock3,

		accent: "cyan",

		featured: false,

		tags: ["time", "unix", "date"],
	},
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