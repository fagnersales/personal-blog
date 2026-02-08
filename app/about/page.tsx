import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen px-6 py-16 max-w-2xl mx-auto">
      <Link href="/" className="text-muted hover:text-foreground">
        ← back
      </Link>

      <header className="mt-8 mb-8">
        <h1 className="text-2xl font-semibold mb-2">About</h1>
      </header>

      <main className="prose">
        <p>
          Hey, I'm Fagner. I build things with code and occasionally write about it.
        </p>
        <p>
          Currently interested in AI, developer tools, and building products that people
          actually want to use.
        </p>
        <p>
          Find me on{" "}
          <a href="https://github.com/fagnerdev" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>{" "}
          or{" "}
          <a href="https://twitter.com/fagnerdev" target="_blank" rel="noopener noreferrer">
            Twitter
          </a>
          .
        </p>
      </main>

      <Footer />
    </div>
  );
}

function Footer() {
  return (
    <footer className="mt-16 pt-8 border-t border-border">
      <div className="flex gap-4 text-sm text-muted">
        <a
          href="https://github.com/fagnerdev"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground"
        >
          github
        </a>
        <span>·</span>
        <a
          href="https://twitter.com/fagnerdev"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground"
        >
          twitter
        </a>
        <span>·</span>
        <a
          href="https://sphoq.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground"
        >
          sphoq.com
        </a>
      </div>
    </footer>
  );
}
