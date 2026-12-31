import type { APIRoute, GetStaticPaths } from "astro";
import { content } from "../../lib/content.ts";
import { feed } from "../../lib/feed.ts";
import { isOnSite } from "../../lib/pages.ts";

// The feed is the one of the texts: it is only built with Writing.
export const getStaticPaths = (async () =>
  isOnSite("writing", await content())
    ? [{ params: { feed: "rss" } }]
    : []) satisfies GetStaticPaths;

export const GET: APIRoute = (context) => feed("pt-br", context);
