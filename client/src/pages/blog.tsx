import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/seo/Head";
import { LocalBusinessSchema, BreadcrumbSchema } from "@/components/seo/SchemaMarkup";
import { blogPosts, blogCategories, type BlogPost } from "@/data/blogPosts";
import { BLOG_AUTHORS, AUTHOR_PHOTOS, authorColor, authorInitials } from "@/data/blogAuthors";

const ease = [0.22, 1, 0.36, 1] as const;
const fmtDate = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
const slugOf = (category: string) => category.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-");
const AUTHORS = BLOG_AUTHORS;

function Avatar({ name, size = 32 }: { name: string; size?: number }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full font-display font-semibold text-white"
      style={{ width: size, height: size, fontSize: size * 0.36, backgroundColor: authorColor(name) }}
      aria-hidden="true"
    >
      {authorInitials(name)}
    </span>
  );
}

/* ---------- Hero ---------- */

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-[linear-gradient(180deg,#f8faff_0%,#eef3fe_100%)] pt-[72px]">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_70%_at_20%_35%,rgba(255,255,255,0.95),transparent_70%)]" />
        <div className="absolute right-[-8%] top-[8%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(47,91,234,0.12),transparent_65%)]" />
      </div>
      <div className="sect relative">
        <div className="wrap grid gap-12 pb-16 pt-14 sm:pt-20 lg:grid-cols-12 lg:items-end lg:gap-0 lg:pb-20 lg:pt-24">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="text-center lg:col-span-7 lg:pr-16 lg:text-left">
            <p className="text-sm font-medium text-ink/50">Blog · {blogPosts.length} articles</p>
            <h1 className="mt-4 font-display !text-[clamp(2.3rem,4.6vw,4.4rem)] !font-medium !leading-[1.05] tracking-[-0.04em] text-ink">
              Insights on <span className="font-semibold text-brand">web development</span> &amp; technology
            </h1>
            <p className="t-lead mx-auto mt-6 max-w-[32rem] lg:mx-0">
              Articles, tutorials and guides on web, mobile, SEO and AI, written by the people who build them.
            </p>
          </motion.div>

          {/* Two authors: portraits in arches, the second set lower, with a "Written by" tag between */}
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15, ease }} className="lg:col-span-5">
            <div className="relative mx-auto grid max-w-[440px] grid-cols-2 gap-4 lg:mr-0">
              {AUTHORS.slice(0, 2).map((a, i) => (
                <figure key={a.name} className={i === 1 ? "mt-12" : ""}>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[50%_50%_22px_22px/37.5%_37.5%_22px_22px] bg-surface ring-1 ring-line">
                    {AUTHOR_PHOTOS[a.name] ? (
                      <img src={AUTHOR_PHOTOS[a.name]} alt={`${a.name}, ${a.role}`} className="h-full w-full object-cover" />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center"><Avatar name={a.name} size={72} /></span>
                    )}
                    <span className="absolute bottom-3 left-3 rounded-full bg-white px-2.5 py-1 text-[12px] font-semibold text-brand">
                      {a.count} {a.count === 1 ? "article" : "articles"}
                    </span>
                  </div>
                  <figcaption className="mt-3 px-1">
                    <span className="block font-display text-[17px] font-semibold text-ink">{a.name}</span>
                    <span className="block text-[13px] text-ink/55">{a.role}</span>
                  </figcaption>
                </figure>
              ))}
              <span className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 -rotate-6 whitespace-nowrap rounded-full bg-brand px-3.5 py-1.5 text-[12px] font-semibold text-white ring-4 ring-[#f3f6fe]">
                Written by
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Cards ---------- */

function Meta({ post }: { post: BlogPost }) {
  return (
    <span className="flex items-center gap-3 text-[13px] text-ink/50">
      <Avatar name={post.author.name} size={26} />
      <span className="font-medium text-ink/75">{post.author.name}</span>
      <span aria-hidden="true">·</span>
      <span>{fmtDate(post.publishedAt)}</span>
    </span>
  );
}

/** Grid card: inset image with an index number, title, excerpt and byline. */
function PostCard({ post, index }: { post: BlogPost; index: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease }}
    >
      <Link href={`/blog/${post.slug}`}>
        <a className="group flex h-full flex-col rounded-[24px] bg-white p-2.5 ring-1 ring-line transition-[box-shadow] hover:ring-brand/30">
          <span className="relative block aspect-[16/10] overflow-hidden rounded-[18px]">
            <img src={post.image} alt={post.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]" loading="lazy" />
            <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-ink">No. {String(index + 1).padStart(2, "0")}</span>
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11.5px] font-semibold text-ink">
              <Clock className="h-3 w-3" />{post.readTime}
            </span>
          </span>
          <span className="flex flex-1 flex-col px-3 pb-3 pt-5">
            <span className="text-[12.5px] font-semibold text-brand">{post.category}</span>
            <span className="mt-2 line-clamp-2 font-display text-[19px] font-semibold leading-snug tracking-[-0.01em] text-ink">
              <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1.5px]">{post.title}</span>
            </span>
            <span className="mt-2 line-clamp-2 text-[14.5px] leading-relaxed text-ink/55">{post.excerpt}</span>
            <span className="flex-1" aria-hidden="true" />
            <span className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
              <Meta post={post} />
              <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/30 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
            </span>
          </span>
        </a>
      </Link>
    </motion.li>
  );
}

/* ---------- Page ---------- */

export default function Blog() {
  const [category, setCategory] = useState("all");
  const posts = blogPosts.filter((p) => category === "all" || slugOf(p.category) === category);
  const usedCategories = blogCategories.filter((c) => c.slug === "all" || blogPosts.some((p) => slugOf(p.category) === c.slug));

  return (
    <div className="min-h-screen bg-paper font-sans text-ink">
      <SEO
        title="Blog - Web Development, SEO & Tech Insights"
        description="Read the latest articles on web development, mobile app development, SEO strategies, UI/UX design, and technology trends from Web Nova Crew."
        keywords="web development blog, mobile app development articles, SEO tips, UI/UX design trends, tech blog india, programming tutorials, react tutorials, flutter guides"
      />
      <LocalBusinessSchema />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://www.webnovacrew.com" },
        { name: "Blog", url: "https://www.webnovacrew.com/blog" },
      ]} />

      <Navbar />
      <Hero />

      {/* ALL ARTICLES */}
      <section className="sect panel-y">
        <div className="wrap">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="t-h2">All articles</h2>
            <div className="inline-flex max-w-full gap-1 self-start overflow-x-auto rounded-full bg-white p-1 ring-1 ring-line lg:self-auto" role="tablist" aria-label="Filter by category">
              {usedCategories.map((c) => {
                const on = category === c.slug;
                return (
                  <button
                    key={c.slug}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setCategory(c.slug)}
                    className={`relative shrink-0 rounded-full px-4 py-2 text-[14px] font-semibold transition-colors ${on ? "text-white" : "text-ink/60 hover:text-ink"}`}
                  >
                    {on && <motion.span layoutId="blog-cat" className="absolute inset-0 rounded-full bg-brand" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                    <span className="relative">{c.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => <PostCard key={p.id} post={p} index={i} />)}
          </ul>
          {posts.length === 0 && <p className="py-12 text-center text-ink/50">No articles in this category yet.</p>}
        </div>
      </section>

      <Footer />
    </div>
  );
}
