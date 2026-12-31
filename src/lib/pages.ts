import { type Language, LANGUAGES, homeOf, otherLanguage } from "./languages.ts";

// The pages of the menu, in the order they appear (section 4 of the spec).
export const MENU_PAGES = ["projects", "writing", "research", "about"] as const;

export const FIXED_PAGES = ["home", ...MENU_PAGES] as const;

export type FixedPage = (typeof FIXED_PAGES)[number];

// Whether a fixed page is on the site. Writing only is once there is a text
// to read: with the first one published it comes by itself, and with it the
// feeds. Every list of pages goes through here.
export function isOnSite(page: FixedPage, { texts }: { texts: readonly unknown[] }): boolean {
  return page !== "writing" || texts.length > 0;
}

// The path of each fixed page in each language, written in that language.
const PATHS: Record<FixedPage, Record<Language, string>> = {
  home: { en: homeOf("en"), "pt-br": homeOf("pt-br") },
  projects: { en: "/projects", "pt-br": "/pt-br/projetos" },
  writing: { en: "/writing", "pt-br": "/pt-br/textos" },
  research: { en: "/research", "pt-br": "/pt-br/pesquisa" },
  about: { en: "/about", "pt-br": "/pt-br/sobre" },
};

export function pathOf(page: FixedPage, language: Language): string {
  return PATHS[page][language];
}

// The address of a path of the site: absolute, on the domain of the site and
// without a slash at the end. It is the address search engines, feed readers
// and the sites where a page is shared get.
export function addressOf(path: string, site: URL | undefined): string {
  if (!site) throw new Error("Missing `site` in astro.config.ts.");
  return new URL(path, site).href.replace(/\/$/, "");
}

// The path of a project story: the name of the project's folder closes it.
export function projectPathOf(id: string, language: Language): string {
  return `${pathOf("projects", language)}/${id}`;
}

// The name a project takes in the page change: the project block of the Home
// page and the panel of the project mark on the project story carry it, so
// the browser moves one into the other. The name of the folder may have
// characters that a CSS name cannot.
export function pageChangeNameOf(id: string): string {
  return `project-${id.replace(/[^\w-]/g, "_")}`;
}

// The path of one version of a text, under the prefix of its own language.
export function textPathOf(slug: string, language: Language): string {
  return `${pathOf("writing", language)}/${slug}`;
}

// The path of a research item: it has no page of its own, so the path leads
// to the item on the Research page, which carries the name of the item's
// file as id.
export function researchItemPathOf(id: string, language: Language): string {
  return `${pathOf("research", language)}#${id}`;
}

// The path of a section of the About page that other pages lead to: the
// section carries its name as id.
export function aboutSectionPathOf(section: "education" | "contact", language: Language): string {
  return `${pathOf("about", language)}#${section}`;
}

// Where the language button leads on the page of a text. Each version has
// its own slug, so the path does not tell: the page gives the slug of the
// version in the other language, when the text has one. Without it, the
// button leads to the other language's list of texts.
export function textEquivalentOf(
  slugInOtherLanguage: string | undefined,
  language: Language,
): string {
  const other = otherLanguage(language);
  return slugInOtherLanguage === undefined
    ? pathOf("writing", other)
    : textPathOf(slugInOtherLanguage, other);
}

// A path as the visitor requests it. During the build, Astro gives the path
// of the generated file, with `.html`; in the dev server, it gives the path
// as requested.
export function requestedPath(path: string): string {
  return path.replace(/\.html$/, "").replace(/\/(index)?$/, "") || "/";
}

// The fixed page that answers at a path, if there is one.
export function pageAt(path: string): FixedPage | undefined {
  const requested = requestedPath(path);
  const pages = Object.keys(PATHS) as FixedPage[];
  return pages.find((page) => LANGUAGES.some((language) => PATHS[page][language] === requested));
}

// The page of the menu a path belongs to: the page itself or the one above
// it, as Projects is for a project story.
export function sectionAt(path: string): FixedPage | undefined {
  const requested = requestedPath(path);
  return (
    pageAt(path) ??
    MENU_PAGES.find((page) =>
      LANGUAGES.some((language) => requested.startsWith(`${PATHS[page][language]}/`)),
    )
  );
}

// The same page in the other language, when the path tells it: a fixed page
// has its equivalent, and a project story has the same story. Outside these,
// as on "not found", there is none. The page of a text does not use this:
// each version has its own slug, so the page tells whether it has a
// translation.
export function samePageIn(path: string, language: Language): string | undefined {
  const other = otherLanguage(language);
  const stories = `${pathOf("projects", language)}/`;
  const requested = requestedPath(path);
  if (requested.startsWith(stories)) return projectPathOf(requested.slice(stories.length), other);
  const page = pageAt(path);
  return page && pathOf(page, other);
}

// Where the language button leads: the same page in the other language.
// Where there is none, as on "not found", it leads to the other language's
// Home. The page of a text does not use this: it gives its own equivalent,
// from `textEquivalentOf`.
export function equivalentOf(path: string, language: Language): string {
  return samePageIn(path, language) ?? homeOf(otherLanguage(language));
}
