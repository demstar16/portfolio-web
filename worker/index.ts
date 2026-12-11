import { handleEnquiry, type Env } from "./enquiry";

/**
 * Only /api/* requests reach this Worker (see "run_worker_first" in
 * wrangler.jsonc). Everything else is served straight from dist/.
 */
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);

    if (pathname === "/api/enquiry") {
      if (request.method !== "POST") {
        return new Response(JSON.stringify({ error: "Method not allowed." }), {
          status: 405,
          headers: { "Content-Type": "application/json", Allow: "POST" },
        });
      }
      return handleEnquiry(request, env);
    }

    return new Response("Not found", { status: 404 });
  },
};
