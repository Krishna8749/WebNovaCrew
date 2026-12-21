// Writes one real HTML file per route, with that route's own title, description,
// canonical and social tags in the markup the server sends.
// Without this every URL served the homepage's head, so search engines saw the
// whole site as one page.
import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";

const SITE = "https://www.webnovacrew.com";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function setTag(html, pattern, replacement) {
  if (pattern.test(html)) return html.replace(pattern, replacement);
  return html.replace("</head>", replacement + "\n</head>");
}

const ORG_ID = SITE + "/#organization";

function titleCase(slug) {
  return slug
    .split("-")
    .map((w) => (/^\d+$/.test(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");
}

// Crawlers should not need to run the bundle to see who we are or how a page
// sits under the homepage. This goes into the HTML we send, not the DOM.
function buildSchema(route, meta) {
  const url = route === "/" ? SITE + "/" : SITE + route;
  const graph = [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "Web Nova Crew Technologies",
      alternateName: "Web Nova Crew",
      url: SITE,
      logo: SITE + "/logo.png",
      image: SITE + "/og-image.jpg",
      description:
        "Web Nova Crew Technologies is a website and app development company in Lucknow, India. We build websites, mobile apps and AI agents for businesses in India and Kuwait.",
      telephone: "+91-98723-64476",
      email: "info@webnovacrew.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "2nd Floor, Shree Plaza Complex, Vikas Nagar, Ring Road",
        addressLocality: "Lucknow",
        addressRegion: "Uttar Pradesh",
        postalCode: "226022",
        addressCountry: "IN",
      },
      geo: { "@type": "GeoCoordinates", latitude: 26.8467, longitude: 80.9462 },
      areaServed: [
        { "@type": "Country", name: "India" },
        { "@type": "Country", name: "Kuwait" },
      ],
      sameAs: [
        "https://www.linkedin.com/company/web-nova-crew",
        "https://x.com/WebNovaCrew",
        "https://www.instagram.com/web_nova_crew",
        "https://www.facebook.com/61575876269804",
      ],
    },
    {
      "@type": "WebSite",
      "@id": SITE + "/#website",
      url: SITE,
      name: "Web Nova Crew Technologies",
      publisher: { "@id": ORG_ID },
      inLanguage: "en",
    },
  ];

  if (route !== "/") {
    const parts = route.split("/").filter(Boolean);
    const items = [{ "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" }];
    parts.forEach((part, i) => {
      const isLast = i === parts.length - 1;
      items.push({
        "@type": "ListItem",
        position: i + 2,
        name: isLast && meta && meta.title ? meta.title.split("|")[0].split(" - ")[0].trim() : titleCase(part),
        item: SITE + "/" + parts.slice(0, i + 1).join("/"),
      });
    });
    graph.push({ "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: items });
  }

  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return `<script type="application/ld+json">${json}</script>`;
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

  const schema = buildSchema(route, meta);
  if (out.includes("</head>")) out = out.replace("</head>", schema + "\n  </head>");
  else out += schema;

  return out;
}

async function loadRenderer() {
  const entry = path.join(process.cwd(), "dist-ssr", "ssr-entry.js");
  if (!fs.existsSync(entry)) return null;
  const mod = await import(pathToFileURL(entry).href);
  return typeof mod.renderToHtml === "function" ? mod.renderToHtml : null;
}

export async function prerenderSeo(distDir) {
  const indexPath = path.join(distDir, "index.html");
  const shell = fs.readFileSync(indexPath, "utf-8");
  const renderToHtml = await loadRenderer();
  let rendered = 0;
  const routes = JSON.parse(fs.readFileSync(path.join(process.cwd(), "script", "routes.json"), "utf-8"));

  let written = 0;
  for (const [route, meta] of Object.entries(routes)) {
    let html = buildHead(shell, route, meta);
    if (renderToHtml) {
      try {
        const body = await renderToHtml(route);
        if (body && body.length > 500) {
          html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
          rendered++;
        }
      } catch (err) {
        console.error(`[prerender-seo] body render failed for ${route}:`, err);
      }
    }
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

  console.log(`[prerender-seo] wrote ${written} route HTML files (${rendered} with server-rendered body) and sitemap.xml with ${urls.length} URLs`);
}
