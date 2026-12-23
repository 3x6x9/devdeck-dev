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
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { createWifiQrPayload } from "@/lib/encoding/wifiQr";

export default function QrCodeGenerator() {
	const [mode, setMode] = useState("text");
	const [input, setInput] = useState("");
	const [ssid, setSsid] = useState("");
	const [password, setPassword] = useState("");
	const [security, setSecurity] = useState("WPA");
	const [hidden, setHidden] = useState(false);
	const [qr, setQr] = useState(null);
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);
	const generationId = useRef(0);

	function resetGeneratedQr() {
		generationId.current += 1;
		setQr(null);
		setError("");
		setLoading(false);
	}

	function updateWifiField(setter, value) {
		resetGeneratedQr();
		setter(value);
	}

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

		let qrInput = input;

		if (mode === "wifi") {
			if (!ssid.trim()) {
				setError("Network name (SSID) is required.");
				return;
			}

			if (security !== "nopass" && !password) {
				setError("Password is required for this security type.");
				return;
			}

			if (
				security === "WPA" &&
				!(password.length >= 8 && password.length <= 63) &&
				!(password.length === 64 && /^[\da-f]+$/i.test(password))
			) {
				setError("WPA passwords must be 8–63 characters, or 64 hexadecimal characters.");
				return;
			}

			if (
				security === "WEP" &&
				![5, 13].includes(password.length) &&
				!([10, 26].includes(password.length) && /^[\da-f]+$/i.test(password))
			) {
				setError("WEP passwords must be 5 or 13 characters, or 10 or 26 hexadecimal characters.");
				return;
			}

			qrInput = createWifiQrPayload({ ssid, password, security, hidden });
		}

		const result = qrCodeSchema.safeParse(qrInput);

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
		resetGeneratedQr();
		setMode("text");
		setInput("");
		setSsid("");
		setPassword("");
		setSecurity("WPA");
		setHidden(false);
	}

	return (
		<ToolLayout
			title="QR Code Generator"
			description="Generate QR codes from text, URLs, or Wi-Fi credentials."
			category="Encoding"
		>
			{/* INPUT */}
			<Card className="p-5 space-y-4">
				<div className="space-y-2">
					<div>
						<label htmlFor="qr-code-mode" className="text-sm font-medium text-muted-foreground">
							QR code type
						</label>
					</div>
					<Select
						value={mode}
						onValueChange={(value) => {
							resetGeneratedQr();
							setMode(value);
						}}
					>
						<SelectTrigger id="qr-code-mode" className="w-full">
							<SelectValue />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="text">Text or URL</SelectItem>
							<SelectItem value="wifi">Wi-Fi network</SelectItem>
						</SelectContent>
					</Select>
				</div>

				{mode === "text" ? (
					<ToolInput
						value={input}
						onChange={(value) => {
							resetGeneratedQr();
							setInput(value);
						}}
						onKeyDown={handleKeyDown}
						placeholder="Enter text or URL..."
						maxLength={INPUT_LIMITS.QR_CODE}
					/>
				) : (
					<div className="space-y-4">
						<div className="space-y-2">
							<div>
								<label htmlFor="wifi-ssid" className="text-sm font-medium text-muted-foreground">
									Network name (SSID)
								</label>
							</div>
							<Input
								id="wifi-ssid"
								value={ssid}
								onChange={(e) => updateWifiField(setSsid, e.target.value)}
								onKeyDown={handleKeyDown}
								maxLength={INPUT_LIMITS.QR_CODE}
								placeholder="Enter your Wi-Fi network name"
							/>
						</div>

						<div className="space-y-2">
							<div>
								<label htmlFor="wifi-security" className="text-sm font-medium text-muted-foreground">
									Security
								</label>
							</div>
							<Select
								value={security}
								onValueChange={(value) => updateWifiField(setSecurity, value)}
							>
								<SelectTrigger id="wifi-security" className="w-full">
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="WPA">WPA / WPA2 / WPA3</SelectItem>
									<SelectItem value="WEP">WEP</SelectItem>
									<SelectItem value="nopass">None (open network)</SelectItem>
								</SelectContent>
							</Select>
						</div>

						{security !== "nopass" && (
							<div className="space-y-2">
								<div>
									<label htmlFor="wifi-password" className="text-sm font-medium text-muted-foreground">
										Password
									</label>
								</div>
								<Input
									id="wifi-password"
									type="password"
									value={password}
									onChange={(e) => updateWifiField(setPassword, e.target.value)}
									onKeyDown={handleKeyDown}
									maxLength={INPUT_LIMITS.QR_CODE}
									placeholder="Enter your Wi-Fi password"
								/>
							</div>
						)}

						<label htmlFor="wifi-hidden" className="flex items-center gap-2 text-sm">
							<Checkbox
								id="wifi-hidden"
								checked={hidden}
								onCheckedChange={(checked) => updateWifiField(setHidden, checked === true)}
							/>
							Hidden network
						</label>
					</div>
				)}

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