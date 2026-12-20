import { build as esbuild } from "esbuild";
import { execSync } from "child_process";
import { build as viteBuild } from "vite";
import { rm, readFile } from "fs/promises";
import { prerenderSeo } from "./prerender-seo.mjs";

// server deps to bundle to reduce openat(2) syscalls
// which helps cold start times
const allowlist = [
  "@google/generative-ai",
  "@neondatabase/serverless",
  "axios",
  "connect-pg-simple",
  "cors",
  "date-fns",
  "drizzle-orm",
  "drizzle-zod",
  "express",
  "express-rate-limit",
  "express-session",
  "jsonwebtoken",
  "memorystore",
  "multer",
  "nanoid",
  "nodemailer",
  "openai",
  "passport",
  "passport-local",
  "stripe",
  "uuid",
  "ws",
  "xlsx",
  "zod",
  "zod-validation-error",
];

async function buildAll() {
  await rm("dist", { recursive: true, force: true });
  await rm("dist-server", { recursive: true, force: true });

  console.log("building client...");
  await viteBuild();

  console.log("building SSR bundle for prerendering...");
  try {
    execSync("npx vite build --ssr src/ssr-entry.tsx --outDir ../dist-ssr --emptyOutDir", {
      stdio: "inherit",
    });
  } catch (err) {
    console.error("[ssr] build failed, continuing without server-rendered bodies:", err);
  }

  console.log("writing per-route HTML and sitemap...");
  try {
    await prerenderSeo("dist");
  } catch (err) {
    // Never fail a deploy because the SEO pre-render step broke.
    console.error("[prerender-seo] skipped:", err);
  }

  console.log("building server...");
  const pkg = JSON.parse(await readFile("package.json", "utf-8"));
  const allDeps = [
    ...Object.keys(pkg.dependencies || {}),
    ...Object.keys(pkg.devDependencies || {}),
  ];
  const externals = allDeps.filter((dep) => !allowlist.includes(dep));

  await esbuild({
    entryPoints: ["server/index.ts"],
    platform: "node",
    bundle: true,
    format: "cjs",
    outfile: "dist-server/index.cjs",
    define: {
      "process.env.NODE_ENV": '"production"',
    },
    minify: true,
    external: externals,
    logLevel: "info",
  });
}

buildAll().catch((err) => {
  console.error(err);
  process.exit(1);
});
