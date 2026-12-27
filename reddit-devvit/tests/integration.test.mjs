import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { prepareGame, resolveCurrentRelease } from "../scripts/prepare-game.mjs";

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repositoryRoot = path.resolve(appRoot, "..");

test("Devvit generator follows the release selected by the Pages index", async () => {
  const { sourcePath } = await resolveCurrentRelease(repositoryRoot);
  assert.equal(path.basename(sourcePath), "HOST_ZERO_v0.4.0.3.html");
});

test("generated expanded entry preserves the current game while externalizing CSS and JavaScript", async () => {
  const outputDirectory = await mkdtemp(path.join(os.tmpdir(), "host-zero-devvit-"));
  try {
    const result = await prepareGame({
      repositoryRoot,
      clientDirectory: outputDirectory,
    });
    const [source, generatedHtml, generatedCss, generatedScript] = await Promise.all([
      readFile(result.sourcePath, "utf8"),
      readFile(result.gameHtmlPath, "utf8"),
      readFile(result.cssPath, "utf8"),
      readFile(result.javascriptPath, "utf8"),
    ]);
    const style = source.match(/<style\b[^>]*>([\s\S]*?)<\/style>/i)?.[1];
    const script = source.match(/<script\b[^>]*>([\s\S]*?)<\/script>/i)?.[1];

    assert.ok(style);
    assert.ok(script);
    assert.equal(generatedCss.trim(), style.trim());
    assert.equal(generatedScript.trim(), script.trim());
    assert.match(generatedHtml, /<link rel="stylesheet" href="\.\/game-core\.css">/);
    assert.match(generatedHtml, /<script type="module" src="\.\/game-core\.js"><\/script>/);
    assert.doesNotMatch(generatedHtml, /<style\b/i);
    assert.doesNotMatch(generatedHtml, /<script\s*>/i);
    assert.doesNotMatch(generatedHtml, /<body\b[^>]*\sstyle=/i);
    assert.doesNotMatch(generatedHtml, /<(?:script|link|img|iframe)\b[^>]*(?:src|href)=["']https?:/i);
    assert.doesNotMatch(generatedScript, /\bfetch\s*\(|\bXMLHttpRequest\b|\bWebSocket\b/);
    assert.match(generatedHtml, /<script type="module" src="\.\/patient-scene-0403\.js"><\/script>/);
    for (const f of ["patient-scene-0403.js", "clinic-0403.js", "sim-3d-0403.js", "classical-0403.js", "dental-anatomy-0402.js", "patient-geometry.js", "patient-textures.js", "three.module.min.js"]) assert.ok((await readFile(path.join(outputDirectory, f), "utf8")).length > 0);
    assert.match(generatedScript, /AudioContext/);
    assert.match(generatedScript, /getContext\(['"]2d['"]\)/);
    assert.match(generatedScript, /document\.addEventListener\(['"]visibilitychange['"]/);
  } finally {
    await rm(outputDirectory, { recursive: true, force: true });
  }
});

test("launch card opens the game entry only from its explicit trusted click", async () => {
  const [configText, previewHtml, previewScript, previewCss] = await Promise.all([
    readFile(path.join(appRoot, "devvit.json"), "utf8"),
    readFile(path.join(appRoot, "src/client/index.html"), "utf8"),
    readFile(path.join(appRoot, "src/client/preview.ts"), "utf8"),
    readFile(path.join(appRoot, "src/client/preview.css"), "utf8"),
  ]);
  const config = JSON.parse(configText);
  assert.equal(config.name, "host-zero");
  assert.equal(config.post.entrypoints.default.entry, "index.html");
  assert.equal(config.post.entrypoints.default.height, "regular");
  assert.equal("inline" in config.post.entrypoints.default, false);
  assert.equal(config.post.entrypoints.game.entry, "game.html");
  assert.equal(config.post.entrypoints.game.height, "tall");
  assert.match(previewHtml, /HOST ZERO/);
  assert.match(previewHtml, /PLAY NOW/);
  assert.match(previewScript, /requestExpandedMode\(event, "game", \{ title: "HOST ZERO" \}\)/);
  assert.match(previewCss, /@media \(max-width: 420px\)/);
  assert.doesNotMatch(previewCss, /touch-action:\s*none|overscroll-behavior:\s*none/);
});

test("subreddit moderator menu creates a regular-height default custom post", async () => {
  const [configText, serverText] = await Promise.all([
    readFile(path.join(appRoot, "devvit.json"), "utf8"),
    readFile(path.join(appRoot, "src/server/index.ts"), "utf8"),
  ]);
  const config = JSON.parse(configText);
  const item = config.menu.items[0];
  assert.equal(item.location, "subreddit");
  assert.equal(item.forUserType, "moderator");
  assert.equal(item.endpoint, "/internal/menu/create-post");
  assert.match(serverText, /reddit\.submitCustomPost/);
  assert.match(serverText, /getModPermissionsForSubreddit/);
  assert.match(serverText, /permission === "all" \|\| permission === "posts"/);
  assert.match(serverText, /entry:\s*"default"/);
  assert.match(serverText, /textFallback:\s*\{\s*text:/);
  assert.match(serverText, /showToast:/);
});
