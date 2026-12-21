import { formatDate } from "@/lib/dates";
import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "wouter";
import { motion, useScroll, useSpring } from "framer-motion";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ArrowUpRight, Clock, Link2, Check, Linkedin, MessageCircle } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/seo/Head";
import { BreadcrumbSchema } from "@/components/seo/SchemaMarkup";
import { getPostBySlug, blogPosts, type BlogPost as Post } from "@/data/blogPosts";
import { AUTHOR_PHOTOS, authorColor, authorInitials, getAuthor } from "@/data/blogAuthors";

const ease = [0.22, 1, 0.36, 1] as const;
const fmtDate = (iso: string) => formatDate(iso, "long");

/** Same slug rule for the table of contents and the heading ids. */
const toId = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-").slice(0, 80);

/** Plain text of a React children tree (for heading ids). */
function textOf(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node && typeof node === "object" && "props" in node) return textOf((node as { props: { children?: React.ReactNode } }).props.children);
  return "";
}

/** H2 headings from the markdown, for the table of contents. */
function getToc(md: string) {
  return md
    .split("\n")
    .filter((l) => /^##\s+/.test(l))
    .map((l) => l.replace(/^##\s+/, "").replace(/\*\*/g, "").trim())
    .map((text) => ({ text, id: toId(text) }));
}

/* ---------- Article typography ---------- */

const mdComponents: Components = {
  h2: ({ children }) => (
    <h2 id={toId(textOf(children))} className="mt-14 scroll-mt-28 font-display text-[clamp(1.5rem,2.4vw,1.95rem)] font-semibold leading-[1.2] tracking-[-0.02em] text-ink first:mt-0">
      {children}
    </h2>
  ),
  h3: ({ children }) => <h3 className="mt-9 font-display text-[1.3rem] font-semibold leading-snug tracking-[-0.01em] text-ink">{children}</h3>,
  h4: ({ children }) => <h4 className="mt-7 font-display text-[1.1rem] font-semibold text-ink">{children}</h4>,
  p: ({ children }) => <p className="mt-5 text-[17.5px] leading-[1.8] text-ink/75">{children}</p>,
  strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
  a: ({ href, children }) => {
    const external = href?.startsWith("http");
    return (
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="font-medium text-brand underline decoration-brand/30 decoration-2 underline-offset-4 transition-colors hover:decoration-brand"
      >
        {children}
      </a>
    );
  },
  ul: ({ children }) => (
    <ul className="mt-5 space-y-2.5 [&>li]:relative [&>li]:pl-6 [&>li]:text-[17px] [&>li]:leading-[1.75] [&>li]:text-ink/75 [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:top-[0.72em] [&>li]:before:h-1.5 [&>li]:before:w-1.5 [&>li]:before:rounded-full [&>li]:before:bg-brand [&>li]:before:content-['']">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mt-5 list-decimal space-y-2.5 pl-6 marker:font-semibold marker:text-brand [&>li]:pl-1.5 [&>li]:text-[17px] [&>li]:leading-[1.75] [&>li]:text-ink/75">{children}</ol>
  ),
  blockquote: ({ children }) => (
    <blockquote className="mt-8 rounded-r-[16px] border-l-[3px] border-brand bg-brand-soft/60 px-6 py-4 [&>p]:mt-0 [&>p]:text-ink/80">{children}</blockquote>
  ),
  table: ({ children }) => (
    <div className="mt-8 overflow-x-auto rounded-[16px] ring-1 ring-line">
      <table className="w-full min-w-[520px] border-collapse text-left text-[15px]">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-surface">{children}</thead>,
  th: ({ children }) => <th className="border-b border-line px-4 py-3 font-semibold text-ink">{children}</th>,
  td: ({ children }) => <td className="border-b border-line px-4 py-3 align-top text-ink/75 [tr:last-child_&]:border-0">{children}</td>,
  hr: () => <hr className="my-12 border-line" />,
  code: ({ children }) => <code className="rounded-[6px] bg-surface px-1.5 py-0.5 font-mono text-[0.9em] text-ink ring-1 ring-line">{children}</code>,
  pre: ({ children }) => <pre className="mt-6 overflow-x-auto rounded-[16px] bg-[#f6f8fc] p-5 text-[14px] ring-1 ring-line [&_code]:bg-transparent [&_code]:p-0 [&_code]:ring-0">{children}</pre>,
  img: ({ src, alt }) => <img src={src} alt={alt ?? ""} className="mt-8 w-full rounded-[18px]" loading="lazy" />,
};

/* ---------- Pieces ---------- */

function AuthorImage({ name, size }: { name: string; size: number }) {
  const photo = AUTHOR_PHOTOS[name];
  return photo ? (
    <img src={photo} alt="" className="shrink-0 rounded-full object-cover" style={{ width: size, height: size }} />
  ) : (
    <span className="inline-flex shrink-0 items-center justify-center rounded-full font-display font-semibold text-white" style={{ width: size, height: size, fontSize: size * 0.36, backgroundColor: authorColor(name) }} aria-hidden="true">
      {authorInitials(name)}
    </span>
  );
}

/** Contents list that highlights the section currently in view. */
function Toc({ items }: { items: { text: string; id: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  if (!items.length) return null;
  return (
    <nav aria-label="On this page">
      <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-ink/45">On this page</p>
      <ol className="mt-4 border-l border-line">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              title={i.text}
              onClick={(e) => {
                const el = document.getElementById(i.id);
                if (!el) return;
                e.preventDefault();
                const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
                history.replaceState(null, "", `#${i.id}`);
                setActive(i.id);
              }}
              className={`-ml-px block truncate border-l-2 py-[5px] pl-4 text-[13.5px] leading-snug transition-colors ${active === i.id ? "border-brand font-semibold text-ink" : "border-transparent text-ink/55 hover:text-ink"}`}
            >
              {i.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Share({ post }: { post: Post }) {
  const [copied, setCopied] = useState(false);
  const url = `https://www.webnovacrew.com/blog/${post.slug}`;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: nothing to do */
    }
  };
  const btn = "inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink/70 ring-1 ring-line transition-colors hover:text-brand hover:ring-brand/40";
  return (
    <div className="flex items-center gap-3">
      <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-ink/45">Share</p>
      <div className="flex gap-2">
        <button type="button" onClick={copy} className={btn} aria-label="Copy link">{copied ? <Check className="h-4 w-4 text-[#1A9A5B]" /> : <Link2 className="h-4 w-4" />}</button>
        <a className={btn} aria-label="Share on LinkedIn" target="_blank" rel="noopener noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}><Linkedin className="h-4 w-4" /></a>
        <a className={btn} aria-label="Share on WhatsApp" target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${encodeURIComponent(`${post.title} ${url}`)}`}><MessageCircle className="h-4 w-4" /></a>
      </div>
    </div>
  );
}

function AuthorBio({ post }: { post: Post }) {
  const a = getAuthor(post.author.name);
  const more = blogPosts.filter((p) => p.author.name === post.author.name && p.id !== post.id).slice(0, 2);
  return (
    <section aria-label="About the author" className="mt-16 rounded-[28px] bg-surface p-6 ring-1 ring-line sm:p-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
        <AuthorImage name={post.author.name} size={88} />
        <div className="min-w-0 flex-1">
          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-ink/45">Written by</p>
          <p className="mt-1 font-display text-[22px] font-semibold tracking-[-0.01em] text-ink">{post.author.name}</p>
          <p className="text-[14.5px] font-medium text-brand">{post.author.role} at Web Nova Crew</p>
          <p className="mt-3 text-[15.5px] leading-relaxed text-ink/65">
            {post.author.name} works as {/^[aeiou]/i.test(post.author.role) ? "an" : "a"} {post.author.role.toLowerCase()} at Web Nova Crew in Lucknow and writes about {(a?.categories ?? [post.category]).join(", ").toLowerCase()} on this blog.
          </p>
          {more.length > 0 && (
            <div className="mt-5 border-t border-line pt-4">
              <p className="text-[13px] font-semibold text-ink/50">More from {post.author.name.split(" ")[0]}</p>
              <ul className="mt-2 space-y-1.5">
                {more.map((m) => (
                  <li key={m.id}>
                    <Link href={`/blog/${m.slug}`} asChild>
                      <a className="group inline-flex items-start gap-2 text-[15px] font-semibold text-ink transition-colors hover:text-brand">
                        <ArrowUpRight className="mt-1 h-3.5 w-3.5 shrink-0 text-ink/30 group-hover:text-brand" />
                        {m.title}
                      </a>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** One closing call to action: a reply card addressed to the studio, with the article attached. */
function ReplyCTA({ post }: { post: Post }) {
  return (
    <section className="sect pb-20 md:pb-28">
      <div className="wrap">
        <div className="relative isolate overflow-hidden rounded-[32px] bg-brand px-6 py-12 text-white sm:px-12 sm:py-16">
          {/* Arches, echoing the studio's Lucknow motif */}
          <svg className="absolute -right-10 bottom-0 -z-10 h-full w-[60%] max-w-[620px]" viewBox="0 0 600 400" preserveAspectRatio="xMaxYMax meet" fill="none" aria-hidden="true">
            {[140, 200, 260, 320].map((r, i) => (
              <path key={r} d={`M${300 - r} 400 V${400 - r * 0.9} A${r} ${r} 0 0 1 ${300 + r} ${400 - r * 0.9} V400`} stroke="white" strokeOpacity={0.18 - i * 0.03} strokeDasharray={i % 2 ? "4 6" : undefined} />
            ))}
          </svg>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-white/60">Got something like this to build?</p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
                Let's turn the reading into a plan.
              </h2>
              <p className="mt-4 max-w-lg text-[16.5px] leading-relaxed text-white/80">
                Tell us about your project. We reply within 24 hours with next steps and a realistic view of what it takes.
              </p>
            </div>
            {/* Reply card */}
            <div className="lg:col-span-5">
              <div className="rounded-[22px] bg-white p-5 text-ink">
                <p className="flex items-center justify-between text-[12px] text-ink/45">
                  <span>To: <span className="font-semibold text-ink">Web Nova Crew</span></span>
                  <span>Re: {post.category}</span>
                </p>
                <p className="mt-3 line-clamp-2 rounded-[12px] bg-surface px-3.5 py-2.5 text-[13.5px] text-ink/65 ring-1 ring-line">
                  “{post.title}”
                </p>
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  <Link href="/contact" asChild>
                    <a className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-5 text-[14.5px] font-semibold text-white transition-colors hover:bg-brand-deep">
                      Start a project <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </Link>
                  <a href="https://wa.me/919872364476" target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-5 text-[14.5px] font-semibold text-ink ring-1 ring-line transition-colors hover:ring-brand/40">
                    <MessageCircle className="h-4 w-4 text-[#1A9A5B]" /> WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Page ---------- */

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = getPostBySlug(slug || "");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, mass: 0.3 });
  const toc = useMemo(() => (post ? getToc(post.content) : []), [post]);

  if (!post) {
    return (
      <div className="min-h-screen bg-paper font-sans text-ink">
        <Navbar />
        <div className="sect pb-24 pt-40 text-center">
          <h1 className="t-h2">Article not found</h1>
          <p className="t-lead mt-4">The article you're looking for doesn't exist.</p>
          <Link href="/blog" asChild><a className="mt-8 inline-flex h-12 items-center rounded-full bg-brand px-6 font-semibold text-white">Back to the blog</a></Link>
        </div>
        <Footer />
      </div>
    );
  }

  const sameCategory = blogPosts.filter((p) => p.id !== post.id && p.category === post.category);
  const related = [...sameCategory, ...blogPosts.filter((p) => p.id !== post.id && p.category !== post.category)].slice(0, 3);

  return (
    <div className="min-h-screen bg-paper font-sans text-ink">
      <SEO title={post.title} description={post.excerpt} keywords={post.tags.join(", ")} />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://www.webnovacrew.com" },
        { name: "Blog", url: "https://www.webnovacrew.com/blog" },
        { name: post.title, url: `https://www.webnovacrew.com/blog/${post.slug}` },
      ]} />

      {/* Reading progress */}
      <motion.div className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-brand" style={{ scaleX: progress }} aria-hidden="true" />

      <Navbar />

      {/* HERO */}
      <header className="relative overflow-hidden border-b border-line bg-[linear-gradient(180deg,#f8faff_0%,#eef3fe_100%)] pt-[72px]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_30%_30%,rgba(255,255,255,0.95),transparent_70%)]" aria-hidden="true" />
        <div className="sect relative">
          <div className="wrap pb-14 pt-10 text-center sm:pt-14">
            <Link href="/blog" asChild>
              <a className="group inline-flex items-center gap-2 text-[14px] font-semibold text-ink/60 transition-colors hover:text-brand">
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" /> All articles
              </a>
            </Link>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="mx-auto mt-8 max-w-[56rem]">
              <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[14px] text-ink/55">
                <span className="rounded-full bg-white px-3 py-1 font-semibold text-brand ring-1 ring-line">{post.category}</span>
                <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{post.readTime}</span>
              </p>
              <h1 className="mt-5 font-display !text-[clamp(2rem,4.4vw,3.8rem)] !font-semibold !leading-[1.06] tracking-[-0.035em] text-ink">{post.title}</h1>
              <p className="mx-auto mt-5 max-w-[46rem] text-[18px] leading-relaxed text-ink/60">{post.excerpt}</p>
              <div className="mt-8 flex items-center justify-center gap-3.5 text-left">
                <AuthorImage name={post.author.name} size={48} />
                <div>
                  <p className="font-semibold text-ink">{post.author.name}</p>
                  <p className="text-[14px] text-ink/50">{post.author.role} · {fmtDate(post.publishedAt)}</p>
                </div>
              </div>
              <div className="mt-7 flex justify-center"><Share post={post} /></div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* COVER */}
      <div className="sect -mt-px bg-[linear-gradient(180deg,#eef3fe_0%,#eef3fe_50%,#ffffff_50%)]">
        <div className="wrap pt-0">
          <motion.img
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            src={post.image}
            alt={post.title}
            className="aspect-[21/9] w-full rounded-[28px] object-cover ring-1 ring-line"
          />
        </div>
      </div>

      {/* BODY */}
      <div className="sect pb-16 pt-14 md:pt-20">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-0">
          {/* Sidebar: contents only. Sticky when the list fits on screen, so it never gets cut off. */}
          <aside className="hidden lg:col-span-3 lg:block lg:pr-10">
            <div className="lg:top-28 lg:[@media(min-height:700px)]:sticky">
              <Toc items={toc} />
            </div>
          </aside>

          {/* Article */}
          <article className="min-w-0 lg:col-span-8 lg:col-start-4 xl:col-span-7 xl:col-start-4">
            <Markdown remarkPlugins={[remarkGfm]} components={mdComponents}>
              {post.content.trim()}
            </Markdown>
            <div className="mt-14 flex flex-wrap items-center gap-2 border-t border-line pt-6">
              <span className="mr-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-ink/45">Topics</span>
              {post.tags.map((t) => (
                <span key={t} className="rounded-full bg-surface px-2.5 py-1 text-[12.5px] font-medium text-ink/70 ring-1 ring-line">{t}</span>
              ))}
            </div>
            <AuthorBio post={post} />
          </article>
        </div>
      </div>

      {/* RELATED */}
      {related.length > 0 && (
        <section className="sect panel-y border-t border-line bg-tint-plain">
          <div className="wrap">
            <h2 className="t-h2">Keep reading</h2>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <li key={r.id}>
                  <Link href={`/blog/${r.slug}`} asChild>
                    <a className="group flex h-full flex-col rounded-[24px] bg-white p-2.5 ring-1 ring-line transition-[box-shadow] hover:ring-brand/30">
                      <span className="relative block aspect-[16/10] overflow-hidden rounded-[18px]">
                        <img src={r.image} alt={r.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" loading="lazy" />
                      </span>
                      <span className="flex flex-1 flex-col px-3 pb-3 pt-5">
                        <span className="text-[12.5px] font-semibold text-brand">{r.category}</span>
                        <span className="mt-2 line-clamp-2 font-display text-[18px] font-semibold leading-snug text-ink transition-colors group-hover:text-brand">{r.title}</span>
                        <span className="flex-1" aria-hidden="true" />
                        <span className="mt-4 text-[13px] text-ink/45">{r.readTime}</span>
                      </span>
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <div className="pt-16 md:pt-20" />
      <ReplyCTA post={post} />
      <Footer />
    </div>
  );
}
