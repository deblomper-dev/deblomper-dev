import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("./deploy-paisa.sh", import.meta.url));
const sha = "a".repeat(40);

test("paisa deployment validates the commit and protects the running service", async (t) => {
  const directory = mkdtempSync(path.join(os.tmpdir(), "paisa-deploy-test-"));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  mkdirSync(path.join(directory, ".git"));
  mkdirSync(path.join(directory, "bin"));
  writeFileSync(path.join(directory, ".env"), "");
  const log = path.join(directory, "commands.log");
  writeFileSync(path.join(directory, "bin/git"), `#!/bin/sh
printf 'git %s\\n' "$*" >> "$DEPLOY_TEST_LOG"
case "$1" in
  branch) printf '%s' "\${DEPLOY_TEST_BRANCH:-main}" ;;
  status) printf '%s' "\${DEPLOY_TEST_DIRTY:-}" ;;
  rev-parse) printf '%s' "\${DEPLOY_TEST_SHA}" ;;
  fetch) exit "\${DEPLOY_TEST_FETCH_EXIT:-0}" ;;
  merge) exit "\${DEPLOY_TEST_MERGE_EXIT:-0}" ;;
esac
`, { mode: 0o755 });
  writeFileSync(path.join(directory, "bin/docker"), `#!/bin/sh
printf 'docker %s\\n' "$*" >> "$DEPLOY_TEST_LOG"
if [ "$4" = build ]; then exit "\${DEPLOY_TEST_BUILD_EXIT:-0}"; fi
exit "\${DEPLOY_TEST_UP_EXIT:-0}"
`, { mode: 0o755 });

  function deploy(overrides = {}) {
    writeFileSync(log, "");
    const result = spawnSync("bash", [script, directory], {
      encoding: "utf8",
      env: {
        ...process.env,
        PATH: `${path.join(directory, "bin")}:${process.env.PATH}`,
        SSH_ORIGINAL_COMMAND: sha,
        DEPLOY_TEST_LOG: log,
        DEPLOY_TEST_SHA: sha,
        ...overrides,
      },
    });
    return { ...result, commands: readFileSync(log, "utf8") };
  }

  for (const command of ["", "main", `${sha}; touch /tmp/paisa-injection`]) {
    await t.test(`rejects non-SHA command ${JSON.stringify(command)}`, () => {
      const result = deploy({ SSH_ORIGINAL_COMMAND: command });
      assert.equal(result.status, 1);
      assert.equal(result.commands, "");
    });
  }
  for (const overrides of [
    { DEPLOY_TEST_BRANCH: "feature" },
    { DEPLOY_TEST_DIRTY: " M server/index.ts" },
    { DEPLOY_TEST_SHA: "b".repeat(40) },
    { DEPLOY_TEST_FETCH_EXIT: "1" },
    { DEPLOY_TEST_MERGE_EXIT: "1" },
  ]) {
    await t.test(`blocks unsafe checkout ${JSON.stringify(overrides)}`, () => {
      const result = deploy(overrides);
      assert.notEqual(result.status, 0);
      assert.doesNotMatch(result.commands, /docker/);
    });
  }
  await t.test("does not replace the service when its build fails", () => {
    const result = deploy({ DEPLOY_TEST_BUILD_EXIT: "1" });
    assert.equal(result.status, 1);
    assert.doesNotMatch(result.commands, /docker .* up /);
  });
  await t.test("reports an unhealthy deployment as a failure", () => {
    assert.equal(deploy({ DEPLOY_TEST_UP_EXIT: "1" }).status, 1);
  });
  await t.test("deploys the exact SHA and waits for the existing healthcheck", () => {
    const result = deploy();
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.commands, new RegExp(`git merge --ff-only ${sha}`));
    assert.match(result.commands, /docker compose -p deblomperr build app\ndocker compose -p deblomperr up -d --no-build --no-deps --wait --wait-timeout 180 app\n$/);
  });
});
