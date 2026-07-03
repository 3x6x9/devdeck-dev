import { z } from "zod";

export const qrCodeSchema = z
	.string()
	.min(1, "Input is required.")
	.max(1000, "Maximum 1000 characters allowed.");
