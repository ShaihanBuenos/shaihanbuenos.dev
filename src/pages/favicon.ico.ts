import type { APIRoute } from "astro";
import { TAB_ICON, siteIconIco } from "../lib/site-icon.ts";

export const GET: APIRoute = async () =>
  new Response(new Uint8Array(await siteIconIco(TAB_ICON.size)), {
    headers: { "Content-Type": "image/x-icon" },
  });
