import { tools, getFeaturedTools } from "@/data/tools";
import ToolCard from "@/features/dashboard/ToolCard";
import ThemeToggle from "@/components/theme-toggle";

export default function HomePage() {
  const featuredTools = getFeaturedTools();

  return (
      <main className="min-h-screen bg-background text-foreground">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <ThemeToggle />
          {/* Header */}
          <header className="mb-12">
            <h1 className="text-5xl font-semibold tracking-tight">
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