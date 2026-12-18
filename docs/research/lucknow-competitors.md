# Lucknow competitor research (web / app / software / digital marketing)

Date: 2026-12-12. Purpose: learn patterns from local competitors for the Web Nova Crew redesign, without copying wording or layout.
Raw HTML and sitemaps: `C:\Users\BIPIN~1.WIN\AppData\Local\Temp\claude\9fe34cd0ef5ae199\d1787a9d-22a7-4655-8f42-80e3b4526e42\scratchpad\research-lko\` (inner pages in the sibling `inner\` folder). Nothing saved in the repo except this report.

## Method and honest limits

- WebSearch (standard) is US-only and for all 5 queries returned almost entirely directories and self-published blogs: IndiaMART, GoodFirms, Clutch, DesignRush, TechBehemoths, Semrush Agency Partners, YourStory, Medium, DEV, SlideShare, Issuu, Google Business Profiles. These are the SERP features to expect on page 1 and are not competitors we can out-design. They are a signal that "best X in Lucknow" listicles and directory profiles crowd the results.
- **Organic positions could not be verified.** The search tool did not return ranked organic agency homepages, so "ranked for" below means "named in the Lucknow results for that query (directories, blogs, Google Business listings)". Treat positions as unverified. Re-check with Search Console or a rank tracker from an Indian IP before relying on them.
- Sites were chosen from names surfaced by the searches. Sites that blocked or failed (403/timeouts/placeholder) were skipped: digicoders.com (403), brandywap.com (403), digisensy.com (500), sigmait.in (placeholder "launching soon" page), alightway, thinktrekwebsoft, lucidsoftech (redirect only), agho.in, synergyinfoware.
- Home pages and 1 to 2 inner pages were fetched with plain curl (HTML only, JavaScript not executed). Several sites are React/Next, so some sections may render client-side and not appear in the fetched HTML. Colours and fonts come from CSS and link tags in the HTML; imagery style and animation are inferred from libraries found in the markup, not from screenshots. Experience and trust figures are the sites' own claims.
- 11 sites analysed in detail (target was 10 to 12). Sigma IT excluded as a non-site.

## Master table

| # | Site | Appeared for (unverified position) | Stack | Title tag | H1 | Schema (JSON-LD) | Sitemap URLs |
|---|------|------------------------------------|-------|-----------|----|------------------|-------------|
| 1 | jamtechtechnologies.com (Jamtech) | software company / website dev (Medium promo + own site) | custom, lib: swiper, three | IT Services Company in Lucknow & India \| 1000+ Clients | AI-Powered IT Services Company in Lucknow Trusted by 1000+ Clients | Organization, WebSite, Certification, QuantitativeValue, Place | 343 (insights 119, integrations 78, hire 26, technologies 24, portfolios 21, industry 10) |
| 2 | rankontechnologies.com (RankON) | SEO company (Semrush partner listing) | WordPress | Full-Service Digital Marketing Company In India \| RankON | Award Winning SEO and Digital Marketing Agency in India | Organization, WebSite, FAQPage, Person, SearchAction | 269 (seo-services 33, case-study 22, website-development-services 11, packages, smm) |
| 3 | brandstailer.com (Brandstailer) | digital marketing / SEO | custom | Digital Marketing Agency in India \| Brandstailer | Digital Marketing Agency in India | WebSite, WebPage, FAQPage, Service, OfferCatalog, ItemList, Person, PropertyValue | 71 (case-studies 10, blog 9, ~31 Lucknow-targeted URLs) |
| 4 | mindyouinfotech.com (Mind You Infotech) | app development (Clutch/IndiaMART) | Tailwind/Next-like | Mind You Infotech \| Software Development Outsourcing Partner | We Build Digital Solutions That Move Your Business Forward | Organization, WebSite, Service (inner) | 254 (country pages USA/Australia/Oman 13 each, 22 Lucknow URLs, services 7, products 5, portfolio 3) |
| 5 | digitalnawab.com (Digital Nawab) | digital marketing agency | Next.js | Digital Marketing Agency in Lucknow \| Digital Nawab | Digital Marketing Agency in Lucknow for Business Growth | FAQPage only | 29 (service 8, blog 8, 3 Lucknow URLs) |
| 6 | digitalninjalabs.com (Digital Ninja Labs) | digital marketing agency | Next.js | Digital Ninja Labs \| Digital Ninja Labs (generic) | We build that generate leads. (broken sentence) | none found | 25 (portfolio 17, services 3) |
| 7 | duplextech.com (Duplex Technologies) | software/app (own "Top 10" blogs rank itself) | custom/PHP-like, AOS + owl-carousel | India's Leading Information Technology Company - Duplex Technologies | Delivering Customize Business Solutions | LocalBusiness, AggregateRating, Product | sitemap not found |
| 8 | strikeit.in (StrikeIT) | SEO / website dev (TechBehemoths) | WordPress + Astra, WP 5.8 | StrikeIT: Web Development & Digital Marketing Company | StrikeIT - Your Digital Marketing Partner | ProfessionalService, Service, OfferCatalog, BreadcrumbList | 17 (blogs 11, 2 city-landing pages) |
| 9 | ferryinfotech.com (Ferry Infotech) | software/app (IndiaMART) | static/PHP, AOS, swiper | Top Software Development Company in Lucknow \| Ferry Infotech | Top Software Company in Lucknow for Web, App & Digital Solutions | LocalBusiness, Service, OfferCatalog | 17 (one page per service) |
| 10 | apptechcore.com (AppTechCore) | app development (Clutch; Noida + Lucknow) | static HTML | AppTechCore \| Mobile App Development Company in Noida & Lucknow | We Build Mobile Apps & Websites That Grow Your Business | LocalBusiness, Organization, FAQPage | 8 |
| 11 | ekanatechnologies.com (Ekana) | web/software (IndiaMART, Clutch-like listings) | Next.js | Ekana Technologies \| Software, AI & Telecom Services | none (no H1) | none | sitemap not found |

Notes: Ekana's H1 is missing, Digital Ninja Labs' title is "X | X", and Sigma IT's live page is a GoDaddy placeholder. These are easy wins to outdo.

## Per-site notes

**1. Jamtech** (inner: /portfolios/tovapulse). Home order (from headings): hero with "1000+" claim, "trusted by" logos/stats, software-dev pitch, tech stack, "what we do" service cards, vertical/industry cards (travel, insurance, agriculture, HR, EdTech, fintech, e-com, health, legal), audience segments (startups, NGOs, government, mid-scale), client success stories, own AI/CRM products (BYOKCALL, BULLCRM, ReplyMind AI), security/compliance section, "talk to our Lucknow engineers" CTA, contact, People-Also-Ask FAQ, latest insights. Portfolio: individual page per app with SEO title and Article schema (e.g. an AI wearable-health app). Claims: 1000+ projects/clients, 10+ years, ISO 9001, ISO 27001, CMMI. Palette: dark navy (#0f172a, #152840) with cyan (#17c0de); system-ui font stack (no webfont). Good: the only one with AI products and industry pages, big content engine (119 insights, 78 integration pages). Weak: very long, keyword-stuffed H2s ("IT services company" repeated), generic positioning, ~630 KB HTML.

**2. RankON** (inner: /case-study/, seo-services pages). Order: hero, stats (500+ clients, 1000+ projects), agency partnership/white-label, services (SEO, PPC, web, social, Google Ads, maintenance), why-us (six points), team with founder bios and years, case studies (clinic Google Ads, used-car SEO, UK client), testimonials, press ("in the news"), awards, appointment form, FAQ, blog. Claims: 14+ years, 500+ clients, 1,000+ projects, Google Partner, Clutch, Semrush partner. Colour: green accent (#1caa00) on white; WordPress. Good: deepest service/case-study architecture (33 SEO service pages, 22 case studies, 29+ packages/service pages), named founders, awards and press. Weak: heavy page (380 KB), stock-template look, "India" not Lucknow in title.

**3. Brandstailer** (inner: /best-seo-services-in-lucknow, /case-studies/...healthcare). Home is short: hero "we make leads", free growth plan form, "who is Brandstailer", results. Orange/red (#fe4c1c) and blue (#04449f). Rich schema (Service, OfferCatalog, FAQPage, Person). Location strategy: ~31 Lucknow-targeted URLs. Service page order: free-plan form, intro, why Lucknow needs SEO in 2026, why us, services, industries, process, packages (with prices shown), SEO vs paid ads, campaign proof, office in Lucknow, FAQ, CTA. Case-study format: project overview and client snapshot, challenge, approach and strategy, what we did, analytics showcase, results (follower growth 1.5K to 183K+ claimed), "why it worked", lessons learned, FAQ. Good: the best case-study structure of the set, including "lessons learned"; published packages. Weak: homepage title says India while ranking attempts say Lucknow; location pages look templated.

**4. Mind You Infotech** (inner: /portfolio, /services/web-development). Home order: hero, "technology should solve problems" statement, services (custom software, web, mobile, AI and automation, SaaS/CRM, digital marketing), own products (CRM, school management, transport, cold storage), industries (enterprise, education, logistics, e-com, health, startups), why-us four points, tech stack, 4-step process (discover, plan and design, develop, deploy and support), markets served (India, US, Australia, Oman), CTA. Claims: 500+ happy clients, ISO 9001. Fonts: Plus Jakarta Sans and Space Grotesk; blue (#2563eb) on white/navy. Service pages carry Service schema, FAQ, process. Good: clean modern copy, industry and own-product sections, country pages (13 each for USA, Australia, Oman) mirror our Kuwait angle. Weak: portfolio page is thin (3 portfolio URLs), no case-study depth, no named people.

**5. Digital Nawab.** Next.js. Order: hero, services/city selector, brand strip ("India based agency"), four values (local expertise, creative team, transparent, client focused), solutions, tools and technologies, contact form, map and head office, FAQ. Dark (#0D0D0F) with cyan (#18CCFC) and purple (#6344F5/#AE48FF) gradients; Caveat script font accent. Good: dark gradient style, city pages, packages page. Weak: no portfolio or case studies on home, no stats, FAQPage as only schema.

**6. Digital Ninja Labs.** Next.js. Order: hero, strategy statement, services (web, video, social, performance), 4-step Plan/Design/Launch/Optimize, portfolio cards (catering, palace, associates), Strategy/Execute/Scale, results/trust, blog (brand-first websites, performance, AI in creative production), consultation CTA, footer. Navy (#060922) and bright blue (#09aff4); Material Symbols icons; Georgia serif accent. Claims 150+ projects. Good: 17 portfolio items, a portfolio detail page per project. Weak: broken H1 ("We build that generate leads."), duplicate title, no schema, portfolio detail page returned a 500 error and shows "undefined" in the description.

**7. Duplex Technologies.** Order: hero, "500+ apps" banner, about, services, tech logos, delivered projects, why-us, counters (256+ projects, 316+ clients, 10+ years, 95%+ satisfaction), testimonials, ISO and brand logos, contact. Montserrat; grey-blue palette; AOS and owl-carousel (older carousel libraries). Schema includes AggregateRating and Product, which is risky. Publishes "Top 10 ... in Lucknow" blogs that rank itself. Weak: dated carousel UI, inconsistent experience claims (8, 10 and 20+ years on one page), no sitemap.

**8. StrikeIT.** WordPress (Astra, Elementor-like), Poppins/Open Sans/Roboto Slab, blue (#0274be). Thin home: hero, "How can we help", clients, "featured in" press, contact. Has two dedicated pages ("digital-marketing-company-in-lucknow", "seo-company-in-lucknow") and good schema (ProfessionalService, BreadcrumbList). Weak: outdated WordPress 5.8, generic template.

**9. Ferry Infotech.** Home order: hero, 13+ years, innovation/simplicity, services, software and apps showcase (own products), team photo grid (13 named people), 3-step process, FAQ, "890+ clients" stat, social feed, blog. Plus Jakarta Sans and Inter, blue (#015FC9). One page per service. Good: named team grid, own products. Weak: lorem-ipsum-style blog filler ("It is a long established fact..."), social-feed widget.

**10. AppTechCore.** Static HTML, yellow-lime (#eefb13) on near-black (#12141a), animate.css, swiper. Order: hero, core services (hybrid, native, web), why-us counters (10+ years, 500+ projects), contact, delivery results, portfolio, testimonials, recent work, insights, FAQ, hire CTA. Only 8 URLs. Good: bold dark/yellow look, FAQPage and LocalBusiness schema, covers app terms plainly. Weak: tiny site, counters render as "0" without JS, no case studies.

**11. Ekana Technologies.** Next.js. Order: hero, insights, innovation pitch, service/support, partnerships, "how Ekana turns ideas into digital solutions", tech logo marquee (Google Cloud, Azure, Docker, Kubernetes, Laravel, React, HubSpot, Salesforce, WordPress, OpenAI, Anthropic, Gemini, Deepgram). Claims ISO 9001, MSME, Startup India. Notable: the only one naming AI vendors on the home page (telecom + AI automation). Weak: no H1, no schema, no case studies, generic copy.

## Synthesis

### 1. Common section patterns

Table stakes (found on 6 or more of the 11):
1. Hero with a service plus "Lucknow/India" keyword headline and a CTA button.
2. Services grid or list (11/11).
3. Stats/counters (years, projects, clients) (9/11: Jamtech, RankON, Duplex, Mind You, Ferry, AppTechCore, DNL, Brandstailer, Ekana implied).
4. Tech stack or tools logos (Jamtech, Duplex, Mind You, Ekana, Digital Nawab, Ferry).
5. Testimonials or client logos (RankON, Duplex, AppTechCore, StrikeIT, DNL, Jamtech).
6. Process (3 to 4 steps) (Mind You, Ferry, DNL, Brandstailer service pages, RankON).
7. FAQ section, often with FAQPage schema (Digital Nawab, RankON, Brandstailer, AppTechCore, Jamtech, Ferry, Mind You inner pages).
8. Contact form and CTA near footer, plus address/map.
9. Blog or "insights" teaser.

Rare but strong:
- Industries/verticals as cards (Jamtech, Mind You).
- Own products (Jamtech AI/CRM, Mind You, Ferry).
- Named team with years of experience (RankON, Ferry).
- Case studies with a full structure including "lessons learned" (Brandstailer) or a detail page per project (Jamtech).
- Published pricing/packages (Brandstailer, RankON, Digital Nawab).
- Country pages (Mind You: USA, Australia, Oman).
- Compliance/security section (Jamtech), awards and press (RankON).
- Free audit/growth plan form in the hero (Brandstailer).

### 2. Typical UI and font choices (so we can look different)

- Colours: blue on white (Mind You, Ferry, StrikeIT, DNL, Jamtech cyan/navy) is the default. Dark mode with neon accent exists but is rare (Digital Nawab purple/cyan, AppTechCore yellow). Orange/red (Brandstailer) and green (RankON) appear once each.
- Fonts: Plus Jakarta Sans (Mind You, Ferry), Inter, Montserrat, Poppins, Open Sans, Roboto Slab, system-ui. Nobody uses a distinctive display face or a variable-font identity.
- Imagery: no screenshots taken. From markup: template carousels (owl, swiper), AOS fade-ins, animate.css, some three.js includes. Likely stock-photo and icon-card heavy. Expect low differentiation.
- To stand apart: avoid blue-on-white and Plus Jakarta/Inter/Poppins; choose a distinct palette and display font; replace stock photos with real product/UI mockups, diagrams and actual code or workflow visuals; use restrained purposeful motion.

### 3. Keyword patterns

- Titles: "[Service] Company in Lucknow | Brand" (Ferry, Digital Nawab, Mind You inner); "... in India" for broader reach (RankON, Brandstailer, Jamtech "Lucknow & India"). Stat in the title (Jamtech "1000+ Clients") is unusual.
- H1s: city + service + benefit ("Digital Marketing Agency in Lucknow for Business Growth", "Top Software Company in Lucknow for Web, App & Digital Solutions"); trust stat in H1 (Jamtech). Several H1s are generic or broken.
- H2s: repeated head-term stuffing ("IT Services Company ...") on Jamtech; question-style FAQ H2s; "Why choose us", "Our process", "Industries we serve", "[Service] in Lucknow" blocks on Brandstailer.
- Location strategy: Brandstailer (~31 Lucknow URLs), Mind You (22 Lucknow plus country pages), StrikeIT (service-in-Lucknow pages). Most others have none.
- Almost nobody targets "AI agent / chatbot / AI automation company in Lucknow" or "GEO/AEO" terms. Only Jamtech and Ekana mention AI substantively.

### 4. Gaps nobody fills well

- AI agents, chatbots and automation as a main offer (only Jamtech/Ekana touch it, with no dedicated proof).
- Real case-study depth: baseline, scope, stack, timeline, cost range, outcome with a named metric, and what went wrong. Only Brandstailer comes close, and only for social growth. App and web firms show thumbnails with no results.
- Transparent process and pricing: few publish packages (and none for apps/AI); no one shows timelines, team roles, or a typical project plan in detail.
- Speed and performance proof: heavy pages (260 to 630 KB HTML), broken counters, carousels; nobody shows Lighthouse/Core Web Vitals results.
- Modern design: sameness (blue, Jakarta/Inter, stock). AppTechCore and Digital Nawab show dark styles exist but are thin on substance.
- SEO/AEO/GEO as a product with measurable method (AI-answer visibility reports); none appear to show AI-search-citation work.
- Consistency and honesty on claims: conflicting year counts (Duplex), placeholder text (Ferry), unverifiable awards. A claims-with-evidence approach is unusual.
- Kuwait/Gulf: only Mind You mentions Oman and similar markets; nobody targets Kuwait.
- Technical hygiene: missing H1 (Ekana), duplicated/empty titles (DNL), Product/AggregateRating schema on a service firm (Duplex), outdated WordPress (StrikeIT).

### 5. Recommendations for our site (ideas, not copy)

Home page (suggested order):
1. Hero with plain-language value, one primary CTA (book a call/free audit) and a visual of a real product or agent workflow, not a stock photo. Headline carries the service and "Lucknow" naturally.
2. Proof strip: only verifiable numbers (years, projects, regions), each with a source or link; logos only with permission.
3. Services in 4 clear groups: Web, Apps, AI agents and automation, SEO/AEO/GEO and marketing, each linking to its own page.
4. One featured case study with real depth (problem, what we built, stack, timeline, measured result), plus a link to all.
5. "How we work" with timeline, deliverables per stage, and who is on the team; link to a pricing/engagement guide.
6. AI section: live demo or interactive example of an agent/chatbot; list of what agents can do for a business, with limits stated.
7. Industries (a few chosen ones), and a "Lucknow and Kuwait" section (local presence plus Gulf delivery, timezone, Arabic/English support if true).
8. Performance and quality section showing our own site's Core Web Vitals and how we measure delivery.
9. Team/founder block with real people and roles.
10. FAQ (with FAQPage schema), testimonials with names and links, short blog/insights teaser, contact form with map.

Inner pages:
- Service pages: intro, who it is for, deliverables, process with timeline, stack, price ranges or "from" packages, relevant case study, FAQ, Service schema, breadcrumb.
- Location/market pages only where useful and unique (Lucknow, Kuwait); avoid thin templated city pages.
- Case studies: overview card, challenge, approach, stack, timeline, results with before/after numbers, lessons learned, screenshots, client quote if available; Article/CaseStudy-style schema.
- A pricing/engagement page with ranges; a "how to choose an agency in Lucknow" guide to compete with the listicles.
- Technical: one H1 per page, unique titles, Organization/LocalBusiness/Service/FAQ/Breadcrumb schema, sitemap, light pages.
- Design: pick a palette and display font outside the blue/Jakarta/Inter norm; restrained motion; real mockups and diagrams.

## Verification gaps

- SERP positions unverified (tool limitation).
- Duplex and Ekana sitemaps not found; Digital Ninja Labs portfolio detail page failed (500); Duplex portfolio URL did not resolve.
- Visual style conclusions come from CSS/markup signals only (no screenshots).
- All stats, awards, certifications are the sites' own claims.
