import {
  copyFileSync,
  mkdtempSync,
  mkdirSync,
  symlinkSync,
  utimesSync,
  writeFileSync,
} from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it } from "vitest";

const source = fileURLToPath(new URL("./index.ts", import.meta.url));
const projectRoot = fileURLToPath(new URL("../../../", import.meta.url));
const NEWLINE = String.fromCharCode(10);

// The loader reads module-scope paths once, so each case loads its own copy of
// the module from a temp tree that mimics a real install layout.
function copyModuleTo(dir: string): string {
  mkdirSync(dir, { recursive: true });
  const target = path.join(dir, "index.ts");
  copyFileSync(source, target);
  // The copy lives outside the repo; give it the deps pnpm keeps unhoisted.
  const modules = path.join(dir, "node_modules");
  mkdirSync(modules, { recursive: true });
  for (const dep of ["zod", "dotenv"]) {
    symlinkSync(
      path.join(projectRoot, "packages", "config", "node_modules", dep),
      path.join(modules, dep),
      "junction",
    );
  }
  return target;
}

const MANAGED_KEYS = [
  "PASTEBIN_API_KEY",
  "YOUTUBE_API_KEY",
  "DISCORD_CLIENT_ID",
  "DISCORD_CLIENT_SECRET",
  "DISCORD_TOKEN",
  "DISCORD_OWNER_ID",
  "DISCORD_PUBLIC_KEY",
  "NEXT_PUBLIC_DISCORD_CLIENT_ID",
  "OWNER_PASSWORD",
];

function loadAt(
  moduleFile: string,
  cwd: string,
  afterLoad?: () => void,
  preEnv?: Record<string, string>,
) {
  const savedCwd = process.cwd();
  for (const key of MANAGED_KEYS) delete process.env[key];
  for (const key of [
    "API_URL",
    "NEXT_PUBLIC_API_URL",
    "NEXT_PUBLIC_APP_URL",
    "NEXT_PUBLIC_SITE_URL",
    "DATABASE_URL",
  ])
    delete process.env[key];
  // Values that come from the real environment must win over the .env file.
  for (const [key, value] of Object.entries(preEnv ?? {})) {
    process.env[key] = value;
  }
  process.chdir(cwd);
  try {
    const loaded = createRequire(moduleFile)(moduleFile) as {
      getConfig: () => { DISCORD_TOKEN: string };
      refreshConfigFromEnv: () => boolean;
    };
    afterLoad?.();
    return loaded;
  } finally {
    process.chdir(savedCwd);
  }
}

/** Rewrite the file and make sure its mtime moves forward. */
function rewriteEnv(file: string, contents: string): void {
  writeFileSync(file, contents);
  const later = new Date(Date.now() + 5000);
  utimesSync(file, later, later);
}

/** Run a callback from a given directory: the env lookup walks up from the cwd. */
function withCwd<T>(dir: string, fn: () => T): T {
  const saved = process.cwd();
  process.chdir(dir);
  try {
    return fn();
  } finally {
    process.chdir(saved);
  }
}

describe("config env file lookup", () => {
  afterEach(() => {
    delete process.env.PASTEBIN_API_KEY;
    delete process.env.YOUTUBE_API_KEY;
  });

  it("loads the root .env when run from the compiled dist layout", () => {
    const root = mkdtempSync(path.join(tmpdir(), "pinguin-cfg-"));
    writeFileSync(path.join(root, ".env"), "PASTEBIN_API_KEY=from-root-env\n");
    // Mirrors apps/api/dist/packages/config/src/index.js: four levels below the root.
    const distDir = path.join(
      root,
      "apps",
      "api",
      "dist",
      "packages",
      "config",
      "src",
    );
    const moduleFile = copyModuleTo(distDir);

    loadAt(moduleFile, distDir);

    expect(process.env.PASTEBIN_API_KEY).toBe("from-root-env");
  });

  it("finds the .env in a parent of a nested app cwd", () => {
    const root = mkdtempSync(path.join(tmpdir(), "pinguin-cfg-"));
    writeFileSync(path.join(root, ".env"), "YOUTUBE_API_KEY=from-root-env\n");
    const appCwd = path.join(root, "apps", "bot");
    mkdirSync(appCwd, { recursive: true });
    const moduleFile = copyModuleTo(
      path.join(root, "packages", "config", "src"),
    );

    loadAt(moduleFile, appCwd);

    expect(process.env.YOUTUBE_API_KEY).toBe("from-root-env");
  });
});

describe("config refresh", () => {
  afterEach(() => {
    delete process.env.OWNER_PASSWORD;
  });

  it("applies a value changed in the .env file after the module was loaded", () => {
    const root = mkdtempSync(path.join(tmpdir(), "pinguin-cfg-"));
    const envFile = path.join(root, ".env");
    writeFileSync(envFile, "OWNER_PASSWORD=old-password-123\n");
    const moduleFile = copyModuleTo(
      path.join(root, "packages", "config", "src"),
    );

    const loaded = loadAt(
      moduleFile,
      path.join(root, "packages", "config", "src"),
    );
    expect(process.env.OWNER_PASSWORD).toBe("old-password-123");

    rewriteEnv(envFile, "OWNER_PASSWORD=new-password-123\n");

    withCwd(root, () => {
      expect(loaded.refreshConfigFromEnv()).toBe(true);
    });
    expect(process.env.OWNER_PASSWORD).toBe("new-password-123");
  });

  it("never overrides a value owned by the real environment", () => {
    const root = mkdtempSync(path.join(tmpdir(), "pinguin-cfg-"));
    const envFile = path.join(root, ".env");
    writeFileSync(envFile, "YOUTUBE_API_KEY=from-the-file\n");
    const moduleFile = copyModuleTo(
      path.join(root, "packages", "config", "src"),
    );

    const loaded = loadAt(
      moduleFile,
      path.join(root, "packages", "config", "src"),
      undefined,
      { YOUTUBE_API_KEY: "from-the-environment" },
    );
    expect(process.env.YOUTUBE_API_KEY).toBe("from-the-environment");

    rewriteEnv(envFile, "YOUTUBE_API_KEY=from-the-file-again\n");

    withCwd(root, () => {
      expect(loaded.refreshConfigFromEnv()).toBe(false);
    });
    expect(process.env.YOUTUBE_API_KEY).toBe("from-the-environment");
  });

  it("lets the .env file win over the environment for the owner password", () => {
    const root = mkdtempSync(path.join(tmpdir(), "pinguin-cfg-"));
    const envFile = path.join(root, ".env");
    writeFileSync(envFile, "OWNER_PASSWORD=from-the-file\n");
    const moduleFile = copyModuleTo(
      path.join(root, "packages", "config", "src"),
    );

    const loaded = loadAt(
      moduleFile,
      path.join(root, "packages", "config", "src"),
      undefined,
      { OWNER_PASSWORD: "stale-environment-value" },
    );
    expect(process.env.OWNER_PASSWORD).toBe("stale-environment-value");

    withCwd(root, () => {
      expect(loaded.refreshConfigFromEnv()).toBe(true);
    });
    expect(process.env.OWNER_PASSWORD).toBe("from-the-file");
  });
});
