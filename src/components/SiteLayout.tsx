import { Link, Outlet } from "@tanstack/react-router";
import { ThemeToggle } from "./ThemeToggle";

const LUMA_URL = "https://luma.com/user/usr-j1Gi01ra0PUEzwd";
const DISCORD_URL = "https://discord.gg/bitdevsph";
const TWITTER_URL = "https://x.com/bitdevph";
const GITHUB_URL = "https://github.com/BitDevsPH/bitdevsph";

export function SiteLayout({ children }: { children?: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-mono">
      <header className="bg-nav">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
          <Link
            to="/"
            className="text-accent font-bold no-underline hover:no-underline text-2xl sm:text-3xl"
          >
            BitDevsPH
          </Link>
          <nav className="flex items-center gap-4 sm:gap-6 text-sm sm:text-base flex-wrap">
            <Link
              to="/about"
              className="text-foreground/60 hover:text-accent no-underline hover:no-underline"
            >
              About
            </Link>
            <a
              href={LUMA_URL}
              target="_blank"
              rel="noreferrer"
              className="text-foreground/60 hover:text-accent no-underline hover:no-underline"
            >
              Luma
            </a>
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noreferrer"
              className="text-foreground/60 hover:text-accent no-underline hover:no-underline"
            >
              Discord
            </a>
            <a
              href={TWITTER_URL}
              target="_blank"
              rel="noreferrer"
              className="text-foreground/60 hover:text-accent no-underline hover:no-underline"
            >
              Twitter
            </a>
            <ThemeToggle />
          </nav>
        </div>
        <div
          className="max-w-3xl mx-auto px-4 sm:px-6 text-foreground/40 overflow-hidden whitespace-nowrap select-none"
          aria-hidden="true"
        >
          {"=".repeat(200)}
        </div>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-6 text-sm sm:text-base leading-7">
        {children ?? <Outlet />}
      </main>

      <footer className="border-t-2 border-accent">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-0 text-xs">
          <a href={GITHUB_URL} target="_blank" rel="noreferrer">
            Source available on Github
          </a>
          <div className="flex gap-4">
            <Link to="/sponsors">Sponsors</Link>
            <a href="/api/rss">RSS Feed</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export { LUMA_URL, DISCORD_URL, TWITTER_URL, GITHUB_URL };
