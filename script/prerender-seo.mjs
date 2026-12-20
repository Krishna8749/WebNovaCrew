// Writes one real HTML file per route, with that route's own title, description,
// canonical and social tags in the markup the server sends.
// Without this every URL served the homepage's head, so search engines saw the
// whole site as one page.
import fs from "fs";
import path from "path";

const SITE = "https://www.webnovacrew.com";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function setTag(html, pattern, replacement) {
  if (pattern.test(html)) return html.replace(pattern, replacement);
  return html.replace("</head>", replacement + "\n</head>");
}

function buildHead(html, route, meta) {
  const url = route === "/" ? SITE + "/" : SITE + route;
  const title = esc(meta.title);
  const desc = esc(meta.description || "");
  let out = html;

  out = setTag(out, /<title>[^<]*<\/title>/, `<title>${title}</title>`);
  out = setTag(out, /<meta name="title" content="[^"]*"\s*\/?>/, `<meta name="title" content="${title}" />`);
  out = setTag(out, /<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${desc}" />`);
  out = setTag(out, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`);

  out = setTag(out, /<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${title}" />`);
  out = setTag(out, /<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${desc}" />`);
  out = setTag(out, /<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}" />`);

  out = setTag(out, /<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${title}" />`);
  out = setTag(out, /<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${desc}" />`);
  out = setTag(out, /<meta name="twitter:url" content="[^"]*"\s*\/?>/, `<meta name="twitter:url" content="${url}" />`);

  return out;
}

export async function prerenderSeo(distDir) {
  const indexPath = path.join(distDir, "index.html");
  const shell = fs.readFileSync(indexPath, "utf-8");
  const routes = JSON.parse(fs.readFileSync(path.join(process.cwd(), "script", "routes.json"), "utf-8"));

  let written = 0;
  for (const [route, meta] of Object.entries(routes)) {
    const html = buildHead(shell, route, meta);
    if (route === "/") {
      fs.writeFileSync(indexPath, html);
      written++;
      continue;
    }
    const dir = path.join(distDir, route.replace(/^\//, ""));
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), html);
    written++;
  }

  const urls = Object.keys(routes).sort();
  const today = new Date().toISOString().slice(0, 10);
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((r) => {
      const loc = r === "/" ? SITE + "/" : SITE + r;
      const priority = r === "/" ? "1.0" : r.split("/").length > 2 ? "0.6" : "0.8";
      return `  <url><loc>${loc}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>${priority}</priority></url>`;
    }),
    "</urlset>",
    "",
  ].join("\n");
  fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemap);

  console.log(`[prerender-seo] wrote ${written} route HTML files and sitemap.xml with ${urls.length} URLs`);
}
