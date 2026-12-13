import { readdirSync } from "node:fs";
import { relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv } from "vite";

const root = fileURLToPath(new URL(".", import.meta.url));
const publicDir = resolve(root, "public");

export default defineConfig(({ mode }) => {
  const gaidenOnly = (process.env.VITE_GAIDEN_ONLY ?? loadEnv(mode, root).VITE_GAIDEN_ONLY) === "true";
  const paths = gaidenOnly
    ? readdirSync(publicDir, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => `/${relative(publicDir, resolve(entry.parentPath, entry.name)).split(sep).join("/")}`)
    : null;

  return { define: { __GAIDEN_ASSET_PATHS__: JSON.stringify(paths) } };
});
