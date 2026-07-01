"use client";

import { useState } from "react";
import QRCode from "qrcode";
import { z } from "zod";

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
			setError("Input must be between 1 and 1000 characters.");
			return;
		}

		try {
			setLoading(true);

			const dataUrl = await QRCode.toDataURL(result.data, {
				width: 300,
				margin: 2,
			});

			setQr(dataUrl);
		} catch (err) {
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

	return (
		<main className="min-h-screen bg-zinc-950 text-white">
			<div className="mx-auto max-w-2xl px-6 py-16">

				{/* Header */}
				<div className="mb-10">
					<h1 className="text-3xl font-semibold">
						QR Code Generator
					</h1>
					<p className="mt-2 text-sm text-zinc-400">
						Generate QR codes instantly from text or URLs.
					</p>
				</div>

				{/* Input */}
				<div className="space-y-4">
          <textarea
			  value={input}
	          onChange={(e) => setInput(e.target.value)}
	          placeholder="Enter text or URL..."
	          className="w-full rounded-xl border border-zinc-800 bg-zinc-900 p-4 text-sm outline-none focus:border-zinc-600"
	          rows={4}
		  />

					{error && (
						<p className="text-sm text-red-400">
							{error}
						</p>
					)}

					<button
						onClick={generateQR}
						disabled={loading}
						className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-zinc-200 disabled:opacity-50"
					>
						{loading ? "Generating..." : "Generate QR Code"}
					</button>
				</div>

				{/* Output */}
				{qr && (
					<div className="mt-10 space-y-4">
						<div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6 flex justify-center">
							<img src={qr} alt="QR Code" />
						</div>

						<button
							onClick={download}
							className="rounded-xl border border-zinc-800 px-4 py-2 text-sm hover:bg-zinc-900"
						>
							Download PNG
						</button>
					</div>
				)}
			</div>
		</main>
	);
}