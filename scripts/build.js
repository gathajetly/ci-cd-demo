// "Build" step: copy src -> dist and stamp the commit SHA into the page.
import { cpSync, rmSync, readFileSync, writeFileSync } from "node:fs";

rmSync("dist", { recursive: true, force: true });
cpSync("src", "dist", { recursive: true });

const sha = (process.env.GITHUB_SHA || "local").slice(0, 7);
const html = readFileSync("dist/index.html", "utf8").replace("__BUILD_INFO__", sha);
writeFileSync("dist/index.html", html);
console.log(`Built version ${sha} into dist/`);
