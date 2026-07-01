import Link from "next/link";

export default function ToolCard({ tool }) {
	return (
		<Link
			href={tool.href}
			className="
        group relative rounded-xl border border-zinc-800
        bg-zinc-900/40 p-5 transition-all
        hover:border-zinc-600 hover:bg-zinc-900
        hover:shadow-lg hover:shadow-black/40
      "
		>
			{/* Accent glow */}
			<div
				className={`
          absolute inset-0 rounded-xl opacity-0 blur-xl transition-opacity
          group-hover:opacity-20
          ${
					tool.accent === "emerald"
						? "bg-emerald-500"
						: tool.accent === "cyan"
							? "bg-cyan-500"
							: "bg-zinc-500"
				}
        `}
			/>

			<div className="relative">
				<div className="flex items-center gap-2">
					{tool.icon && (
						<tool.icon className="h-5 w-5 text-zinc-400" />
					)}

					<h3 className="font-medium">{tool.title}</h3>
				</div>

				<p className="mt-2 text-sm text-zinc-400">
					{tool.description}
				</p>

				<div className="mt-4 text-sm text-zinc-500 transition-all group-hover:text-zinc-300">
					Open tool →
				</div>
			</div>
		</Link>
	);
}