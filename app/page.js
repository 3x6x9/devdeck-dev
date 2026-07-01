import Link from "next/link";
import { tools } from "@/data/tools";

export default function HomePage() {
  const featuredTools = tools.filter((t) => t.featured);

  return (
      <main className="min-h-screen bg-zinc-950 text-white">
        <div className="mx-auto max-w-6xl px-6 py-16">

          {/* Header */}
          <header className="mb-12">
            <h1 className="text-4xl font-semibold tracking-tight">
              DevDeck
            </h1>

            <p className="mt-2 text-zinc-400">
              Modern developer utilities. Fast, private, and free.
            </p>
          </header>

          {/* Featured */}
          <section className="mb-10">
            <h2 className="mb-4 text-sm uppercase tracking-widest text-zinc-500">
              Featured
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              {featuredTools.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </section>

          {/* All tools */}
          <section>
            <h2 className="mb-4 text-sm uppercase tracking-widest text-zinc-500">
              Tools
            </h2>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {tools.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </section>
        </div>
      </main>
  );
}

/**
 * Tool Card Component (local for now)
 * We will move this into /features/dashboard later
 */
function ToolCard({ tool }) {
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

        {/* Content */}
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

          {/* Hover CTA */}
          <div className="mt-4 text-sm text-zinc-500 transition-all group-hover:text-zinc-300">
            Open tool →
          </div>
        </div>
      </Link>
  );
}