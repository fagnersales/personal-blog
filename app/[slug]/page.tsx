"use client";

import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import Link from "next/link";
import { useParams } from "next/navigation";
import PostContent from "@/components/PostContent";

export default function PostPage() {
  const params = useParams();
  const slug = params.slug as string;
  const post = useQuery(api.posts.getBySlug, { slug });

  if (post === undefined) {
    return (
      <div className="min-h-screen">
        <div className="max-w-6xl mx-auto px-6 pt-16">
          <div className="h-[3px] bg-foreground mb-12" />
          <p className="text-4xl font-black uppercase tracking-tight text-muted/30">
            Loading...
          </p>
        </div>
      </div>
    );
  }

  if (post === null) {
    return (
      <div className="min-h-screen">
        <div className="max-w-6xl mx-auto px-6 pt-16">
          <div className="h-[3px] bg-foreground mb-12" />
          <Link
            href="/"
            className="text-xs font-mono text-muted/40 hover:text-foreground transition-colors tracking-[0.3em] uppercase"
          >
            &larr; Back
          </Link>
          <p className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-muted/20 mt-8">
            Not Found
          </p>
          <div className="h-[3px] bg-foreground mt-12" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero header */}
      <header className="max-w-6xl mx-auto px-6 pt-16 pb-0">
        {/* Top rule */}
        <div className="h-[3px] bg-foreground mb-8" />

        {/* Back link */}
        <Link
          href="/"
          className="inline-block text-xs font-mono text-muted/40 hover:text-foreground transition-colors tracking-[0.3em] uppercase mb-10"
        >
          &larr; Back
        </Link>

        {/* Title — massive */}
        <div className="flex items-start gap-6 md:gap-10">
          {/* Index marker */}
          <div className="shrink-0 hidden md:block">
            <span className="text-7xl lg:text-8xl font-black text-[#ffffff08] leading-none select-none">
              //
            </span>
          </div>

          <div className="flex-1">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.95] text-foreground">
              {post.title}
            </h1>

            {/* Meta row */}
            <div className="mt-6 flex items-center gap-4">
              <time className="text-xs font-mono text-muted/40 tabular-nums tracking-wider">
                {formatDateBrutal(post.publishedAt)}
              </time>
              <div className="h-px flex-1 bg-border/30 max-w-48" />
              <span className="text-xs font-mono text-muted/20 tracking-wider">
                /{slug}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom rule */}
        <div className="h-[3px] bg-foreground mt-10" />
      </header>

      {/* Post body — wide */}
      <main className="max-w-4xl mx-auto px-6 pt-12">
        <div className="brutalist-prose">
          <PostContent content={post.content} />
        </div>
      </main>

      {/* End rule */}
      <div className="max-w-6xl mx-auto px-6 mt-16">
        <div className="h-[3px] bg-foreground" />
      </div>

      <Footer />
    </div>
  );
}

function Footer() {
  return (
    <footer className="max-w-6xl mx-auto px-6 py-12 mt-4">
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
