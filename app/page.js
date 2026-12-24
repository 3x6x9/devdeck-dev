import { tools, getFeaturedTools } from "@/data/tools";
import ToolCard from "@/features/dashboard/ToolCard";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { SiGithub } from "@icons-pack/react-simple-icons";

export default function HomePage() {
  const featuredTools = getFeaturedTools();

  return (
      <main className="min-h-screen bg-background text-foreground">
        <div className="mx-auto max-w-6xl px-6 py-16">
          {/* Header */}
          <header className="mb-12">
            <div className="flex items-center justify-between">
              <h1 className="text-5xl font-semibold tracking-tight">
                DevDeck
              </h1>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon">
                  <a
                    href="https://github.com/3x6x9/devdeck-dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View DevDeck on GitHub"
                    title="View DevDeck on GitHub"
                  >
                    <SiGithub size={20} aria-hidden="true" />
                  </a>
                </Button>
                <ThemeToggle />
              </div>
            </div>

            <p className="mt-2 text-muted-foreground">
              Modern developer utilities. Fast, private, and free.
            </p>
          </header>

          {/* Featured */}
          <section className="mb-10">
            <h2 className="mb-4 text-sm uppercase tracking-widest text-muted-foreground">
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
            <h2 className="mb-4 text-sm uppercase tracking-widest text-muted-foreground">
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