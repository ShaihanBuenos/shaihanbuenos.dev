// The site icon: what the browser shows on the tab, in the bookmarks and on
// the home screen of a phone. It is the face of the avatar, cut from
// src/assets/avatar.png in the build: the whole avatar does not read at the
// size of a tab.
import { resolve } from "node:path";
import sharp from "sharp";

// The avatar is pixel art of 48 by 48, and the face is this square of it.
const PIXELS = 48;
const FACE = { left: 8, top: 2, width: 32, height: 32 };

// The sizes are whole multiples of the face, so the pixels stay sharp.
export const TAB_ICON = { path: "/favicon.ico", size: FACE.width } as const;
export const LARGE_ICON = { path: "/icon.png", size: 6 * FACE.width } as const;

// The build runs at the root of the project, where src/ is.
export async function siteIconPng(size: number): Promise<Buffer> {
  const avatar = await sharp(resolve("src/assets/avatar.png"))
    .resize(PIXELS, PIXELS, { kernel: "nearest" })
    .png()
    .toBuffer();
  return sharp(avatar).extract(FACE).resize(size, size, { kernel: "nearest" }).png().toBuffer();
}

// The icon as an .ico file: a header, one entry and the PNG itself.
export async function siteIconIco(size: number): Promise<Buffer> {
  const png = await siteIconPng(size);
  const header = Buffer.alloc(22);
  header.writeUInt16LE(1, 2); // the type of the file: an icon
  header.writeUInt16LE(1, 4); // how many images it has
  header.writeUInt8(size, 6);
  header.writeUInt8(size, 7);
  header.writeUInt16LE(1, 10); // color planes
  header.writeUInt16LE(32, 12); // bits per pixel
  header.writeUInt32LE(png.length, 14);
  header.writeUInt32LE(header.length, 18); // where the image starts
  return Buffer.concat([header, png]);
}
