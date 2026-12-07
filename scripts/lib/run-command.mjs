/**
 * A package manager's command run to completion, as the build scripts run one: its output kept
 * out of the build log, its stderr in the error when it fails. scripts/build-plugins.mjs runs pnpm
 * and npm this way, and scripts/lib/external-plugins.mjs runs `npm pack`. Asynchronous, so the
 * caller's process keeps answering while the command runs (a registry it serves itself, say).
 */
import { spawn } from "node:child_process";

/** A package manager's command, as the platform names it. */
function command(name) {
  return process.platform === "win32" ? `${name}.cmd` : name;
}

// cmd.exe does not unquote spawn args by itself: under `shell: true` the args are joined
// into one command line, so a path with a space (the pack directory lives under the user's
// temp directory, i.e. their profile) splits into two. Quoted the way run-with-env.mjs quotes.
const quote = (a) => (/[\s"^&|<>;,()%!]/.test(a) ? `"${a.replace(/"/g, '\\"')}"` : a);

/**
 * Kills a child and everything it started. A build runs under cmd.exe → pnpm → node → tsup →
 * esbuild, and killing the wrapper alone leaves the toolchain running.
 */
function killTree(child) {
  if (child.pid === undefined) return;
  if (process.platform === "win32") {
    spawn("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
  } else {
    try {
      process.kill(-child.pid, "SIGKILL");
    } catch {
      child.kill("SIGKILL");
    }
  }
}

function runOnce(name, args, cwd, env, timeoutMs) {
  const windows = process.platform === "win32";
  const failed = (detail) =>
    new Error(`${name} ${args.slice(0, 3).join(" ")} failed in ${cwd}\n${detail}`);
  return new Promise((resolve, reject) => {
    const child = spawn(command(name), windows ? args.map(quote) : args, {
      cwd,
      env,
      shell: windows,
      detached: !windows,
      stdio: ["ignore", "pipe", "pipe"],
    });
    // A toolchain says most of what went wrong on stdout (tsup's stack, npm's report); keep the
    // tail of it for the error, and never the whole stream, so a chatty build costs no memory.
    let stderr = "";
    let stdoutTail = "";
    let timedOut = false;
    child.stdout.setEncoding("utf8");
    child.stdout.on("data", (chunk) => {
      stdoutTail = (stdoutTail + chunk).slice(-8192);
    });
    child.stderr.setEncoding("utf8");
    child.stderr.on("data", (chunk) => {
      stderr += chunk;
    });
    const timer =
      timeoutMs === undefined
        ? undefined
        : setTimeout(() => {
            timedOut = true;
            killTree(child);
          }, timeoutMs);
    const done = (fn) => {
      if (timer !== undefined) clearTimeout(timer);
      fn();
    };
    const report = () => {
      const said = [stdoutTail.trim(), stderr.trim()].filter((part) => part !== "").join("\n");
      return said === "" ? "(no output)" : said;
    };
    child.on("error", (err) => done(() => reject(failed(err.message))));
    child.on("close", (code) =>
      done(() =>
        timedOut
          ? reject(
              failed(`no exit within ${timeoutMs} ms, process tree killed\n${stdoutTail.trim()}`),
            )
          : code === 0
            ? resolve()
            : reject(failed(report())),
      ),
    );
  });
}

/**
 * Runs `name args…` in `cwd`; rejects with the command's stderr when it fails.
 *
 * `timeoutMs` kills the process tree when the command has not exited in time, and `retries`
 * reruns it after a timeout only — the one failure a rerun fixes: a toolchain whose child stops
 * making progress without failing (esbuild's emit going quiet under a cmd.exe wrapper on Windows,
 * seen intermittently). A command that exits non-zero fails at once, as it always has.
 */
export async function run(name, args, cwd, env = process.env, { timeoutMs, retries = 0 } = {}) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await runOnce(name, args, cwd, env, timeoutMs);
    } catch (err) {
      const timedOut = timeoutMs !== undefined && /process tree killed/.test(err.message);
      if (!timedOut || attempt >= retries) throw err;
    }
  }
}
