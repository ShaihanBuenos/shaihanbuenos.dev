// Builds the site with the example texts into dist-with-texts/. `npm test`
// runs it before the tests.
import { cp, rm } from "node:fs/promises";
import { join } from "node:path";
import { copySite, runBuild } from "./copy.ts";
import { DIST_WITH_TEXTS } from "./dist.ts";

const copy = await copySite();
try {
  const { code, output } = await runBuild(copy.folder);
  if (code !== 0) throw new Error(`the site with the example texts does not build:\n${output}`);
  await rm(DIST_WITH_TEXTS, { recursive: true, force: true });
  await cp(join(copy.folder, "dist"), DIST_WITH_TEXTS, { recursive: true });
} finally {
  await copy.discard();
}
