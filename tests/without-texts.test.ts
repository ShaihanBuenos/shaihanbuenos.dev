// Tests of the site before the first text is published (section 4 of the
// spec): Writing is not on the site at all, and it comes back by itself with
// the first text. They look at copies of the site that have no text.
import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { build } from "./support/copy.ts";
import { element, elements, hrefsOf, textOf } from "./support/html.ts";

const HOME = { en: "index.html", pt: "pt-br.html" };

const DRAFT = {
  "texts/first-text/text.yaml":
    "publishedOn: 2026-05-01\ntype: article\ntopics: [career]\noriginalLanguage: pt-br\ndraft: true\n",
  "texts/first-text/pt-br.md":
    "---\ntitle: Primeiro texto\nsummary: Resumo.\nslug: primeiro-texto\n---\n\nCorpo.\n",
};

describe("the site without a published text", { concurrency: true }, () => {
  // A draft is not a published text: it does not bring Writing back.
  const without = build({ texts: "none", write: DRAFT });

  test("the menu has Projects, Research and About, in both languages", async () => {
    const menus = { en: ["Projects", "Research", "About"], pt: ["Projetos", "Pesquisa", "Sobre"] };
    for (const language of ["en", "pt"] as const) {
      const menu = element(await (await without).read(HOME[language]), "nav");
      assert.deepEqual(elements(menu, "li").map(textOf), menus[language]);
    }
  });

  test("Home has no block and no section of the texts", async () => {
    for (const language of ["en", "pt"] as const) {
      const main = element(await (await without).read(HOME[language]), "main");
      assert.deepEqual(
        [...main.matchAll(/<section\b[^>]*\bid="([^"]*)"/g)].map(([, id]) => id),
        ["research", "projects", "about"],
        language,
      );
    }
  });

  test("no page leads to Writing or to a feed, and none of them exists", async () => {
    const { files, read } = await without;
    assert.deepEqual(
      files.filter((file) => /^(pt-br\/)?(writing|textos|rss)\b/.test(file)),
      [],
    );
    for (const file of files.filter((file) => file.endsWith(".html"))) {
      const page = await read(file);
      assert.deepEqual(
        hrefsOf(page).filter((href) => /\/(writing|textos|rss\.xml)\b/.test(href)),
        [],
        file,
      );
      assert.doesNotMatch(page, /application\/rss\+xml/, file);
    }
    assert.doesNotMatch(await read("sitemap.xml"), /writing|textos/);
  });

  test("the first published text brings Writing back, on the menu, on Home and in the feeds", async () => {
    const back = await build({
      texts: "none",
      write: {
        ...DRAFT,
        "texts/first-text/text.yaml": DRAFT["texts/first-text/text.yaml"].replace(
          "draft: true\n",
          "",
        ),
      },
    });
    const home = await back.read(HOME.pt);
    assert.deepEqual(elements(element(home, "nav"), "li").map(textOf), [
      "Projetos",
      "Textos",
      "Pesquisa",
      "Sobre",
    ]);
    assert.match(textOf(element(element(home, "main"), "section", "writing")), /Primeiro texto/);
    assert.match(home, /application\/rss\+xml/);
    assert.match(await back.read("pt-br/rss.xml"), /Primeiro texto/);
    assert.match(await back.read("sitemap.xml"), /\/pt-br\/textos\/primeiro-texto</);
  });
});
