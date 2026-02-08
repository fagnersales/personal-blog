"use client";

import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { Id } from "../convex/_generated/dataModel";
import Link from "next/link";

type PostSummary = {
  _id: Id<"posts">;
  title: string;
  slug: string;
  publishedAt: number;
};

export default function Home() {
  const posts = useQuery(api.posts.list);

  return (
    <div className="min-h-screen">
      {/* Header — massive type */}
      <header className="px-6 pt-16 pb-8 max-w-6xl mx-auto">
        <div className="flex items-start justify-between">
          <div>
            <Link href="/" className="group">
              <h1 className="text-7xl md:text-[8rem] lg:text-[10rem] font-black leading-[0.85] tracking-tighter text-foreground uppercase">
                Fag
                <br />
                ner
              </h1>
            </Link>
          </div>
          <div className="text-right mt-2">
            <p className="text-muted text-xs font-mono tracking-wider uppercase max-w-[200px] text-right leading-relaxed">
              thoughts on dev,
              <br />
              AI, and building
              <br />
              things.
            </p>
          </div>
        </div>
        <div className="mt-8 h-[3px] bg-foreground" />
      </header>

      {/* Posts — brutal stack */}
      <main className="max-w-6xl mx-auto px-6">
        {posts === undefined ? (
          <div className="py-20 border-b-[3px] border-foreground">
            <p className="text-4xl font-black uppercase tracking-tight text-muted/30">
              Loading...
            </p>
          </div>
        ) : posts.length === 0 ? (
          <div className="py-20 border-b-[3px] border-foreground">
            <p className="text-4xl font-black uppercase tracking-tight text-muted/30">
              Nothing here yet.
            </p>
          </div>
        ) : (
          <div>
            {posts.map((post: PostSummary, i: number) => (
              <Link
                key={post._id}
                href={`/${post.slug}`}
                className="group block border-b border-border hover:border-foreground transition-colors"
              >
                <article className="py-6 md:py-8 flex items-start gap-4 md:gap-8">
                  {/* Giant index number */}
                  <div className="shrink-0 w-16 md:w-24">
                    <span className="text-4xl md:text-6xl font-black text-[#ffffff08] group-hover:text-[#ffffff15] transition-colors tabular-nums leading-none">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Post content */}
                  <div className="flex-1 min-w-0">
                    <h2 className="text-2xl md:text-4xl lg:text-5xl font-black uppercase tracking-tight leading-[1.0] text-foreground group-hover:text-muted transition-colors duration-200">
                      {post.title}
                    </h2>
                    <div className="mt-3 flex items-center gap-4">
                      <time className="text-xs font-mono text-muted/40 tabular-nums tracking-wider">
                        {formatDateBrutal(post.publishedAt)}
                      </time>
                      <div className="h-px flex-1 bg-border/30 group-hover:bg-border transition-colors max-w-32" />
                      <span className="text-xs font-mono text-muted/30 group-hover:text-muted transition-colors tracking-[0.3em] uppercase">
                        Read
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
            {/* Final thick rule */}
            <div className="h-[3px] bg-foreground" />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

function Footer() {
  return (
    <footer className="max-w-6xl mx-auto px-6 py-12 mt-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <span className="text-xs font-mono text-muted/20 tracking-[0.3em] uppercase">
          &copy; {new Date().getFullYear()}
        </span>
        <div className="flex gap-6 text-xs font-mono tracking-[0.2em] uppercase text-muted/30">
          <a
            href="https://github.com/fagnerdev"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://twitter.com/fagnerdev"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            Twitter
          </a>
          <a
            href="https://sphoq.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            sphoq.com
          </a>
        </div>
      </div>
    </footer>
  );
}

function formatDateBrutal(timestamp: number): string {
  const d = new Date(timestamp);
  return `${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}.${d.getFullYear()}`;
}
