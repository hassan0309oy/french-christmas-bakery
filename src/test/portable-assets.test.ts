import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

describe("External hosting media", () => {
  for (const name of readdirSync(resolve("src/assets")).filter((name) => name.endsWith(".asset.json"))) {
    it(`ships the bytes for ${name} at the pointer URL`, () => {
      const pointer = JSON.parse(readFileSync(resolve("src/assets", name), "utf8")) as { url: string; size: number };
      const portablePath = resolve("public", pointer.url.slice(1));
      expect(existsSync(portablePath)).toBe(true);
      expect(statSync(portablePath).size).toBe(pointer.size);
    });
  }
});