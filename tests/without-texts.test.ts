// Tests of the site before the first text is published. Writing is on the menu
// from the start, and says that there is nothing to read yet; Home only speaks
// of texts when there is one. They look at a copy of the site without texts.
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
  // A draft is not a published text.
  const without = build({ texts: "none", write: DRAFT });

  test("Writing is on the menu, in both languages", async () => {
    const menus = {
      en: ["Projects", "Writing", "Research", "About"],
      pt: ["Projetos", "Textos", "Pesquisa", "Sobre"],
    };
    for (const language of ["en", "pt"] as const) {
      const menu = element(await (await without).read(HOME[language]), "nav");
      assert.deepEqual(elements(menu, "li").map(textOf), menus[language]);
    }
  });

  test("the list says that there is no text yet, and leads to the projects", async () => {
    for (const [file, projects] of [
      ["writing.html", "/projects"],
      ["pt-br/textos.html", "/pt-br/projetos"],
    ] as const) {
      const main = element(await (await without).read(file), "main");
      assert.equal(elements(main, "li").length, 0, file);
      const [says = ""] = elements(main, "p").map(textOf);
      assert.ok(says.length > 0, file);
      assert.deepEqual(hrefsOf(main), [projects], file);
    }
  });

  test("Home leads to Writing and has no section of the texts", async () => {
    for (const [language, list] of [
      ["en", "/writing"],
      ["pt", "/pt-br/textos"],
    ] as const) {
      const main = element(await (await without).read(HOME[language]), "main");
      assert.deepEqual(
        [...main.matchAll(/<section\b[^>]*\bid="([^"]*)"/g)].map(([, id]) => id),
        ["research", "projects", "about"],
        language,
      );
      assert.equal(hrefsOf(main).filter((href) => href === list).length, 1, language);
    }
  });

  test("the feeds are there, with nothing in them", async () => {
    for (const file of ["rss.xml", "pt-br/rss.xml"]) {
      const feed = await (await without).read(file);
      assert.match(feed, /<rss\b/, file);
      assert.doesNotMatch(feed, /<item>|<lastBuildDate>/, file);
    }
  });

  test("the first published text goes to the list, to Home and to the feeds", async () => {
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
    const list = element(await back.read("pt-br/textos.html"), "main");
    assert.equal(elements(list, "li").length, 1);
    assert.ok(!hrefsOf(list).includes("/pt-br/projetos"));
    const home = element(await back.read(HOME.pt), "main");
    assert.match(textOf(element(home, "section", "writing")), /Primeiro texto/);
    assert.match(await back.read("pt-br/rss.xml"), /Primeiro texto/);
  });
});
