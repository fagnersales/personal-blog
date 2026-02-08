import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
import { internal } from "./_generated/api";

const http = httpRouter();

http.route({
  path: "/api/posts",
  method: "GET",
  handler: httpAction(async () => {
    return new Response(
      JSON.stringify(
        {
          name: "Fagner Blog API",
          endpoints: {
            "POST /api/posts": {
              description: "Create a new blog post",
              authentication: "Bearer token in Authorization header",
              headers: {
                Authorization: "Bearer <POST_API_TOKEN>",
                "Content-Type": "application/json",
              },
              body: {
                title: "string (required) — post title",
                slug: "string (required) — URL slug, e.g. 'my-post'",
                content: "string (required) — post body in markdown",
                status:
                  "string (optional) — 'draft' or 'published', defaults to 'published'",
              },
              example:
                "curl -X POST https://adamant-akita-45.convex.site/api/posts -H 'Authorization: Bearer <token>' -H 'Content-Type: application/json' -d '{\"title\":\"My Post\",\"slug\":\"my-post\",\"content\":\"# Hello\\nPost body.\"}'",
            },
          },
        },
        null,
        2,
      ),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      },
    );
  }),
});

http.route({
  path: "/api/posts",
  method: "POST",
  handler: httpAction(async (ctx, req) => {
    const token = process.env.POST_API_TOKEN;
    const auth = req.headers.get("Authorization");
    if (!token || auth !== `Bearer ${token}`) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    let body;
    try {
      body = await req.json();
    } catch {
      return new Response(JSON.stringify({ error: "Invalid JSON body" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const { title, slug, content, status } = body;
    if (!title || !slug || !content) {
      return new Response(
        JSON.stringify({
          error: "Missing required fields: title, slug, content",
        }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        },
      );
    }

    if (status && status !== "draft" && status !== "published") {
      return new Response(
        JSON.stringify({
          error: "Invalid status. Must be 'draft' or 'published'",
        }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        },
      );
    }

    try {
      const id = await ctx.runMutation(internal.posts.internalCreate, {
        title,
        slug,
        content,
        status: status ?? "published",
      });
      return new Response(JSON.stringify({ id }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    } catch (e) {
      return new Response(
        JSON.stringify({
          error: e instanceof Error ? e.message : "Internal server error",
        }),
        {
          status: 500,
          headers: { "Content-Type": "application/json" },
        },
      );
    }
  }),
});

export default http;
