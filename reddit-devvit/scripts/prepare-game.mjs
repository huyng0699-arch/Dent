import { readFile, writeFile, copyFile, cp } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const defaultRepositoryRoot = resolve(scriptDirectory, "../..");
const defaultClientDirectory = resolve(scriptDirectory, "../src/client");

export async function resolveCurrentRelease(repositoryRoot = defaultRepositoryRoot) {
  const indexPath = resolve(repositoryRoot, "index.html");
  const indexHtml = await readFile(indexPath, "utf8");
  const refreshTag = indexHtml.match(/<meta\b[^>]*http-equiv=["']refresh["'][^>]*>/i)?.[0];
  const target = refreshTag?.match(/content=["'][^;]*;\s*url=([^"']+)["']/i)?.[1];

  if (!target || target.includes("/") || target.includes("\\")) {
    throw new Error("The repository index must point to a current HOST ZERO release in its root.");
  }

  const sourcePath = resolve(repositoryRoot, target);
  if (dirname(sourcePath) !== resolve(repositoryRoot)) {
    throw new Error("The current HOST ZERO release must remain in the repository root.");
  }

  return { indexPath, sourcePath };
}

export async function prepareGame({
  repositoryRoot = defaultRepositoryRoot,
  clientDirectory = defaultClientDirectory,
} = {}) {
  const { sourcePath } = await resolveCurrentRelease(repositoryRoot);
  const html = await readFile(sourcePath, "utf8");
  const styleBlocks = [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)];
  const scriptBlocks = [...html.matchAll(/<script\b(?![^>]*\bsrc\s*=)[^>]*>([\s\S]*?)<\/script>/gi)];

  if (styleBlocks.length !== 1 || scriptBlocks.length !== 1) {
    throw new Error(
      "Expected one self-contained style block and one game script in the current HOST ZERO release."
    );
  }

  const css = styleBlocks[0][1].trim();
  const javascript = scriptBlocks[0][1].trim();
  const bodyTag = html.match(/<body\b[^>]*>/i)?.[0];

  if (!bodyTag) {
    throw new Error("The current HOST ZERO release has no body element.");
  }

  const safeBodyTag = bodyTag.replace(/\s+style=(["']).*?\1/i, "");
  let gameHtml = html
    .replace(styleBlocks[0][0], "")
    .replace(scriptBlocks[0][0], "")
    .replace(bodyTag, safeBodyTag)
    .replace(
      /<\/head>/i,
      '  <link rel="stylesheet" href="./game-core.css">\n</head>'
    )
    .replace(
      /<\/body>/i,
      '  <script type="module" src="./game-core.js"></script>\n</body>'
    );

  if (!/<link rel="stylesheet" href="\.\/game-core\.css">/.test(gameHtml)) {
    throw new Error("Could not externalize the HOST ZERO stylesheet.");
  }
  if (!/<script type="module" src="\.\/game-core\.js"><\/script>/.test(gameHtml)) {
    throw new Error("Could not externalize the HOST ZERO game script.");
  }

  const gameHtmlPath = resolve(clientDirectory, "game.html");
  const cssPath = resolve(clientDirectory, "game-core.css");
  const javascriptPath = resolve(clientDirectory, "game-core.js");

  // The current release uses local WebGL modules; keep the same files available in Devvit.
  const graphics = ["patient-scene-0405.js", "clinic-0403.js", "sim-3d-0405.js", "dental-anatomy-0405.js", "r46-shell-0405.js", "r46-cutaway-0405.webp", "bone-texture-0405.webp", "gingiva-texture-0405.webp", "ANATOMY_ASSETS.md", "patient-geometry.js", "patient-textures.js", "three.module.min.js"];
  if (html.includes('src="./patient-scene-0405.js"')) {
    await cp(resolve(repositoryRoot, "music"), resolve(clientDirectory, "music"), { recursive: true });
    await Promise.all(graphics.map(name => copyFile(resolve(repositoryRoot, name), resolve(clientDirectory, name))));
  }

  await Promise.all([
    writeFile(gameHtmlPath, gameHtml, "utf8"),
    writeFile(cssPath, css, "utf8"),
    writeFile(javascriptPath, javascript, "utf8"),
  ]);

  return { sourcePath, gameHtmlPath, cssPath, javascriptPath };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const result = await prepareGame();
  console.log("Generated the Devvit game entry from " + result.sourcePath);
}
