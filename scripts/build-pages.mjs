import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const root = process.cwd();
const apiDir = path.join(root, "src", "app", "api");
const hiddenApiDir = path.join(
  root,
  "src",
  "app",
  "_api_disabled_for_static_export"
);
const outDir = path.join(root, "out");
const nojekyllFile = path.join(outDir, ".nojekyll");

const metadataRoutes = [
  path.join(root, "src", "app", "sitemap.ts"),
  path.join(root, "src", "app", "robots.ts"),
  path.join(root, "src", "app", "opengraph-image.tsx"),
];

const hadApiDir = fs.existsSync(apiDir);
const originalFiles = new Map();

try {
  // Static export does not support POST Route Handlers.
  if (hadApiDir) {
    fs.renameSync(apiDir, hiddenApiDir);
  }

  // Static export requires `export const dynamic = "force-static"` on metadata routes,
  // whereas Next 16 `cacheComponents` disallows `dynamic` during standard builds.
  for (const filePath of metadataRoutes) {
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, "utf8");
      originalFiles.set(filePath, content);
      if (!content.includes("force-static")) {
        fs.writeFileSync(
          filePath,
          `export const dynamic = "force-static";\n${content}`,
          "utf8"
        );
      }
    }
  }

  execSync("npx next build", {
    stdio: "inherit",
    env: {
      ...process.env,
      STATIC_EXPORT: "true",
      NEXT_PUBLIC_STATIC_EXPORT: "true",
    },
  });

  if (fs.existsSync(outDir)) {
    fs.writeFileSync(nojekyllFile, "");
  }
} finally {
  for (const [filePath, content] of originalFiles.entries()) {
    fs.writeFileSync(filePath, content, "utf8");
  }
  if (hadApiDir && fs.existsSync(hiddenApiDir)) {
    fs.renameSync(hiddenApiDir, apiDir);
  }
}
