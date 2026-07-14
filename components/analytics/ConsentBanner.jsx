"use client";

import { useConsent } from "@/hooks/useConsent";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function ConsentBanner() {
	const {
		loaded,
		consent,
		accept,
		reject,
	} = useConsent();

	if (!loaded) {
		return null;
	}

	if (consent) {
		return null;
	}

	return (
		<div className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
			<Card className="max-w-xl shadow-lg">
				<CardContent className="space-y-4 p-6">
					<div className="space-y-2">
						<h2 className="font-semibold">
							Privacy-friendly analytics
						</h2>

						<p className="text-sm text-muted-foreground">
							DevDeck uses privacy-friendly, anonymized analytics to
							understand which tools are used most often. No advertising
							cookies or personal profiles are created.
						</p>
					</div>

					<div className="flex justify-end gap-2">
						<Button
							variant="outline"
							onClick={reject}
						>
							Decline
						</Button>

						<Button onClick={accept}>
							Accept
						</Button>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}