import Link from "next/link";
import { cn } from "@/lib/utils";

const ACCENT_GLOW_CLASSES = {
	emerald: "bg-emerald-400/30 dark:bg-emerald-500",
	cyan: "bg-cyan-400/30 dark:bg-cyan-500",
	olive: "bg-olive-400/30 dark:bg-olive-500",
	orange: "bg-orange-400/30 dark:bg-orange-500",
	red: "bg-red-400/30 dark:bg-red-500",
	purple: "bg-purple-400/30 dark:bg-purple-500",
	yellow: "bg-yellow-400/30 dark:bg-yellow-500",
	pink: "bg-pink-400/30 dark:bg-pink-500",
	lime: "bg-lime-400/30 dark:bg-lime-500",
	blue: "bg-blue-400/30 dark:bg-blue-500",
	mauve: "bg-mauve-400/30 dark:bg-mauve-500",
	fuchsia: "bg-fuchsia-400/30 dark:bg-fuchsia-500",
	stone: "bg-stone-400/30 dark:bg-stone-500",
};

export default function ToolCard({ tool }) {
	const isAvailable = tool.status === "available";
	const Wrapper = isAvailable ? Link : "div";
	const wrapperProps = isAvailable
		? { href: tool.href }
		: { "aria-disabled": true };

	return (
		<Wrapper
			{...wrapperProps}
			className={cn(
				"group relative rounded-xl border transition-all p-5 hover:-translate-y-0.5",
				// LIGHT MODE (default)
				"bg-white border-zinc-200 hover:border-zinc-300 hover:shadow-md hover:shadow-black/5",
				// DARK MODE
				"dark:bg-zinc-900/40 dark:border-zinc-800 dark:hover:bg-zinc-900 dark:hover:shadow-lg dark:hover:shadow-black/40",
				!isAvailable && "pointer-events-none opacity-60"
			)}
			{...(!isAvailable && { role: "button", tabIndex: -1 })}
		>
			{/* Accent glow */}
			<div
				className={cn("absolute inset-0 rounded-xl blur-xl transition-opacity",
					"opacity-0 group-hover:opacity-100 dark:opacity-0 dark:group-hover:opacity-20",
					ACCENT_GLOW_CLASSES[tool.accent] ?? "bg-zinc-300/40 dark:bg-zinc-500")}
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
					{isAvailable ? "Open tool →" : "Coming soon"}
				</div>
			</div>
		</Wrapper>
	);
}