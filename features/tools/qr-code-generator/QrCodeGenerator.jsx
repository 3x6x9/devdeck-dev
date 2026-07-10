"use client";

import { useRef, useState } from "react";
import QRCode from "qrcode";
import Image from "next/image";

import ToolLayout from "@/features/tools/ToolLayout";
import { qrCodeSchema } from "@/lib/schemas/qrCodeSchema";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { INPUT_LIMITS } from "@/lib/constants";
import ToolError from "../shared/ToolError";
import ToolActions from "../shared/ToolActions";
import { Trash2 } from "lucide-react";
import ToolInput from "@/features/tools/shared/ToolInput";

export default function QrCodeGenerator() {
	const [input, setInput] = useState("");
	const [qr, setQr] = useState(null);
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);
	const generationId = useRef(0);

	const handleKeyDown = (e) => {
		if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
			e.preventDefault();
			generateQR();
		}

		if (e.key === "Escape") {
			clearAll();
		}
	};

	async function generateQR() {
		if (loading) return;
		const id = ++generationId.current;
		setError("");
		setQr(null);

		const result = qrCodeSchema.safeParse(input);

		if (!result.success) {
			setError(result.error.issues?.[0]?.message || "Invalid input.");
			return;
		}

		try {
			setLoading(true);

			const dataUrl = await QRCode.toDataURL(result.data, {
				width: 320,
				margin: 2
			});

			if (id === generationId.current) {
								setQr(dataUrl);
							}
		} catch (err) {
			if (id === generationId.current) {
								console.error("QR generation failed:", err);
								setError("Failed to generate QR code.");
							}
		} finally {
			if (id === generationId.current) {
								setLoading(false);
							}
		}
	}

	function download() {
		if (!qr) return;

		const a = document.createElement("a");
		a.href = qr;
		a.download = "devdeck-qr.png";
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
	}

	function clearAll() {
		generationId.current += 1;
		setInput("");
		setQr(null);
		setError("");
		setLoading(false);
	}

	return (
		<ToolLayout
			title="QR Code Generator"
			description="Generate QR codes instantly from text or URLs."
			category="Encoding"
		>
			{/* INPUT */}
			<Card className="p-5 space-y-4">
				<ToolInput
					value={input}
					onChange={(value) => {
						generationId.current += 1;
						setInput(value);
						setQr(null);
						setError("");
						setLoading(false);
					}}
					onKeyDown={handleKeyDown}
					placeholder="Enter text or URL..."
					maxLength={INPUT_LIMITS.QR_CODE}
				/>

				<ToolError error={error} />

				<ToolActions
					actions={[
						{
							label: loading ? "Generating..." : "Generate",
							onClick: generateQR,
							disabled: loading
						}, {
							label: "Clear",
							icon: Trash2,
							variant: "outline",
							onClick: clearAll
						}
					]}
				/>
			</Card>

			{/* OUTPUT */}
			{qr && (
				<Card className="mt-8 p-8 flex flex-col items-center gap-6">
					<div className="rounded-xl bg-white p-4">
						<Image
							src={qr}
							width={320}
							height={320}
							alt="QR Code"
							className="h-64 w-64"
							unoptimized={true}
						/>
					</div>

					<Button onClick={download}>
						Download PNG
					</Button>
				</Card>
			)}
		</ToolLayout>
	);
}