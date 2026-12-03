import { readFile, readdir, writeFile } from "node:fs/promises";

const rightToLeft = new Set(["ar-SA", "he"]);
const files = await readdir("out");

for (const file of files) {
  const locale = /^([a-z]{2}(?:-[A-Za-z]{2,4})?)\.html$/.exec(file)?.[1];
  if (!locale) continue;

  const path = `out/${file}`;
  const html = await readFile(path, "utf8");
  const direction = rightToLeft.has(locale) ? "rtl" : "ltr";
  await writeFile(path, html.replace(
    /<html lang="en-US" dir="ltr"/,
    `<html lang="${locale}" dir="${direction}"`,
  ));
}
