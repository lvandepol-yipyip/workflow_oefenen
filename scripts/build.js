// Simpele nep-build: kopieert src naar dist en schrijft op welke commit dit was.
// GITHUB_SHA wordt door GitHub Actions automatisch gezet.
import { cpSync, rmSync, writeFileSync } from "node:fs";

rmSync("dist", { recursive: true, force: true });
cpSync("src", "dist", { recursive: true });
const info = { commit: process.env.GITHUB_SHA ?? "lokaal", gebouwdOp: new Date().toISOString() };
writeFileSync("dist/build-info.json", JSON.stringify(info, null, 2) + "\n");
console.log("Build klaar:", info);
