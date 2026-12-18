# home: research brief (12 Dec 2026)

Research completed: 12 Dec 2026

Page: `/` (client/src/pages/home.tsx). Market: Lucknow (India), secondary Kuwait. Competitor pages fetched into the session scratchpad (not the repo).

## GSC baseline
n/a. The OpenSEO project only has `sc-domain:fetishaura.com` connected (checked 12 Dec 2026). webnovacrew.com is not a connected property, so there are no clicks, impressions, CTR or position data. All keyword choices below are head-term and SERP based, not GSC based. Action for owner: verify webnovacrew.com in Google Search Console and connect it in OpenSEO to get a real baseline. No paid OpenSEO keyword batches were run (0 credits).

## SEO before
Not run (this brief is research only). Findings from reading the repo instead:
- Current title: "Top App Development Company in India & Kuwait – AI-Powered Mobile App Solutions". Current description claims "India's & Kuwait's leading", "200+ apps delivered" (both NOT_VERIFIED). It matches none of the home page's real content (websites, AI agents, SEO) and targets "app development company India/Kuwait", which the existing /services/app-development-india and /services/app-development-kuwait pages should own.
- `components/seo/Head.tsx` line 31 appends the suffix " | Web Nova Crew - India's No.1 Web & App Development Agency" to every title (unless `brandless`). On the home page this makes the real title about 110 characters (truncated in Google) and repeats an unverifiable "No.1" claim. The writer needs the suffix shortened or dropped for the home page (code change, owner or dev decision).
- `SchemaMarkup.tsx` LocalBusiness: description says "India's #1" (NOT_VERIFIED), `aggregateRating` 4.9 (NOT_VERIFIED, and review-rating markup without real reviews is a policy risk), areaServed lists US, UK, Australia, Canada but not Kuwait, `sameAs` URLs differ from the Footer's real social URLs (facebook.com/webnovacrew vs facebook.com/61575876269804; twitter.com/webnovacrew vs x.com/WebNovaCrew; linkedin company slug `webnovacrew` vs `web-nova-crew`; instagram `webnovacrew` vs `web_nova_crew`).
- The home hero H1 does not contain "website", "Lucknow" or any head term; the only Lucknow mention is the intro statement and the services paragraph.
- FAQ block (6 items) is generic, none of it carries a Lucknow, cost, "best company" or "how to choose" question.

## Keywords
Primary: **website development company in Lucknow** (head term, autocomplete rank 1 for "website development company in lucknow" with gl=in; no GSC data). Intent: commercial/local, "find a local agency to hire". The SERP is 10 of 10 local agency service pages (plus a 2026 listicle and directories), so a home page that is clearly a Lucknow agency fits the intent.

Why this one and not the others (evidence):
- "app development company in Lucknow": same SERP type, but already owned by `/locations/app-development-lucknow` (title "App Development Company in Lucknow | Mobile App Developers | Web Nova Crew"). Targeting it on the home page would cannibalize that page. Use it as a supporting term and link to that page.
- "web design company Lucknow": SERP overlaps heavily with the website development SERP (Deep Infotech, Mind You, SigmaIT, Zerozilla-type pages appear in both). Autocomplete for it itself suggests "web development company lucknow" and "website development company lucknow". Same cluster, so it is a secondary variant ("website designing company in Lucknow" is the exact autocomplete form).
- "AI agent development company India" and "mobile app development company Kuwait": real autocomplete (only 3 and 7 suggestions, so thin demand), national/international scope where a home page cannot realistically win; each deserves its own page (see "Other-page clusters"). They are the information-gain differentiators on the home page, not the primary.
- Local-first is also where the business can honestly prove location (verified address, phone). The 5 competitors show that Lucknow agencies do not mention AI agents or AI search meaningfully, so the home page can own "website development company in Lucknow" and still stand apart.

Secondary (all autocomplete, hl=en gl=in, 12 Dec 2026, unless noted):
- website designing company in Lucknow / web design company Lucknow
- best website development company in Lucknow
- top website development company in Lucknow / top 10 website development company in Lucknow
- ecommerce website development company in Lucknow
- web development company Lucknow (autocomplete from "web design company lucknow")
- app development company in Lucknow, mobile app development company in Lucknow, flutter app development company in Lucknow, android / ios app development company in Lucknow
- software company in Lucknow / it company in Lucknow (autocomplete; note: heavy "for freshers / internship / Gomti Nagar" jobs intent, so avoid targeting)
- ai agent development company in india, best ai agent development company in india
- ai chatbot development company in india
- mobile app development company kuwait, top mobile app development company in kuwait
- Terms 3+ of the 5 competitors use in titles/H1/H2s: "website development company in Lucknow", "web designing", "ecommerce", "services in Lucknow", "SEO", "mobile app development".

Questions: see the table below.

## What people search (questions + related queries)
Autocomplete gave almost no question-form queries for this niche (cost, how-to-choose and "which is the best" returned empty or only "best ... in lucknow"). Questions below come from competitor FAQs/H2s, WebSearch question searches and the intent behind the autocomplete modifiers. No GSC data. Volumes unknown (NOT_VERIFIED; no estimates used).

| Query | Source | Goes to |
|---|---|---|
| Which is the best website development company in Lucknow? | autocomplete ("best website development company in lucknow", "top 10 ...") + WebSearch listicle (aipeakflow "15 Best ... for 2026") | FAQ; answer with how to judge, not a self-ranking claim |
| How do I choose a website development company in Lucknow? | competitor H2 "Steps to Choose the Best Website Development Company in Lucknow" (#1) | FAQ + short "What to check" paragraph under Why us |
| How much does website development cost in Lucknow? | WebSearch cost SERP (codingclave, navpatra, others rank for "website development cost in Lucknow"); competitor #4 "hidden charges" FAQ; #5 shows a package | FAQ (answer: depends on scope, point to /pricing; no invented numbers) |
| Are there any hidden charges after the website is built? | competitor #4 FAQ | FAQ |
| What does a website development company in Lucknow do? / What is web development? | competitor #4 FAQ "What is web development?", #1 H2, #2 intro | FAQ + intro statement |
| Do you build websites and mobile apps? (app development company in Lucknow) | autocomplete (app development company in lucknow, flutter, ios, android) | FAQ + services H2 + link to /locations/app-development-lucknow |
| Can I see the work while the website is being built? | competitor #4 FAQ | FAQ + process H2 (demo at the end of each sprint is already on the page) |
| How long does it take to build a website? | existing home FAQ; standard buyer question, not answered with a figure by any of the 5 | FAQ (keep, expand) |
| Do you build SEO-friendly websites? | competitors #1, #2(Deep), #5 all pitch SEO inside development | FAQ + services/why-us |
| Will I own the code and design? | existing FAQ; none of the 5 states ownership | FAQ (information gain) |
| Do you build WhatsApp and website chatbots? | autocomplete "ai chatbot development company in india" | FAQ + link to /services/ai-chatbot-development |
| What is an AI agent and how is it different from a chatbot? | existing FAQ; autocomplete "ai agent development company india" | FAQ (keep) |
| What are AEO, GEO and LLM SEO? | existing FAQ; none of the 5 mention it | FAQ (keep; information gain) |
| Do you work with businesses in Kuwait? | owner brief (serves Kuwait); autocomplete "mobile app development company kuwait" | FAQ + link to /services/app-development-kuwait |

## Keyword clusters
SERP overlap checked from three WebSearch result sets (website development / app development / web design, "company in Lucknow", 12 Dec 2026). Overlap (same domains in both top 10): website development vs web design = Deep Infotech, Mind You Infotech, SigmaIT (3 shared) -> same cluster. Website development vs app development = Signature IT, Mind You Infotech (2 shared; the app SERP is dominated by app-specific pages such as Ezeonsoft, Digixl, Duplex) -> different cluster. AI-agent and Kuwait queries were not SERP-tested (thin autocomplete).

| Cluster (head kw) | Members (source) | Intent | Goes to |
|---|---|---|---|
| **website development company in Lucknow** (CORE) | website designing company in Lucknow, web design company Lucknow, web development company Lucknow, best/top website development company in Lucknow, ecommerce website development company in Lucknow (autocomplete; 5/5 competitor titles use "website/web development company in Lucknow") | Commercial local | SEO title, meta, H1, first 100 words, Intro, Services H2/paragraph, Why-us, FAQ |
| Websites + SEO included (supporting) | seo-friendly website, website with SEO (competitors #1, #2, #5) | Feature | Services section paragraph, Why-us "Built to Be Found", FAQ |
| Mobile apps (supporting, light) | app development company in Lucknow, mobile app development company in Lucknow, flutter / android / ios (autocomplete) | Commercial local | One sentence in Intro and Services, link to /locations/app-development-lucknow and /services/mobile-app-development. Do NOT target the full keyword in a heading here |
| AI agents and chatbots (supporting, differentiator) | ai agent development company in india, ai chatbot development company in india (autocomplete) | Commercial national | Services card text, FAQ, link to /services/ai-chatbot-development and /services/ai-app-development |
| SEO, AEO, GEO, LLM SEO (supporting, differentiator) | owner services; no competitor covers it | Informational/commercial | Services paragraph + FAQ (no head-term target) |
| Kuwait (supporting, light) | mobile app development company kuwait, top mobile app development company in kuwait (autocomplete) | Commercial international | One sentence in Intro, FAQ, link to /services/app-development-kuwait |
| Industries (supporting) | owner list (e-commerce, dental, healthcare, real estate, education, restaurants); competitor #1 has an industries block; no query evidence | Qualifier | Industries section; keep, no keyword target |
| **Other-page clusters (do not target on home)** | "app development company in Lucknow" and variants -> /locations/app-development-lucknow; area queries ("web development company in Gomti Nagar/Hazratganj/Indira Nagar...") -> the 19 /locations/lucknow/web-development-* pages; "app development company Kuwait" -> /services/app-development-kuwait; "app development company India" -> /services/app-development-india; Flutter / React Native / iOS / Android -> their /services pages; "ai chatbot development company India" -> /services/ai-chatbot-development | Mixed | Internal links only |
| Out of scope | software company in Lucknow / IT company in Lucknow "for freshers / internship / jobs" (autocomplete) | Jobs intent | Do not target; /careers exists |

Cannibalization check (repo + routes in client/src/App.tsx, 12 Dec 2026):
- "app development company in Lucknow": `/locations/app-development-lucknow` owns it. The current home title targets "app development company India & Kuwait", which collides with `/services/app-development-india` and `/services/app-development-kuwait`. Recommendation: home stops targeting app-development head terms and links to those pages. Flag for owner: do not delete or merge anything.
- "website development company in Lucknow" (exact head term): no page targets it today. `/locations/lucknow/*` has 19 area pages with "Best Web Development Company in <Area>, Lucknow" titles (e.g. Hazratganj). They own area queries, so the home page should own the city-wide head term and link to the area pages from a short "areas served" line (the Lucknow area list exists in `client/src/data/lucknow-areas.ts`). Risk: 19 near-identical area titles can compete with the home page for the city term; that is a separate audit.
- There is no dedicated /services page for websites ("web design", "website development") or for AI agents or SEO/AEO/GEO. `/services/web-app-development` is a SaaS/React page. Suggest the owner consider (not part of this task) `/services/website-development-lucknow` or `/services/website-development`, `/services/ai-agent-development` and `/services/seo-aeo-geo`. Until they exist the home page carries those topics.

Keyword map:
- Title: website development company in Lucknow + brand
- Meta description: website development company in Lucknow + mobile apps / AI agents / India and Kuwait
- H1: website development company in Lucknow (see recommendation)
- First 100 words (intro statement): "Lucknow", "website", "mobile apps", "AI agents", "India and Kuwait" (the existing intro already does this; add "website development company" once)
- H2s: see "Recommended H2s" below
- FAQ: questions in the table above, answered in the first sentence

## Meta candidates (3 titles + 3 descriptions)
Title candidates (house style: primary keyword front-loaded; the site template currently appends a suffix, see SEO before):
1. "Website Development Company in Lucknow | Web Nova Crew" (54)
2. "Website Development Company in Lucknow | Apps and AI Agents" (59)
3. "Website & App Development Company in Lucknow | Web Nova Crew" (60)

Description candidates:
1. "Web Nova Crew is a Lucknow website development company. We also build mobile apps, AI agents and chatbots for businesses across India and Kuwait." (145)
2. "Lucknow studio building websites, mobile apps, AI agents and chatbots for businesses in India and Kuwait. We also handle SEO and AI search. Talk to us." (151)
3. "Website development company in Lucknow building websites, apps, AI agents and chatbots, plus SEO and AI search, for clients in India and Kuwait." (144)

## Recommended metas (our wording; every fact checked against the repo)
- SEO title (<=60 chars): **"Website Development Company in Lucknow | Web Nova Crew"** (54). Why not #3: it dilutes the exact head term and sits at the 60 limit; #2 spends the brand slot on a tagline. This title lets the brand sit in the title and the primary keyword front-load. Needs the Head.tsx suffix fixed or the writer must use a brandless/own-suffix option, otherwise Google sees about 110 characters.
- Meta description (120-160): **"Web Nova Crew is a Lucknow website development company. We also build mobile apps, AI agents and chatbots for businesses across India and Kuwait."** (145). Neutral verbs, no "leading", "best" or numbers.
- H1 (recommendation): keep the rotating-sector structure the owner likes, but fix two problems: it has no primary keyword and it leaves out websites (the first service). Proposed structure:
  - Visible kicker inside the H1 (replace the current non-heading eyebrow "(Digital product studio · Lucknow · Kuwait)"): **"Website Development Company in Lucknow"**
  - Rotating line stays: **"We Build Websites, AI Agents and Apps for [Dental Clinics / Real Estate / Agencies / Startups]."** (the sr-only text should repeat the full sentence including the kicker).
  - Full accessible H1: "Website Development Company in Lucknow. We Build Websites, AI Agents and Apps for Dental Clinics, Real Estate, Agencies and Startups."
  - If a long H1 is unwanted, minimum change: keep the rotating H1 as is and put the kicker text in a real `<h1>` span. Do not leave the keyword only in an sr-only string that differs from what users see.
- Subtitle/tagline: keep the existing per-sector paragraph; make sure the first sentence says "Lucknow" and "websites, mobile apps and AI agents".
- Keep: nothing from the current metas except the Kuwait/India scope (now in the description).
- Why (SERP): all 5 competitor titles lead with "Website/Web Development Company in Lucknow" (4 of 5 add "Web Designing" or the brand); the current title's "AI-Powered Mobile App Solutions" matches the app SERP, not this one. No GSC CTR gap available.

## Official-source facts (our own site and repo; read 12 Dec 2026)
| fact | value | url / file | checked |
|---|---|---|---|
| Legal/trading name | "Web Nova Crew" in all code (Footer, schema, about). Owner brief says "Web Nova Crew Technologies": confirm the exact legal name before using "Technologies" anywhere | client/src/components/seo/SchemaMarkup.tsx line 14-19 | 12 Dec 2026 |
| Address | 2nd Floor, Shree Plaza Complex, Vikas Nagar, Ring Road, Lucknow 226022, Uttar Pradesh, India | Footer.tsx line 64; SchemaMarkup.tsx lines 24-30 | 12 Dec 2026 |
| Phone | +91 98723 64476 | Footer.tsx line 68; home.tsx final CTA | 12 Dec 2026 |
| Email | info@webnovacrew.com | Footer.tsx line 72; SchemaMarkup.tsx line 23 | 12 Dec 2026 |
| Opening hours | Monday to Friday 09:00 to 18:00 (schema only; not shown on site UI, confirm with owner) | SchemaMarkup.tsx openingHoursSpecification | 12 Dec 2026 |
| Founded | 2023, Lucknow (about.tsx timeline and founder page; consistent) | pages/about.tsx line 39; pages/founder.tsx | 12 Dec 2026 |
| Founder | Sateesh Kumar Rawat, Founder and CEO (founder page, Person schema). Page says born 2005, started coding at 11, also co-founded Estato and partner at Ubiduby Fashion | pages/founder.tsx lines 92-133; SchemaMarkup.tsx line 330 | 12 Dec 2026 |
| Services (home) | Website Design and Development, Mobile App Development, AI Agent Development, AI Chatbot Development, SEO and AI Search Optimization | components/sections/ServicesGrid.tsx | 12 Dec 2026 |
| Statement on home | "a Lucknow studio building websites, mobile apps and AI agents for businesses across India and Kuwait ... one small team" | components/sections/IntroStatement.tsx | 12 Dec 2026 |
| Social profiles (Footer, actual links) | facebook.com/61575876269804, x.com/WebNovaCrew, linkedin.com/company/web-nova-crew, instagram.com/web_nova_crew | Footer.tsx lines 17-26 | 12 Dec 2026 |
| Home claims already on page (owner-written, no figures) | you own code, designs and accounts after payment; support period after go-live; 24 hour reply | home.tsx reasons/FAQ/CTA | 12 Dec 2026 |

- Official conflicts:
  - Founder: `client/src/data/team.ts` (feeds /team) lists "Arjun Kapoor, Founder and CEO", "Priya Sharma, CTO and Co-Founder (ex-Google)", "Rahul Verma", etc., with stock Unsplash photos and invented-looking bios ("ex-Infosys/Wipro", "30+ projects"). `/founder` and the Person schema say Sateesh Kumar Rawat. The team page data looks like template filler and contradicts the founder page. Do not use any /team facts on the home page; owner must confirm the real team.
  - Social URLs: Footer vs SchemaMarkup `sameAs` (see SEO before).
  - Scale numbers: about.tsx says "50+ projects, 25+ team members, 10+ countries, 4.9/5"; the old home meta said "200+ apps"; the portfolio shows 12+ named clients; team.ts lists 9+ people. These do not agree.
  - Business scope: SchemaMarkup `areaServed` lists US/UK/AU/CA but omits Kuwait; hero says Lucknow and Kuwait.
- Competitors out of date or weak: #3 (Deep Infotech) quotes "12+ years, 6000+ customers, 5000+ projects" (unsourced) and uses PHP5/jQuery/Photoshop as its stack; #5 (Signature IT) says "top 5 ... in the world" and "3.5 billion searches" (unsourced, repeated) and contradicts itself on years ("8 years" in body vs "founded 2021" in SERP summaries). #1 (Zerozilla) is a Bengaluru company with a generic Lucknow template page (lists Lucknow areas, mentions blockchain/AR/green hosting trends, no local address on page).

## NOT_VERIFIED claims (writer must NOT state these unless the owner confirms with proof)
- "India's No.1 / India's #1 / India's leading / top / best" web and app agency (Head.tsx suffix, SchemaMarkup description, about meta, old home meta).
- "200+ apps delivered" (old home meta); "50+ projects", "100% client satisfaction", "25+ expert developers/Team Members", "20+ developers", "10+ countries served" (about.tsx); "250+ apps", "7+ years" (as quoted by the owner from the old site; the repo says founded 2023, so "7+ years" contradicts the repo).
- "4.9/5 rating", AggregateRating 4.9 in schema, "4.9/5 from our clients" (about.tsx).
- Badges on about.tsx: "Top Rated on Clutch", "Best Web Agency 2024", "ISO Certified", "Google Partner". No evidence in repo.
- Testimonials component (Rajesh Kumar of TechFlow India, Priya Sharma of EcoStyle, Dr. Amit Patel of HealthFirst "bookings increased 400%", Sarah Johnson, Vikram Singh, Michael Chen) look fabricated or unverified; "HIPAA-compliant telemedicine app in 5 months" is also unverified. Do not rely on them for a "Testimonials" H2 text or Review schema until real, attributable quotes are supplied.
- Portfolio and case studies: Al Mulla Exchange Kuwait, Kuwait Airways Booking, Talabat Clone, Seha Health Kuwait, Mumbai Realty Hub, Delhi Public School LMS, FinTech Dashboard Pro, Luxe Estate, HealthCare Connect (portfolio.tsx / caseStudies.ts). Several name real third-party brands, which looks like invented or clone work. Only "Estato" (owner co-founded, per founder page) is plausibly real; "GroceryGo" and "LuxeKart" on the home page are not proven either. Owner must confirm which are real, shipped and shareable.
- Team members (team.ts): all names, roles, ex-employer bios and skill claims.
- Kuwait: there is no verified Kuwait address, phone or entity in the repo. "Serves Kuwait" comes from the owner brief; do not claim a Kuwait office.
- "Visit our Lucknow office for face-to-face meetings" and "24x7 support", "Google Partner", "ISO" (location and about pages): not confirmed.
- Any price figure. /pricing has plans but their accuracy was not checked in this research; competitor and third-party cost ranges (Rs 15,000 to 50,000 etc.) are agency marketing and must not be restated as our prices.
- Founder details that are personal (age, "earning Rs 20K a month at 15", family background) are not suited for the home page.

## The 5
Search: WebSearch "website development company in Lucknow", mode standard, blocked webnovacrew.com, 12 Dec 2026. Position 2 (Websofy) returned 503 on fetch and was skipped; the sixth organic result (Mojo Technologies) was used instead. SERP features not used as competitors: GoodFirms and other directories (appear on the app SERP), a 2026 listicle (aipeakflow.com "15 Best Web Development Companies in Lucknow for 2026"), and cost-guide pages from codingclave.com and navpatra.com (appear for the cost query). No Reddit or video seen. No Google Maps pack data was available (no scraping of Google).

1. Website Development Company in Lucknow | Zerozilla | https://zerozilla.com/services/website-development-company-in-lucknow/ | undated | ~4,900 words incl. nav/footer; ~2,300 body | angle: Bengaluru agency's Lucknow template page; long guide (why you need a site, 5-step process, how to choose, 10 service types, trends) | title: "Website Development Company in Lucknow | Web Designing in Lucknow" (64) | meta: "Zerozilla, a leading Website Development Company in Lucknow, delivers creative and responsive web designing in Lucknow to help businesses grow and stand out online." (164)
2. Professional Website Design & Development Company in Lucknow | Deep Infotech | https://www.deepinfotech.co.in/ | undated | ~1,200 words | angle: 12 years, big unsourced numbers (6000+ customers, 5000+ projects), full IT service list, training/internship | title: "Professional Website Design & Development Company in Lucknow" (60) | meta: "Deep Infotech is a leading IT Company in Lucknow offering Website Development, Software Development, Digital Marketing, SEO, Graphic Designing, Mobile App Development, and IT Training Services. Call us at 7080346777." (214, too long)
3. Web Development Company in Lucknow | Mind You Infotech | https://mindyouinfotech.com/web-development-company-in-lucknow | undated | ~1,100 words | angle: frontend/backend stack, ISO 9001:2015 badge, "no hidden charges", Indira Nagar address and phone shown, short FAQ | title: "Web Development Company in Lucknow | Mind You Infotech" (56) | meta: "Mind You Infotech builds responsive websites and web applications in Lucknow with custom development, modern UI, APIs, integrations and scalable architecture." (160)
4. Website development company in Lucknow | Signature IT | https://signaturesoftware.in/website-development/ | undated | ~1,950 words | angle: package listing (10-page dynamic site with domain, hosting, SSL, 1 year maintenance), "why a website matters", MLM software side business | title: "Website development company in Lucknow | Web Development Company Lucknow" (73) | meta: "Signature IT provides the best website development and designing services in Lucknow. Hire us today for your business website development." (137)
5. Web Development Company in Lucknow | Mojo Technologies | https://www.mojotechnologies.com/website-development.html | undated | ~390 words | angle: thin service page, static/dynamic/e-commerce/custom/design list, phone CTA | title: "Web Development Company in Lucknow I Website Development" (57) | meta: "Mojo Technologies is a leading Website Development Company in Lucknow, we provide all type of professional web development and designing services in Lucknow." (157)

Per-page notes (read in full via curl; fields in order):
- #1 H1/H2: H1 not exposed in the markup; page H2s: "Website Development Company in Lucknow", "Why do you need website for your business", "What is the Process of Website Designing Services?" (5 H3 steps: requirement gathering, UI/UX, development, content and SEO, testing/launch/maintenance), "Best website development company in Lucknow", "Steps to choose" (8 items: needs, portfolio, reviews, technical expertise, SEO and mobile, timeline, pricing, support), "Types of Web Development Services" (10), "Web Design and Development Latest Trends", "Future enhancement" (PWA, voice, AI chatbots, AR, blockchain, green hosting), tech list. Keywords: "website development company in Lucknow" repeated every few sentences (stuffed), "website designing company in Lucknow", "web designers in Lucknow", areas (Hazratganj, Gomti Nagar, Aliganj, Indira Nagar, Mahanagar, Ashiyana, Charbagh). Schema: Article, Organization, Person, BreadcrumbList (no FAQPage, no LocalBusiness). Trust: "200+ businesses", client logos, case studies for Legrand and Nikon (elsewhere on site), no Lucknow address. Weaknesses: keyword stuffing, generic trend filler, no local proof, no pricing.
- #2 H2s: "Our Valuable Clients", "12+ Year's Of Success... Why Choose Us", "Our Services", "You want to Increase your business?". Keywords: website design / development / digital marketing / SEO / mobile app / hosting "in Lucknow"; PHP, WordPress, HTML5. Schema: none found. Trust: stat counters only, phone in meta. Weaknesses: unsourced big numbers, job/training banners, outdated stack, no FAQ, no author/date.
- #3 H1s: "Web Development Company in Lucknow", "Top-Class Website Development Services in Lucknow" (multiple H1s). H2: "What is web development?", "Why do businesses need web development?", "Are there any hidden charges once web development work is completed?", "What services are included in web development?", "May I see the web development work during development?". Keywords: web/website development Lucknow, ecommerce, WordPress, React, PHP, Node, redesign. Schema: Organization, WebSite (no FAQPage even though it has an FAQ). Trust: ISO 9001:2015 badge, full address (Indira Nagar 226016), phone, two emails. Weaknesses: multiple H1s, broken English, 5 short FAQs, no portfolio proof on page, no pricing.
- #4 H1 "Website development"; H2s: "Website Development Company in Lucknow", "Dynamic Website Features" (package), "Start Your Website With ...", "Why Choose", "Why Do Your Business Need Website Design & Development Services?" (24x7, global reach, cost-effective marketing, leads, insights, beat competition). Keywords: web designing, domain, hosting, SSL, mobile app, SEO/digital marketing, "8 years". Schema: Organization, WebPage, BreadcrumbList, SoftwareApplication, Offer, SearchAction (no FAQPage/LocalBusiness). Weaknesses: duplicated paragraphs, unsourced "top 5 in the world", MLM menu mixed into nav, weak copy.
- #5 H1 "Website Development"; no H2; H4 service list; no schema, no FAQ; phone only. Weaknesses: thin, no proof; ranks on keyword match and domain age.

Rank-for keywords are inferred from title, H1, H2 and body placement; no Ahrefs/Semrush/DataForSEO pull was done (not configured or not run, to keep credits at 0), so mark all "inferred".

## Must-cover content gaps (3+ of the 5 cover it, and we don't)
Verify every claim on the owner's own pages before writing.
- Explicit "website development company in Lucknow" entity statement in the opening plus a clear service list for websites (custom/dynamic, e-commerce, redesign, CMS/WordPress): #1, #2, #3, #4, #5 (5 of 5). Home currently says "Website Design & Development" only as a card title. Add a short "What we build" paragraph under Services and in the intro.
- SEO built into the website: #1, #2, #4 (also #3 via "scalable"). Home has "Built to Be Found" (good); name "SEO-friendly website" in plain words.
- Mobile responsive / mobile-first design: #1, #2 ("mobile friendly website designing"), #4. Add one natural mention.
- Process in named steps (requirements, design, development, SEO/content, testing, launch, support): #1 (5 steps), #4 (partly), #3 (partly). Home has 4 steps; keep, but add that website projects include testing and post-launch support.
- Tech stack or platforms named: #1 (React, Vue, Angular, Node, Laravel), #3 (React, WordPress, PHP, Node, Java), #2 (PHP, WordPress). Home names no stack; add one line (only technologies the team really uses; confirm: Flutter, React Native and React are named elsewhere on the site).
- Local trust and contact proof: #3 (address, phone, emails), #2 (phone in meta), #5 (phone). Our verified address, phone and email exist; add them in the intro-near CTA and footer, with LocalBusiness schema kept (rating removed).
- Pricing/cost/"no hidden charges" reassurance: #3 (explicit), #4 (package). Add an honest FAQ and a link to /pricing; no numbers unless owner supplies them.
- Support and maintenance after launch: #1, #3, #4. Present as "Support After Launch" (exists); confirm the support length with the owner.
- Why a business needs a website in Lucknow/local market angle: #1, #4. A one or two sentence answer in intro/FAQ, not a section.
- Lucknow areas served: #1 lists 7 areas; we have 19 area pages. Add a short "Areas we serve" line with internal links.

## Worth-adding gaps (1-2 of the 5, but useful)
- "How to choose a website development company" checklist (#1 only; strong FAQ/answer-engine target).
- "Can I see work during development" transparency (#3 only; we have sprint demos).
- ISO/certification badge (#3): do NOT add unless the owner proves it.
- Industries served (#1 only; we have a stronger set).
- Digital marketing/SEO bundle (#2, #4): we offer SEO, AEO, GEO.

## Strategy to rank
Observations: the whole SERP is local agency service pages with titles that begin with the exact head term, thin to medium copy (390 to 2,300 body words), almost no schema beyond Organization (none has FAQPage or LocalBusiness with a real address), and no one explains AI agents, chatbots, or AI search. The ranking edge here is relevance, a clear Lucknow identity, local trust signals and answer-ready structure, not length.
1. Match the 5 on the shared must-haves above (website types, SEO included, responsive, process, stack, local contact proof, pricing honesty, support).
2. Title, H1 and first paragraph carry "website development company in Lucknow" exactly once each; supporting variants ("web design", "website designing", "app development", "Lucknow") appear naturally in H2s and paragraphs under them. No repetition for count (Zerozilla stuffs it every few sentences; do not copy that).
3. Do not chase their unsourced claims (6000+ customers, "top 5 in the world", ISO). Our proof is our verified address/phone/email, the 2023 founding fact, the owner-confirmed work, and a FAQ that answers real buyer questions.
4. Add FAQPage schema matching the visible FAQ (the page already has FAQSchema), and keep LocalBusiness/ProfessionalService with the verified address; remove the unverified aggregateRating and "No.1" text before publishing.
5. Keep the page the right type: a Lucknow agency home page. Do not let it read as an app-development page (that cluster belongs to /locations/app-development-lucknow) or a national AI agency page.
6. Thin supporting pages are the ceiling for this strategy: a dedicated `/services/website-development-lucknow` (or similar) and `/services/ai-agent-development` would let the home page stay broad. Not in scope for this task.

## Information gain (what we add that the top 5 lack)
- A Lucknow website agency that also builds AI agents and WhatsApp/website chatbots; none of the 5 explains an AI agent versus a chatbot (existing FAQ, keep).
- SEO plus AEO, GEO and LLM SEO (AI search) explained in plain words in the FAQ; none of the 5 mention it.
- Source code, design and account ownership stated plainly after payment (none of the 5 do; existing FAQ and reasons block).
- Named process with a demo at the end of each sprint (we state it; only #3 says clients can see work in progress).
- Verified local contact block (address, phone, email) and a short areas-served line linking to our Lucknow area pages.
- A "how to choose a website development company" answer written from the buyer's side (shares topic with #1 only; our version is original and honest).
- An honest cost answer: what drives cost, what to ask for in a quote, link to /pricing, no invented figures (competitors either hide cost or quote unsourced numbers).
- Kuwait as a stated market with a link to /services/app-development-kuwait (none of the 5 mention it; #3 lists Oman, USA, Australia).

## Recommended H2s for every home section (Title Case; keyword placed where it reads naturally)
Current H2s are brand-feel taglines with no keywords. Proposed; the first-sentence keyword goes in the paragraph under each H2.

| Section (home.tsx) | Current | Recommended H2 | Notes |
|---|---|---|---|
| Hero | H1 only | H1 per above ("Website Development Company in Lucknow" + rotating line) | First 100 words: "Lucknow", "websites", "mobile apps", "AI agents" |
| Intro statement (IntroStatement.tsx) | paragraph, no heading (aria-label "intro-label") | Add a real H2 or keep it as the first paragraph; recommended heading: **A Lucknow Studio for Websites, Apps and AI Agents** | Add "website development company" once in the paragraph, name Kuwait |
| Services | "Apps, AI and Search, Built to Work Together." | **Website, App and AI Agent Development Services in Lucknow** | Paragraph under it: Website development first, then app development company in Lucknow link to /locations/app-development-lucknow, AI chatbot link, SEO/AEO/GEO |
| Process | "From Idea to Launch, Without the Guesswork." | **Our Website and App Development Process** | Keep 4 steps; mention testing and support |
| Selected work | "Products We've Shipped." | **Selected Website and App Projects** | Only owner-confirmed projects (see NOT_VERIFIED) |
| Industries | "Built for the Way Your Industry Works." | **Websites, Apps and AI for Your Industry** | Keep 6 industries |
| Why us | "A Small Team That Ships." | **Why Businesses in Lucknow Choose Web Nova Crew** | Avoid superlatives; "choose" is not a claim of ranking, but the owner should confirm the framing |
| Areas served (new, optional) | none | **Website Development Across Lucknow** | One short paragraph and links to the 19 area pages |
| Testimonials | "What Our Clients Say" | **What Our Clients Say** (only with real, attributable quotes; otherwise drop the section) | NOT_VERIFIED content today |
| FAQ | "Questions, Answered." | **Website Development Company in Lucknow: Common Questions** | Natural keyword; FAQ list below |
| Final CTA | "Have an Idea? Let's Build It." | **Have an Idea? Let's Build It.** (keep) | Keep verified phone |

## FAQ list for the home page (12 items; each answered in the first sentence)
1. What does a website development company in Lucknow do? 
2. Which is the best website development company in Lucknow? (answer: how to judge, our relevant facts, no self-ranking)
3. How do I choose a website development company in Lucknow?
4. How much does website development cost in Lucknow? (depends on pages, features, e-commerce; link /pricing)
5. Are there any hidden charges after the website is built?
6. How long does it take to build a website? (keep; expand with ranges only if owner approves)
7. Do you build mobile apps as well as websites? (Flutter, React Native, iOS, Android; link /locations/app-development-lucknow)
8. Will my website be SEO-friendly and ready for AI search? (link to the SEO/AEO/GEO explanation)
9. What is an AI agent, and how is it different from a chatbot? (keep)
10. Do you build WhatsApp and website chatbots? (link /services/ai-chatbot-development)
11. Will I own the code and the design? (keep)
12. Do you work with businesses in Kuwait? (link /services/app-development-kuwait; do not claim a Kuwait office)
Also keep: "What do AEO, GEO and LLM SEO mean?", "Do you provide support after launch?" and "Which industries do you work with?" if space allows (current FAQ has these; not all 15 need to be shown).

Sources: Google autocomplete (suggestqueries, hl=en gl=in, 12 Dec 2026): "website development company in lucknow", "app development company in lucknow", "web design company lucknow", "ai agent development company india", "mobile app development company kuwait", "software company in lucknow", "ai chatbot development company"; WebSearch SERPs for the three head terms and for the cost query (12 Dec 2026); competitor FAQs/H2s from #1, #3, #4.

## Format and schema notes
- All 5 are plain service pages; none has FAQPage schema. 3 of 5 have Organization/WebSite only; 2 have no schema. Ours: keep FAQPage + ProfessionalService/LocalBusiness (verified address); drop the AggregateRating until real reviews exist.
- Only #1 and #4 have tables/packages or checklists; #1 has the "how to choose" checklist. A compact FAQ block plus an areas-served line is enough.
- No competitor has a date, author or method, so an "Updated" line and a named founder/contact is a small trust edge (founder name only as confirmed by the owner).
- Length: competitor body text is 390 to about 2,300 words; our home page is a business home page, so depth comes from clear sections and the FAQ, not word count (no target).
- Metrics provenance: autocomplete queries (suggestqueries.google.com, hl=en, gl=in, desktop, 12 Dec 2026); no volume/KD/CPC data used; no GSC data (property not connected).
- Meta change log suggestion: old title "Top App Development Company in India & Kuwait – AI-Powered Mobile App Solutions" -> new "Website Development Company in Lucknow | Web Nova Crew"; reason: SERP match and cannibalization with /services/app-development-india and /services/app-development-kuwait. CTR before: n/a (no GSC).
