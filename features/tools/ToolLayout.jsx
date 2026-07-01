export default function ToolLayout({
									   title,
									   description,
									   children,
								   }) {
	return (
		<main className="min-h-screen bg-zinc-950 text-white">
			<div className="mx-auto max-w-3xl px-6 py-16">

				{/* Header */}
				<header className="mb-10">
					<h1 className="text-3xl font-semibold">
						{title}
					</h1>

					{description && (
						<p className="mt-2 text-sm text-zinc-400">
							{description}
						</p>
					)}
				</header>

				{/* Content */}
				<div>
					{children}
				</div>

			</div>
		</main>
	);
}