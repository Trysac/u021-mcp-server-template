#!/usr/bin/env node
import { run } from "./cli.js";

// Executable entry point installed by the `bin` field of package.json.
// No top-level await: in stdio mode `run` stays pending after stdin closes, and Node would then
// exit with code 13 ("unsettled top-level await") instead of 0.
void run(process.argv.slice(2), { stdout: process.stdout, stderr: process.stderr }).then((code) => {
  process.exitCode = code;
});
