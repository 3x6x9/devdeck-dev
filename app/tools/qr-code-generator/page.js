import QrCodeGenerator from "@/features/tools/qr-code-generator/QrCodeGenerator";

export const metadata = {
	title: "QR Code Generator",
	description:
		"Generate QR codes from text, URLs, or Wi-Fi credentials.",
};

export default function Page() {
	return <QrCodeGenerator />;
}
