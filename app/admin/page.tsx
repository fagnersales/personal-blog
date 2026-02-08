"use client";

import { useState } from "react";
import { ConvexReactClient } from "convex/react";
import { useQuery, useMutation } from "convex/react";
import { ConvexProviderWithClerk } from "convex/react-clerk";
import { ClerkProvider, SignInButton, useAuth, useUser } from "@clerk/nextjs";
import { api } from "../../convex/_generated/api";
import { Id, Doc } from "../../convex/_generated/dataModel";
import Link from "next/link";
import TiptapEditor from "../../components/TiptapEditor";

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

type Post = Doc<"posts">;

export default function AdminPage() {
  return (
    <ClerkProvider>
      <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
        <AdminContent />
      </ConvexProviderWithClerk>
    </ClerkProvider>
  );
}

function AdminContent() {
  const { isSignedIn, isLoaded } = useUser();
  const posts = useQuery(api.posts.listAll);
  const createPost = useMutation(api.posts.create);
  const updatePost = useMutation(api.posts.update);
  const deletePost = useMutation(api.posts.remove);

  const [editingId, setEditingId] = useState<Id<"posts"> | null>(null);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState<"draft" | "published">("draft");

  if (!isLoaded) {
    return (
      <div className="min-h-screen px-6 py-16 max-w-2xl mx-auto">
        <p className="text-muted">Loading...</p>
      </div>
    );
  }

  if (!isSignedIn) {
    return (
      <div className="min-h-screen px-6 py-16 max-w-2xl mx-auto">
        <Link href="/" className="text-muted hover:text-foreground">
          ← back
        </Link>
        <div className="mt-8">
          <h1 className="text-2xl font-semibold mb-4">Admin</h1>
          <p className="text-muted mb-4">Sign in to manage posts.</p>
          <SignInButton mode="modal">
            <button className="bg-foreground text-background px-4 py-2 rounded text-sm">
              Sign in
            </button>
          </SignInButton>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      await updatePost({ id: editingId, title, slug, content, status });
    } else {
      await createPost({ title, slug, content, status });
    }
    resetForm();
  };

  const handleEdit = (post: Post) => {
    setEditingId(post._id);
    setTitle(post.title);
    setSlug(post.slug);
    setContent(post.content);
    setStatus(post.status);
  };

  const handleDelete = async (id: Id<"posts">) => {
    if (confirm("Delete this post?")) {
      await deletePost({ id });
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setSlug("");
    setContent("");
    setStatus("draft");
  };

  return (
    <div className="min-h-screen px-6 py-16 max-w-2xl mx-auto">
      <Link href="/" className="text-muted hover:text-foreground">
        ← back
      </Link>

      <h1 className="text-2xl font-semibold mt-8 mb-8">Admin</h1>

      <form onSubmit={handleSubmit} className="space-y-4 mb-12">
        <div>
          <label className="block text-sm text-muted mb-1">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-transparent border border-border rounded px-3 py-2 text-sm focus:outline-none focus:border-muted"
            required
          />
        </div>

        <div>
          <label className="block text-sm text-muted mb-1">Slug</label>
          <input
            type="text"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="w-full bg-transparent border border-border rounded px-3 py-2 text-sm focus:outline-none focus:border-muted"
            placeholder="my-post-url"
            required
          />
        </div>

        <div>
          <label className="block text-sm text-muted mb-1">Content (Markdown)</label>
          <TiptapEditor content={content} onChange={setContent} />
        </div>

        <div>
          <label className="block text-sm text-muted mb-1">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as "draft" | "published")}
            className="bg-background border border-border rounded px-3 py-2 text-sm focus:outline-none focus:border-muted"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            className="bg-foreground text-background px-4 py-2 rounded text-sm"
          >
            {editingId ? "Update" : "Create"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="border border-border px-4 py-2 rounded text-sm hover:bg-border"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="border-t border-border pt-8">
        <h2 className="text-lg font-semibold mb-4">Posts</h2>
        {posts === undefined ? (
          <p className="text-muted">Loading...</p>
        ) : posts.length === 0 ? (
          <p className="text-muted">No posts yet.</p>
        ) : (
          <ul className="space-y-3">
            {posts.map((post: Post) => (
              <li
                key={post._id}
                className="flex justify-between items-center gap-4 text-sm"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      post.status === "published" ? "bg-green-500" : "bg-yellow-500"
                    }`}
                  />
                  <span>{post.title}</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(post)}
                    className="text-muted hover:text-foreground"
                  >
                    edit
                  </button>
                  <button
                    onClick={() => handleDelete(post._id)}
                    className="text-muted hover:text-red-500"
                  >
                    delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
