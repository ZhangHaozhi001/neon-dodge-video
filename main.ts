// main.ts — copies POST.json from the bot directory to the output directory.
// The repository's only payload is the X post URL stored in POST.json; this
// program simply carries that file through to the output location unchanged,
// byte for byte, so repeated runs always produce identical output.

import { copyFileSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";

function main(): void {
  const botDir: string = process.env.MAKEFUN_BOT_DIR
    ? resolve(process.env.MAKEFUN_BOT_DIR)
    : process.cwd();
  const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR
    ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
    : "/output";

  const sourcePath: string = join(botDir, "POST.json");
  const targetPath: string = join(outputDir, "POST.json");

  // Create the output directory when missing, then copy the file verbatim.
  // Any failure (for example a missing POST.json) throws and exits non-zero,
  // so a silent partial result can never be mistaken for success.
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(sourcePath, targetPath);
}

main();
