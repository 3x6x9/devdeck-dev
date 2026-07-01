import Link from "next/link";

export default function ToolCard({ tool }) {
	return (
		<Link
			href={tool.href}
			className="
    group relative rounded-xl border transition-all p-5 hover:-translate-y-0.5

    /* LIGHT MODE (default) */
    bg-white border-zinc-200 hover:border-zinc-300
    hover:shadow-md hover:shadow-black/5

    /* DARK MODE */
    dark:bg-zinc-900/40 dark:border-zinc-800
    dark:hover:bg-zinc-900
    dark:hover:shadow-lg dark:hover:shadow-black/40
  "
		>
			{/* Accent glow */}
			<div
				className={`
    absolute inset-0 rounded-xl blur-xl transition-opacity
    opacity-0 group-hover:opacity-100
    dark:opacity-0 dark:group-hover:opacity-20

    ${
					tool.accent === "emerald"
						? "bg-emerald-400/30 dark:bg-emerald-500"
						: tool.accent === "cyan"
							? "bg-cyan-400/30 dark:bg-cyan-500"
							: "bg-zinc-300/40 dark:bg-zinc-500"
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