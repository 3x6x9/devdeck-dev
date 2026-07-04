"use client";

import { useState } from "react";
import QRCode from "qrcode";
import Image from "next/image";

import ToolLayout from "@/features/tools/ToolLayout";
import { qrCodeSchema } from "@/lib/schemas/qrCodeSchema";

import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { INPUT_LIMITS } from "@/lib/constants";

export default function QrCodeGenerator() {
	const [input, setInput] = useState("");
	const [qr, setQr] = useState(null);
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);

	async function generateQR() {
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
				margin: 2,
			});

			setQr(dataUrl);
		} catch {
			setError("Failed to generate QR code.");
		} finally {
			setLoading(false);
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
		setInput("");
		setQr(null);
		setError("");
	}

	return (
		<ToolLayout
			title="QR Code Generator"
			description="Generate QR codes instantly from text or URLs."
			category="Encoding"
		>
			{/* INPUT */}
			<Card className="p-5 space-y-4">
				<div className="space-y-2">
					<Textarea
						value={input}
						onChange={(e) => setInput(e.target.value)}
						placeholder="Enter text or URL..."
						className="min-h-[120px]"
						maxLength={INPUT_LIMITS.QR_CODE}
					/>
					<div className="flex justify-end text-xs text-muted-foreground">
						<span>
    {input.length.toLocaleString()} /{" "}
							{INPUT_LIMITS.QR_CODE.toLocaleString()}
  </span>
					</div>
				</div>


				{error && (
					<p className="text-sm text-red-500">
						{error}
					</p>
				)}

				<div className="flex gap-2">
					<Button onClick={generateQR} disabled={loading}>
						{loading ? "Generating..." : "Generate"}
					</Button>

					<Button
						variant="secondary"
						onClick={clearAll}
						disabled={loading}
					>
						Clear
					</Button>
				</div>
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