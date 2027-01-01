import type { APIRoute } from "astro";
import { LARGE_ICON, siteIconPng } from "../lib/site-icon.ts";

export const GET: APIRoute = async () =>
  new Response(new Uint8Array(await siteIconPng(LARGE_ICON.size)), {
    headers: { "Content-Type": "image/png" },
  });
