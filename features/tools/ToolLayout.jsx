import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ToolLayout({
									   title,
									   description,
									   category,
									   children
								   }) {
	return (
		<main className="min-h-screen bg-background text-foreground">
			<div className="mx-auto max-w-3xl px-6 py-16">
				{/* Back navigation */}
				<div className="mb-8">
					<Link
						href="/"
						className="inline-flex items-center gap-2 text-sm text-muted-foreground dark:hover:text-white hover:text-black transition"
					>
						<ArrowLeft className="h-4 w-4" />
						Back to dashboard
					</Link>
				</div>

				{/* Header */}
				<header className="mb-10">
					{category && (
						<p className="mb-2 text-xs uppercase tracking-widest text-muted-foreground">
							{category}
						</p>
					)}

					<h1 className="text-3xl font-semibold">
						{title}
					</h1>

					{description && (
						<p className="mt-2 text-sm text-muted-foreground">
							{description}
						</p>
					)}
				</header>

				{/* Content */}
				<div className="space-y-6">
					{children}
				</div>

			</div>
		</main>
	);
}
