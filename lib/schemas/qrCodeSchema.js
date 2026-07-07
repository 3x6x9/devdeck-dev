import { z } from "zod";
import { INPUT_LIMITS } from "@/lib/constants";

export const qrCodeSchema = z
	.string()
	.min(1, { error: "Input is required." })
	.max(INPUT_LIMITS.QR_CODE, { error: `Maximum ${INPUT_LIMITS.QR_CODE} characters allowed.` });
