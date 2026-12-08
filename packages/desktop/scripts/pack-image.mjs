/**
 * This app's install image: the pushed build (`scripts/deploy.mjs --out`) a Machines page
 * installs onto another machine.
 *
 * A host-only one — the pack this app's own plugins prefix is built from (build-assets.mjs)
 * carries this platform's native Git alone, and the image leaves agent-state-git out
 * altogether, because the program it installs onto carries that plugin itself. Both switches
 * travel in the environment, so the packer runs as a child rather than as the `image` script
 * itself (a script's inline `VAR=1 cmd` prefix is not portable to a Windows host).
 */
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const pkgDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const result = spawnSync(
  process.execPath,
  [
    path.resolve(pkgDir, "..", "..", "scripts", "deploy.mjs"),
    "--out",
    path.join(pkgDir, "dist", "install-image.gz"),
    "--skip-web-build",
  ],
  { stdio: "inherit", env: { ...process.env, PENGUIN_PLUGIN_HOST_ONLY: "1" } },
);
process.exit(result.status ?? 1);
