import QrCodeGenerator from "@/features/tools/qr-code/QrCodeGenerator";

export const metadata = {
	title: "QR Code Generator",
	description:
		"Generate QR codes instantly from text or URLs.",
};

export default function Page() {
	return <QrCodeGenerator />;
}
