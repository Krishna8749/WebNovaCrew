# Indian competitor research: site and page structure (Dec 2026)

Purpose: learn how strong Indian studios structure sites and service pages, then design a sharper structure for Web Nova Crew Technologies (Lucknow, also serving Kuwait). Structure only; no wording is copied.

Raw files (not in repo): `C:\Users\BIPIN~1.WIN\AppData\Local\Temp\claude\9fe34cd0ef5ae199\d1787a9d-22a7-4655-8f42-80e3b4526e42\scratchpad\research-india\`

## Method and limits

- Search used WebSearch (standard) for 8 queries. Every head query ("app development company in India", "SEO company in India", "digital marketing agency India", "website development company India", "AI automation agency India") returned almost only directories: Clutch, DesignRush, GoodFirms, Business of Apps, plus vendor-written listicles ("Top 10 ... in India", e.g. Oneindia, eSparkinfo, Ailoitte). SERP feature note: for head terms, directories and listicles hold the organic slots, so company sites rank for narrower, intent-rich queries (service + India, cost, packages, WhatsApp chatbot).
- Rankings were NOT measured with a rank tool. "Ranks for" below means the page surfaced in the search results for that query, or is the page's own targeting (title/H1). Treat as indicative.
- Word counts are text after removing script/style (includes nav/footer text, so overstated by a few hundred words). Section order comes from H2 order. Sitemap counts come from sitemap.xml files; URL classes are slug heuristics.
- All trust items (awards, ratings, years, client counts) are the companies' own claims, unverified.
- Blocked or unusable: growthhackers.in (domain for sale, dropped), savit.in (403), nimapinfotech.com inner pages and page sitemap (TLS reset / empty), esparkinfo.com and webandcrafts.com sitemap.xml (404; only homepages and one service page read), konstantinfo.com sitemap shows 150 URLs only.
- Companies analysed (12): Acodez, Konstant Infosolutions, Vegavid, Invoidea, VOCSO, Kody Technolab, eSparkBiz, Nimap, WebAndCrafts, Digital Patron, SoftMantra, RK Web Solutions. Search also surfaced RisonAI, Proshala, Sonic Infosystem, Verdeship, Noni Vision, Yukti AI, Aikiaa (small AI chatbot/automation shops), not fetched.

---

## 1. Per-company findings

### 1.1 Acodez (acodez.in) - web, app, SEO, marketing, AI; closest in scope to us
- Ranks for: "mobile app development company in India" (surfaced), "web development company India" (home H1/title), android/iOS/Flutter/React Native India pages.
- Architecture (sitemap): about 63 core pages, about 1,000 blog posts (5 post sitemaps), 348 glossary terms (`/glossary/`), 103 portfolio entries (`/works/<client>/`), 2 long case studies (`/case-study/`), careers, news. Service tree is flat at root: `/mobile-app-development`, `/android-app-development/`, `/flutter-app-development/`, `/react-native-app-development/`, `/iphone-app-development/`, `/web-development/`, `/ecommerce-development/`, `/shopify-development-company/`, `/woocommerce-development-agency/`, `/cms-development/`, `/digital-marketing/`, `/social-media-marketing/`, `/content-marketing/`, `/ai-automation/`, `/ai-video-production/`. Location pages: very few (about 3 sitemap hits are from posts); no city pages. No cost/pricing page seen; some tool-style blog posts.
- Service-page anatomy (Android page, about 2,700 words): H1 "X Company in India" > intro > services grid > awards > client logos > "Why choose X" > tech stack > database list > process > form ("Let's discuss your project") > related services > testimonials > FAQ (7 Q) > latest articles > closing CTA form. Mobile hub adds sub-service blocks that link down to the sub-pages and an "Industries we serve" row.
- Case study: portfolio entry about 760 words: H1 outcome-style title, Objectives, Challenges, Solution, Outcomes, Other cases, CTA. Qualitative; no hard numbers seen.
- Trust (claims): "Google Certified Partner", award badges, "80+ countries", "1000+ projects", "since 2011".
- UI: DM Sans, clean white, many client-logo/image blocks (about 115-240 images per page), light animation.
- SEO: title pattern "X Company in India | X in India"; H1 mirrors it; schema Organization, WebSite+SearchAction, FAQPage, Article (no Service, no Breadcrumb); meta is generic ("Our expert team offers...").

### 1.2 Konstant Infosolutions (konstantinfo.com) - app/web dev, repositioned as "AI-first"
- Ranks for: app development / on-demand / healthcare / fintech app development, AI agent development services.
- Architecture: 150 URLs, almost all root-level service pages, no blog in this sitemap. Many niche pages: language/framework (`/laravel-web-development`, `/python-development-company`, `/kotlin-app-development`, `/swift-app-development`, `/flutter-app-development`), industry-app pages (`/healthcare-app-development`, `/fintech-app-development`, `/real-estate-app-development`, `/restaurant-app-development`, `/logistics-app-development`, `/travel-app-development`), `/hire-dedicated-developers`, `/ai-agent-development-services`, `/ai-development-company`. No location pages.
- Service-page anatomy (AI agent page, about 5,100 words): market stats > problems solved > custom vs off-the-shelf comparison > capabilities > tech stack > next-gen tech > process (shown twice) > benefits > "How much does it cost" (cost section present) > growth numbers > why us > industries > success stories > testimonials > FAQ (FAQPage, about 10 Q) > blog cards > short form (name/email/need).
- Trust (claims): "23+ years", "2500+ projects", "150+ experts", Clutch/GoodFirms/NASSCOM mentions. Schema: Organization, FAQPage, Service, Person.
- UI: Clash Display headings + Albert Sans body; heavy page weight (1.3-1.5 MB HTML).

### 1.3 Vegavid (vegavid.com) - AI agents + blockchain
- Ranks for: AI agent development company/services, industry agent pages.
- Architecture (345 URLs): about 207 root pages, plus country-prefix location folders `/in/ /us/ /uk/ /ae/ /au/ /de/ /sg/ /ca/` (about 134 location URLs, 18 each: the same service duplicated per country, e.g. `/in/blockchain-development-company`), 6-7 case studies, about 34 `hire-*` pages. The AI cluster is large and programmatic: `/ai-agents-for-bfsi`, `-for-construction`, `-for-ecommerce-business`, `-for-cybersecurity`, `/ai-agent-for-customer-service`, `/ai-agent-consulting-services`, `/ai-agent-architecture-services`, etc. (about 33 industry/function pages).
- Service-page anatomy (AI agent hub, about 8,100 words, 34 H2): what is it > services > engineering > capabilities > types of agents > process > execution workflow > specialisation > frameworks > tools > case studies > industries > awards > "as seen on" > clients > models > use cases > trends/market forecast > locations served > engagement models > "how much does it cost" > implementation checklist > reviews > FAQ. Location variant (e.g. `/in/...`) repeats the same skeleton with "in India" appended to every H2.
- Schema: Product + AggregateRating + Review, Service, HowTo, FAQPage, BreadcrumbList (rating stars in rich results). All-caps headings, heavy animation (about 70 animated elements on the hub).

### 1.4 Invoidea (invoidea.com) - web, app, AI, SEO (Delhi NCR)
- Ranks for: "AI agent development company in India" (surfaced), AI automation, web design company India, SEO company in Delhi NCR.
- Architecture (951 URLs): 750 blog posts, about 200 service/landing pages at root, with `hire-*`, `*-company`, industry-by-service pages (`/healthcare-web-development`, `/finance-insurance-web-development`, `/media-entertainment-website-development-company`), one city page (`/seo-company-in-delhi-ncr`). Case studies appear as home cards only (about 1 URL in sitemap).
- Service-page anatomy (AI automation about 4,000 words; AI agent about 3,900; Flutter about 2,860): H1 "X Company in India" > intro > services as H2 with long blurbs > "No.1 company" claim > numbered process (01-06) > industries > FAQ (about 8-20 Q) > "Reach out" form > closing CTA. Forms on every page (4 form instances).
- Trust (claims): "India's No.1 AI Automation Company", ratings, "35+ countries". Schema is the richest of the group: ProfessionalService + Service + OfferCatalog + AggregateRating + BreadcrumbList + OpeningHours + GeoCoordinates. Fonts: Mulish + DM Serif Text accent. Meta description tag is malformed on the pages fetched (rendered as text), a real SEO defect.

### 1.5 VOCSO (vocso.com) - best-structured mid-size studio in the set
- Ranks for: "android app development company in India" (surfaced), AI agent / AI consulting / LLM / RAG, website design cost calculators.
- Architecture (129 URLs, none are blog in sitemap): about 20 `hire-*` pages, about 30 `/case-study/<slug>` pages, about 7 cost/calculator/tool pages (`/price-calculator`, `/website-design-cost-calculator`, `/web-application-cost-calculator`, `/wordpress-website-cost-calculator-estimator`, `/estimate-your-project-cost`, `/free-web-design-quote`, `/tools/color-palette-generator`), `/ai-development-cost-guide`, `/ai-development-cost-statistics`, AI cluster (`/ai-agent-development-services`, `/agentic-workflow-automation-services`, `/rag-development-services`, `/llm-fine-tuning-services`, `/nlp-development-services`, `/computer-vision-development-services`, `/enterprise-ai-chatbot-development`, `/ai-for-financial-services` + engineering + enterprise services), CMS/stack pages (Strapi, Payload, Directus, Astro, Next.js), `/website-maintenance-packages`, `/web-design-development-packages`, `/ebooks-whitepapers-downloads`. No city pages.
- Service-page anatomy (AI agent page about 7,500 words, 18 H2): services > industries > why us > "what buyers should know" > comparison (agents vs chatbots vs RPA) > process > case study > technologies > regulations/frameworks > "What AI agent development costs" (real ranges, pilots from a stated starting price and timeline) > engagement models > stack > testimonials > guide topics > CTA > FAQ (about 12 Q, FAQPage) > related services. Android page about 3,300 words, shorter, with industries/services/work/why.
- Case-study format (about 1,960 words): Project summary (client, industry, timeline chips) > what the client needed > what we shipped > key features > tech and integrations > tech stack > services in this project. Title style "X Platform Development Case Study". Outcome metrics were thin.
- Trust (claims): ISO 27001, "since 2009", "600+ projects", Clutch. Schema: Service + FAQPage + BreadcrumbList + EducationalOccupationalCredential (ISO). UI: Montserrat + SF Pro style display fonts, very image heavy (about 380 images on the AI page).

### 1.6 Kody Technolab (kodytechnolab.com) - AI/robotics, app dev
- Ranks for: AI agent development company India, computer vision, Flutter/React Native (many `hire-*`).
- Architecture (822 URLs): 614 blog posts, about 137 pages, 18 `hire-*`, 24 media-coverage posts, 18 press releases, investors page (listed company claim), events, careers. Few case-study pages.
- AI agent page (about 3,500 words): intro > tools/tech > process > own product showcase (robots, trading app) > scale > why us > engagement models > CTA > industries > FAQ (8 Q) > testimonials > blog cards. "Book a call now" repeated 11 times on one page (sticky CTA pattern). Schema: Organization, BreadcrumbList. Poppins + Khand fonts.

### 1.7 eSparkBiz (esparkinfo.com) - enterprise engineering, heavy GEO/FAQ pages
- Home H1 "AI-Native Product Engineering Company", reviews claim "4.9/5 across 70 Clutch reviews", ISO 42001 claim for AI management.
- AI agent page about 13,000 words (largest in set), 15 H2, 75 FAQ-tagged blocks: problem statement > services > deliverables > delivery context > Clutch rating block > use cases > industries > process > tech > "How to compare AI agent development proposals" (buyer-guide section) > engagement models > FAQ > insights. Contains an HTML table and Service/Offer/ItemList/LocalBusiness schema. URL structure is nested topic folders: `/ai/consulting`, `/ai/readiness-assessment`, `/ai/workflow-automation`, `/generative-ai/agent-development`, `/generative-ai/agent-development/developers-for-hire`, `/ai/customer-service/transformation`. Very deep hierarchy (parent > service > hire/engagement variant).

### 1.8 Nimap (nimapinfotech.com) - WordPress/Elementor
- Sitemap index lists post (about 341 blog), page, case-study, whitepaper, industry (28 industry pages), author sitemaps. Case studies and page sitemaps returned empty to my fetch (blocked). Home fetched with only 368 words and no H1 in raw HTML (content rendered client-side), a crawlability risk. Title "AI-Powered Software & Mobile App Development Company". Used as a structure datapoint only.

### 1.9 WebAndCrafts (webandcrafts.com) - agency (Kochi), enterprise/brand work
- Services under `/services/<x>`: branding, digital-marketing, experience-design, gen-ai, technology; `/industries`, `/hire`, `/works/<client>`. Digital marketing page about 1,700 words: problem statement > services > featured projects > partners > strategy > related industries > case studies > FAQ (77 FAQ-tagged blocks) > related services > "Our impact" numbers > insights. Title "Digital Marketing Services Company in India | Digital Marketing Agency", meta mentions "top agency". Home has no H1 in markup and no schema in the fetched HTML (weak technical SEO despite brand). Video-led UI.

### 1.10 Digital Patron (digitalpatron.in) - B2B outbound/AI agents, Gurugram/Mohali; best example of "sharp small studio" lead gen
- Architecture (155 URLs): `/pricing`, `/free-audit`, `/services/<service>`, and a service x city matrix (`/services/ai-sdr/delhi`, `.../mumbai`, `.../dubai`, about 15 matrix pages shown), `/blog`, comparison posts (about 5 vs/alternatives), tool pages (about 4).
- Pricing page: states the price range openly ($800 to $6,000+/month), what moves the price, what each plan includes, a day-0-to-41 timeline, contract terms, a worked example at a $1,000 budget, a cost-per-meeting comparison against Google Ads. Title includes price: "Cold Email From $800/month".
- AI chatbot service page (about 2,200 words): question-style first H2 ("Can an AI chatbot on my website collect leads and book calls?") > beyond decision trees > process "From use case to live agent" > use cases > outcomes with numbers > comparison table (Intercom vs Tidio vs Botpress vs Voiceflow vs custom) > setup pricing in India (from INR 60,000) > city teams > live demo agent > platform > industries > FAQ (about 10 Q).
- Free audit page: two audits (cold-email audit and AI visibility check), written findings in 2 business days, "two ways to get your audit, no form" (book a call or email). Schema: ProfessionalService, Service, FAQPage, HowTo, Offer/UnitPriceSpecification, SpeakableSpecification, BreadcrumbList. Almost no images (about 5 per page), fast.
- Weakness: city x service matrix pages are about 2,200 words with 5 H2s each; likely template-based and thin on local proof.

### 1.11 SoftMantra (softmantra.com) - SEO/ASO/GEO/AEO consultant
- Home H1: "SEO, ASO, GEO & AEO Consulting Services in India"; title/meta carry "free SEO audit", "15+ years, 500+ brands" (claims). Sections: services > "need execution too?" > why us > founder block (named CEO) > free audit form > FAQ > testimonials > insights. Schema: ProfessionalService, Service, OfferCatalog, FAQPage, Person.
- SEO packages page (`/seo-packages-india-pricing/`, about 2,150 words, blog-template page): "How much do SEO packages cost in India" > what is included > packages compared (Starter INR 8,000 / Growth 18,000 / Professional 32,000 per month + 18% GST, 3-month minimum: claims) > price drivers > why very cheap fails > how to choose > questions to ask > FAQ > key takeaways > sources. Sources cited. Schema: Article, FAQPage, BreadcrumbList, Person.

### 1.12 RK Web Solutions (rkwebsol.com) - AI SEO agency
- Home: "AI SEO Agency | GEO, AEO, AIO, LLMO", "13+ years", "Get a Free Plan". `/seo-services/seo-packages/` about 5,600 words, 37 FAQ blocks: growth-plan form > monthly packages (INR 30,000 / 80,000 / 1,50,000 excl. GST: claims) > case studies > what's included > packages by need > quarterly/annual plans > comparison table > "unsure which plan" > industries > "how much do SEO packages cost" > AI discoverability > why us > FAQ. Schema: Product + Review + AggregateRating + BreadcrumbList (ratings on a package page). Poppins, Divi theme (ETmodules), older look.

---

## 2. Cross-site patterns (what the best pages share)

| Pattern | Evidence |
|---|---|
| H1 = "[Service] Company in India" (or "Services") and title "[Service] Company in India \| [Brand]" | Acodez, Invoidea, VOCSO, Kody, Vegavid |
| Service pages are 2,700-8,000 words, 10-30 H2 | Konstant 5.1k, VOCSO 7.5k, Vegavid 8.1k, Invoidea 3-4k, Acodez 2.7k |
| FAQ block with FAQPage schema, 7-20 questions; some 30-75 FAQ blocks | VOCSO, Konstant, eSparkBiz, Acodez, WAC |
| Visible cost section | Konstant, Vegavid, VOCSO (real ranges and timelines), Digital Patron, SEO package pages |
| Process steps (5-8) and tech stack grid | Nearly all |
| Industry and engagement-model sections | Konstant, VOCSO, Vegavid, Kody, eSparkBiz |
| Schema depth: Service/ProfessionalService + FAQPage + BreadcrumbList; best add Offer, AggregateRating | Invoidea, VOCSO, Digital Patron, Vegavid |
| Forms on every page plus repeated "Book a call" CTA | Kody (11 repeats), Invoidea (4 forms), Vegavid, VOCSO |
| Programmatic scale via `hire-*`, industry x service, country-prefix folders, service x city | Vegavid (about 134 country URLs), VOCSO (20 hire), Invoidea (19 hire), Digital Patron (city matrix) |
| Cost/calculator and free-tool pages | VOCSO (7), Acodez (glossary 348 as a topical-authority play), Digital Patron (tools, vs pages) |

Generic across all: "No.1", "award-winning", "since [year]" claims; stock illustrations; testimonials with weak verification; case studies with few measurable outcomes; almost no named client people; no honest "when not to hire us".

Note on UI: most use a clean white theme with one bright accent, large hero H1, logo walls, icon grids, counters, and sticky "Book a call". Animation is mostly AOS/Swiper-type; page weight is high (1-1.7 MB HTML for Konstant/eSparkBiz).

---

## 3. Ideal architecture for Web Nova Crew (proposed)

Principles: pillar page per service line (3-6k words, with cost, process, FAQ), 3-6 sub-service pages under each pillar, a small set of industry pages that are genuinely different, city pages only where we have real proof (Lucknow, Kuwait), case studies with numbers, a blog organised as clusters that link up to pillars, and 4-5 interactive tools. Keep URLs short and flat-by-service (two levels max).

```
/                                         home (positioning, 6 service tiles, proof, free audit CTA)
/services/                                hub

# Pillars and sub-services
/website-development/                    pillar
  /website-development/business-websites/
  /website-development/ecommerce-websites/
  /website-development/wordpress-development/
  /website-development/shopify-development/
  /website-development/web-applications/
  /website-development/website-redesign/
  /website-development/website-maintenance/
/mobile-app-development/                  pillar
  /mobile-app-development/android/
  /mobile-app-development/ios/
  /mobile-app-development/flutter/
  /mobile-app-development/react-native/
  /mobile-app-development/mvp-startup-apps/
  /mobile-app-development/app-maintenance/
/ai-agent-development/                    pillar
  /ai-agent-development/customer-support-agents/
  /ai-agent-development/sales-lead-qualification-agents/
  /ai-agent-development/voice-agents/
  /ai-agent-development/rag-knowledge-agents/
/ai-chatbot-development/                  pillar
  /ai-chatbot-development/whatsapp-chatbot/
  /ai-chatbot-development/website-chatbot/
/ai-automation/                           pillar (business/workflow automation)
  /ai-automation/crm-sales-automation/
  /ai-automation/document-processing/
  /ai-automation/whatsapp-lead-follow-up/
  /ai-automation/n8n-make-zapier-workflows/
/seo-services/                            pillar
  /seo-services/local-seo/
  /seo-services/technical-seo/
  /seo-services/ecommerce-seo/
  /seo-services/aeo-geo-llm-seo/
  /seo-services/seo-audit/
  /seo-services/seo-packages/             pricing (monthly packages, transparent)
/digital-marketing/                       pillar
  /digital-marketing/google-ads/
  /digital-marketing/meta-ads/
  /digital-marketing/social-media-marketing/
  /digital-marketing/content-marketing/

# Industry pages (only where we have proof; each with distinct modules)
/industries/healthcare/  /industries/education/  /industries/real-estate/
/industries/restaurants-food/  /industries/retail-ecommerce/  /industries/logistics/

# Locations (real presence/proof only)
/locations/lucknow/  (hub, then per service: /lucknow/website-development/, /lucknow/seo-services/, /lucknow/mobile-app-development/)
/locations/kuwait/   (hub, then /kuwait/website-development/, /kuwait/ai-chatbot-development/, Arabic version if feasible)
/locations/india/

# Proof
/case-studies/                            hub with filters (service, industry)
/case-studies/<client-project>/           (6-10 to start)
/testimonials/  /about/  /team/  /process/  /technology/

# Pricing and buying guides
/pricing/                                 overview with ranges, links to each pillar's cost section
/cost/website-development-cost-india/
/cost/app-development-cost-india/
/cost/ai-chatbot-cost-india/
/cost/seo-cost-india/

# Tools and lead magnets
/tools/website-cost-calculator/
/tools/app-cost-estimator/
/tools/ai-automation-roi-calculator/
/tools/seo-checker/                       (free audit; email result)
/tools/ai-visibility-check/               (are you cited in ChatGPT/AI Overviews)
/free-audit/                              single entry page to the above

# Content clusters
/blog/                                    clusters named per pillar
  Website cluster: cost, WordPress vs custom, Shopify vs WooCommerce, speed
  App cluster: cost, Flutter vs React Native, MVP, publish on Play Store/App Store
  AI cluster: AI agent vs chatbot vs RPA, WhatsApp API setup, RAG, automation ideas by industry
  SEO cluster: local SEO Lucknow, AEO/GEO checklist, schema, technical audit
  Marketing cluster: Google Ads vs SEO, budgets, Meta ads for local business
/glossary/                                optional later (Acodez uses 348 terms for topical reach)
/contact/  /book-a-call/  /privacy-policy/  /terms/
```

Sizing for launch: 6 pillars, about 30 sub-service pages, 6 industry pages, 2 location hubs plus about 8 service-location pages, 8-10 case studies, 4 cost guides, 5 tools, blog 30-40 posts in clusters. That is about 90-100 URLs, far smaller than competitors (Acodez 1,500, Invoidea 950) but denser per page. Do not clone pages per country the way Vegavid does; build `/kuwait/` pages only with Kuwait-specific content (KWD pricing, Arabic, local payment/WhatsApp use, compliance).

Internal linking: pillar <-> sub-service (both ways), sub-service <-> cost guide, blog cluster posts -> pillar with exact service anchor, case study -> service and industry pages, each page ends with "related services" (Acodez, VOCSO do this).

---

## 4. Ideal service-page template

Target length: pillar 3,000-5,000 words, sub-service 1,800-3,000 words. Section order (drawn from what Konstant, VOCSO, Invoidea, Vegavid and Acodez share, with gaps they leave filled):

1. Title/meta/H1: "[Service] Company in India | [Brand]" or "[Service] in Lucknow"; meta names the service, a real differentiator (price from, timeline) and CTA. Breadcrumb visible.
2. Hero: H1, one-sentence promise, 3 proof chips (own real numbers), primary CTA (Book a call) and secondary CTA (price/estimate or free audit). Short form or WhatsApp button above the fold.
3. Answer-first summary (40-80 words) for AI/snippet extraction: what the service is, who it is for, price starting point, timeline.
4. What we build/do: sub-services as cards linking to child pages.
5. Who it is for / when not to hire us (honest fit check; competitors never do this).
6. Process: 5-6 steps with duration per step and deliverable per step.
7. Pricing and timeline: actual ranges in INR (and KWD for Kuwait pages), what changes the price, what is included, example project at 2-3 sizes. This is the most-used section among rankers (Konstant, VOCSO, Vegavid, Digital Patron).
8. Tech stack: only what we use, grouped, with why.
9. Industries or use cases (3-6 items, each with a linked page if one exists).
10. Case study strip: 2-3 projects with one number each (before/after), link to full case study.
11. Comparison/decision aid (e.g. "agent vs chatbot vs RPA", "Flutter vs React Native", "WordPress vs custom"); VOCSO and Digital Patron use tables and they earn citations.
12. Trust: named client quotes with role, ratings (with source link), certifications actually held, team members who will do the work.
13. Engagement models (fixed scope, monthly retainer, dedicated developer).
14. FAQ: 8-12 questions in natural-language form, FAQPage schema, including cost and timeline questions.
15. Related services and next-step links.
16. Closing CTA with form (name, email/phone, service, budget range, 1 text field) and WhatsApp option.

Technical: Service (or ProfessionalService) + Offer/priceRange + FAQPage + BreadcrumbList + Organization schema, valid meta description tag, H1 present in server HTML (Nimap and WebAndCrafts home pages show no H1 or little text in raw HTML), fast pages (competitors ship 1-1.7 MB HTML and hundreds of images; we can win on speed), one font family pair.

Case-study template: summary chips (client, industry, services, timeline, stack) > the problem > what we did > key features/screens > results with numbers and dates > client quote > stack > related services. Use real metrics; competitors' case studies mostly lack them (VOCSO and Acodez are descriptive).

---

## 5. Lead-gen patterns that work (observed)

- Free audit with a written deliverable and a time promise ("written findings in 2 business days", Digital Patron), including an "AI visibility check", plus a no-form option (book a call or email). SoftMantra and RK Web put "Free SEO and AI search audit / Free Plan" in the hero and title.
- Public pricing: Digital Patron states plans from $800, SoftMantra and RK Web list INR plans with GST and minimum term, VOCSO states pilot starting price and timeline in the meta, Konstant/Vegavid have "how much does X cost" sections. Price in the title or meta lifts click quality.
- Cost calculators and estimators: VOCSO runs 7 (website, web app, WordPress, general price calculator, free quote). Each is a standalone page that captures email for the estimate.
- Sticky "Book a call" repeated through the page (Kody 11 times) and a short 3-4 field form (Konstant, Acodez).
- WhatsApp as a channel (common in Indian SMB buying); chatbot demo agent on the page (Digital Patron "Rumo, our live agent").
- Downloadable guides/whitepapers (VOCSO e-books page, Nimap whitepapers) as email capture.
- Service x city or service x industry matrix pages with a form each (Digital Patron, Vegavid).
- Social proof near the CTA: client logos, review count and source (eSparkBiz "4.9/5 across 70 Clutch reviews", with the number named).

---

## 6. Where the big players are weak (opportunities for us)

1. Directories own the head terms ("app development company in India", "SEO company in India", etc.). Do not chase them; target the narrower intent: "[service] cost in India/Lucknow", "WhatsApp AI chatbot for [business type]", "AEO/GEO for small business", "Flutter vs React Native", and be listed on Clutch/GoodFirms/DesignRush for the directory slots.
2. Almost no Lucknow/Uttar Pradesh presence: the only city-level pages found were Delhi NCR (Invoidea) and the Digital Patron matrix. Local pages for Lucknow (web, app, SEO, AI) with real local proof are largely open.
3. Kuwait/Gulf: Vegavid duplicates its pages for `/ae/` but with templated copy; no Indian studio showed genuine Kuwait content (Arabic, KWD pricing, local business context). A real Kuwait section is an opening.
4. Generic claims ("No.1", "award-winning", "100+ experts") with no evidence; pages rarely name who will do the work. A small studio can show real founders, real screenshots, real numbers, and say what it will not do.
5. Thin or absent measurable outcomes in case studies (Acodez, VOCSO mostly descriptive). Publish before/after numbers with dates.
6. Pricing opacity for app, website and AI: most pillars hide prices. Public ranges in INR (and KWD) plus calculators are a differentiator that only VOCSO and some SEO shops do.
7. Technical SEO defects at large sites: missing H1 in raw HTML (Nimap, WebAndCrafts), malformed meta description markup (Invoidea), no schema on WebAndCrafts, heavy 1-1.7 MB pages, template duplication (Vegavid country clones, Digital Patron city pages of the same shape). A fast, clean, well-structured site can win on quality signals.
8. AEO/GEO: only a few SEO shops (RK Web, SoftMantra, Digital Patron) have built pages and checks around AI search; no app/web studio combines that with development. Combining "build it and make it findable by Google and AI" across web + app + AI agents is a positioning gap.
9. Over-broad scope: Vegavid (blockchain + AI), eSparkBiz (enterprise), Kody (robotics) are not aimed at small businesses. A sharper offer for SMEs: fixed-scope packages, 7-14 day launches, WhatsApp automation, retainers, all with stated prices.
10. Buyer guidance is thin: "how to compare proposals" (eSparkBiz) and "questions to ask before you pay" (SoftMantra) are rare and cited-style sections. Honest comparisons (including "when to pick someone else", which Digital Patron does) build trust and are good for AI citations.

---

## 7. Suggested next steps

1. Pick pillar order by margin and searchability: AI chatbot/WhatsApp automation, website development, SEO incl. AEO/GEO, then app development and digital marketing.
2. Build one pillar plus 3 sub-service pages to the template above, with real pricing and 2 case studies, before scaling pages.
3. Ship the free audit page and the website cost calculator first (highest lead value, lowest build effort).
4. Verify rankings and keyword volumes with Ahrefs/SEMrush/GSC before final slug choices; this research did not use a rank tool.
