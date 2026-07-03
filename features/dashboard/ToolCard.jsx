import Link from "next/link";
import { cn } from "../../lib/utils";

export default function ToolCard({ tool }) {
	const isAvailable = tool.status === "available";
	const ACCENT_GLOW_CLASSES = {
			emerald: "bg-emerald-400/30 dark:bg-emerald-500",
			cyan: "bg-cyan-400/30 dark:bg-cyan-500",
		};
	return (
		<Link
			aria-disabled={!isAvailable}
			tabIndex={isAvailable ? undefined : -1}
			href={isAvailable ? tool.href : "#"}
				className={cn(
						"group relative rounded-xl border transition-all p-5 hover:-translate-y-0.5\n" +
					"\n" +
					"    /* LIGHT MODE (default) */\n" +
					"    bg-white border-zinc-200 hover:border-zinc-300\n" +
					"    hover:shadow-md hover:shadow-black/5\n" +
					"\n" +
					"    /* DARK MODE */\n" +
					"    dark:bg-zinc-900/40 dark:border-zinc-800\n" +
					"    dark:hover:bg-zinc-900\n" +
					"    dark:hover:shadow-lg dark:hover:shadow-black/40",
					!isAvailable && "pointer-events-none opacity-60"
				)}
		>
			{/* Accent glow */}
			<div
				className={`
    absolute inset-0 rounded-xl blur-xl transition-opacity
    opacity-0 group-hover:opacity-100
    dark:opacity-0 dark:group-hover:opacity-20

   ${ACCENT_GLOW_CLASSES[tool.accent] ?? "bg-zinc-300/40 dark:bg-zinc-500"}
  `}
			/>

			<div className="relative">
				<div className="flex items-center gap-2">
					{tool.icon && (
						<tool.icon className="h-5 w-5 text-foreground" />
					)}

					<h3 className="font-medium">{tool.title}</h3>
				</div>

				<p className="mt-2 text-sm text-foreground">
					{tool.description}
				</p>

				<div className="mt-4 text-sm text-foreground transition-all group-hover:text-foreground">
					Open tool →
				</div>
			</div>
		</Link>
	);
}