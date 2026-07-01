"use client";

import { useState } from "react";
import QRCode from "qrcode";
import { z } from "zod";

import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const schema = z.string().min(1).max(1000);

export default function QRCodeToolPage() {
	const [input, setInput] = useState("");
	const [qr, setQr] = useState(null);
	const [error, setError] = useState(null);
	const [loading, setLoading] = useState(false);

	async function generateQR() {
		setError(null);

		const result = schema.safeParse(input);

		if (!result.success) {
			setError("Please enter between 1 and 1000 characters.");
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
		a.click();
	}

	function clearAll() {
		setInput("");
		setQr(null);
		setError(null);
	}

	return (
		<main className="min-h-screen bg-zinc-950 text-white">
			<div className="mx-auto max-w-3xl px-6 py-16">

				{/* Header */}
				<div className="mb-10">
					<h1 className="text-3xl font-semibold">
						QR Code Generator
					</h1>
					<p className="mt-2 text-sm text-zinc-400">
						Generate QR codes instantly from text or URLs.
					</p>
				</div>

				{/* Input Card */}
				<Card className="p-5 bg-zinc-900/40 border-zinc-800">
					<div className="space-y-4">

						<Textarea
							value={input}
							onChange={(e) => setInput(e.target.value)}
							placeholder="Enter text or URL..."
							className="min-h-[120px] bg-zinc-900 border-zinc-800 text-white"
						/>

						{error && (
							<p className="text-sm text-red-400">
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

					</div>
				</Card>

				{/* Output */}
				{qr && (
					<Card className="mt-8 p-8 bg-zinc-900/40 border-zinc-800 flex flex-col items-center gap-6">

						<div className="rounded-xl bg-white p-4">
							<img src={qr} alt="QR Code" className="h-64 w-64" />
						</div>

						<div className="flex gap-2">
							<Button onClick={download}>
								Download PNG
							</Button>
						</div>

					</Card>
				)}
			</div>
		</main>
	);
}