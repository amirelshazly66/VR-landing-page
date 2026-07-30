import {
  existsSync,
  readFileSync,
  readdirSync,
  statSync,
} from "node:fs";
import { execFileSync } from "node:child_process";
import { extname, join, relative } from "node:path";
import { describe, expect, it } from "vitest";
import { exteriorVideos, heroVideo, interiorVideo } from "@/content/videos";

const projectRoot = process.cwd();
const publicRoot = join(projectRoot, "public");

function walkFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? walkFiles(path) : [path];
  });
}

describe("production media assets", () => {
  const requiredAssets = [
    "/brand/aura-logo.png",
    "/brand/aura-icon.png",
    heroVideo.src,
    heroVideo.poster,
    interiorVideo.src,
    interiorVideo.poster,
    ...exteriorVideos.flatMap((video) => [video.src, video.poster]),
  ];

  it.each(requiredAssets)("%s exists and is non-empty", (publicPath) => {
    const diskPath = join(publicRoot, ...publicPath.split("/").filter(Boolean));
    expect(existsSync(diskPath)).toBe(true);
    expect(statSync(diskPath).size).toBeGreaterThan(0);
  });

  it("has no broken local brand or media references in production source", () => {
    const productionFiles = walkFiles(join(projectRoot, "src")).filter(
      (path) =>
        !path.includes(`${join("src", "test")}`) &&
        [".ts", ".tsx", ".css"].includes(extname(path)),
    );
    const assetReferences = new Set<string>();

    for (const path of productionFiles) {
      const source = readFileSync(path, "utf8");
      for (const match of source.matchAll(
        /\/(?:brand|media)\/[A-Za-z0-9._/-]+\.(?:png|jpe?g|webp|svg|mp4)/g,
      )) {
        assetReferences.add(match[0]);
      }
    }

    expect(assetReferences.size).toBeGreaterThan(0);
    for (const assetReference of assetReferences) {
      const diskPath = join(
        publicRoot,
        ...assetReference.split("/").filter(Boolean),
      );
      expect(
        existsSync(diskPath),
        `Missing public asset referenced as ${assetReference}`,
      ).toBe(true);
    }
  });
});

describe("protected source media and production copy", () => {
  it("keeps all source videos ignored by Git and none tracked", () => {
    const sourceDirectory = join(projectRoot, "media-source");
    const sourceVideos = walkFiles(sourceDirectory).filter(
      (path) => extname(path).toLowerCase() === ".mp4",
    );

    expect(sourceVideos).toHaveLength(4);
    expect(
      execFileSync("git", ["ls-files", "--", "media-source"], {
        cwd: projectRoot,
        encoding: "utf8",
      }).trim(),
    ).toBe("");

    for (const sourceVideo of sourceVideos) {
      const repoPath = relative(projectRoot, sourceVideo).replaceAll("\\", "/");
      expect(
        execFileSync("git", ["check-ignore", "--", repoPath], {
          cwd: projectRoot,
          encoding: "utf8",
        }).trim(),
      ).toBe(repoPath);
    }
  });

  it("contains no placeholder copy in production TypeScript", () => {
    const productionFiles = walkFiles(join(projectRoot, "src")).filter(
      (path) =>
        !path.includes(`${join("src", "test")}`) &&
        [".ts", ".tsx"].includes(extname(path)),
    );
    const productionSource = productionFiles
      .map((path) => readFileSync(path, "utf8"))
      .join("\n");

    expect(productionSource).not.toMatch(
      /\b(?:lorem ipsum|coming soon|placeholder copy)\b|نص تجريبي|محتوى تجريبي|قريبًا/i,
    );
  });
});
