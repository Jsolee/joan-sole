import type { SceneName } from "@/blocks/scenes";

// Every figure here comes from the repos, the stores or the Dev-Brain vault. No invented metrics.

export const site = {
  name: "Joan Solé",
  role: "Fullstack developer",
  city: "Barcelona",
  email: "joansolejimenez@gmail.com",
  github: "https://github.com/Jsolee",
  linkedin: "https://www.linkedin.com/in/joansolejimenez",
  cv: "/joan-sole-cv.pdf",
  url: "https://joan-sole.com",
};

export type Img = { src: string; w: number; h: number; alt: string };
export type Film = { src: string; poster: string; w: number; h: number; alt: string };
export type Link = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  kind: string;
  year: string;
  line: string;
  role: string;
  stack: string[];
  status?: string;
  links: Link[];
  colors: { bg: string; fg: string };
  gallery: (Img | Film)[];
  store?: { since: string; devices: string };
  problem: string;
  did: string;
  result: string;
};

const img = (src: string, w: number, h: number, alt: string): Img => ({ src, w, h, alt });
const film = (src: string, poster: string, w: number, h: number, alt: string): Film => ({ src, poster, w, h, alt });
export const isFilm = (m: Img | Film): m is Film => "poster" in m;

const appStore = (id: string): Link => ({ label: "App Store", href: `https://apps.apple.com/app/id${id}` });

export const projects: Project[] = [
  {
    slug: "traingenio",
    name: "Traingenio",
    kind: "AI training platform at TheEtailers",
    year: "2026",
    line: "Upload a company manual and get a course back: avatar and motion videos, quizzes, an exam and a learner app.",
    role: "Two-developer team. I built the learner area and its app, the motion-video composition, the public site and the HTML video engine.",
    stack: ["Next.js 16", "Prisma", "Supabase", "Remotion", "Gemini", "Expo"],
    status: "App Store and Google Play",
    links: [{ label: "traingenio.ai", href: "https://traingenio.ai" }, appStore("6838721449"), { label: "Google Play", href: "https://play.google.com/store/apps/details?id=ai.traingenio.app" }],
    colors: { bg: "#5dd62c", fg: "#071403" },
    gallery: [img("/work/traingenio/app.webp", 600, 1304, "The Traingenio learner app"), img("/work/traingenio/store.webp", 1024, 500, "Traingenio on the App Store and Google Play")],
    store: { since: "Dec 2026", devices: "iPhone and Android" },
    problem: "Companies have manuals, catalogues and slide decks nobody reads, and making video training by hand is slow and expensive.",
    did: "On a team of two I built the learner side: the learner area, daily quizzes and exams, and the Expo app now on both stores. I also built the motion-video composition in Remotion, then an HTML video engine whose schema refuses network calls, timers and randomness so every render comes out the same, and an MCP server so a customer’s own agent can record tutorials.",
    result: "A company uploads a document and gets a course back with video, quizzes and an exam. 22 seconds of 1080p render in about 20 seconds.",
  },
  {
    slug: "picgenio",
    name: "Picgenio",
    kind: "AI product photography at TheEtailers",
    year: "2026",
    line: "One product photo in, a campaign out: editorial shots, lifestyle scenes and video.",
    role: "Team product. I built the video generator, Campaigns v2, the design-system overhaul, onboarding and the partner landings.",
    stack: ["Next.js", "Prisma", "Gemini", "Kling", "Veo 3", "Stripe"],
    links: [{ label: "picgenio.ai", href: "https://picgenio.ai" }],
    colors: { bg: "#ff6a4a", fg: "#1c0500" },
    gallery: [
      img("/work/picgenio/original.webp", 1000, 1000, "The product photo a shop uploads"),
      img("/work/picgenio/editorial.webp", 1200, 1490, "An editorial shot made from it"),
      img("/work/picgenio/scene.webp", 1289, 1600, "The same armchair in a living room"),
      img("/work/picgenio/social.webp", 1000, 746, "A social post made from the same photo"),
    ],
    problem: "Shops need dozens of product images and videos for every launch, and a studio shoot for each one doesn’t scale.",
    did: "I built the video generator: a cascade of seven Kling models with Google Veo as the fallback, storyboards generated scene by scene in parallel and stitched in the browser, and generation that survives navigation and reloads. Also Campaigns v2, the design-system overhaul, onboarding and the partner landings.",
    result: "One product photo becomes editorial shots, lifestyle scenes and video. A failed generation now stops about 10 seconds sooner, and videos no longer vanish when their CDN links expire.",
  },
  {
    slug: "voice",
    name: "Council voice agent",
    kind: "Phone agent at TheEtailers",
    year: "2026",
    line: "Residents of Santa Coloma de Gramenet call and book, change or cancel a bulky-waste pickup by voice, in Catalan or Spanish.",
    role: "Sole developer: the ElevenLabs agent and the broker to the council’s booking system.",
    stack: ["ElevenLabs", "Next.js", "7 webhooks", "Twilio", "Vercel KV"],
    status: "In testing",
    links: [],
    colors: { bg: "#ffcf3f", fg: "#1f1600" },
    gallery: [],
    problem: "Residents had to call during office hours to book a bulky-waste pickup, and the booking system had no voice channel.",
    did: "I built the phone agent and the broker between it and the council’s booking system, alone. Seven webhooks, a street dictionary that turns the Spanish names people say into the Catalan names the council uses, the council’s limits checked before anything is booked, and retries for the booking system’s temporary failures. The booking system stores dates as local midnight in UTC, so every date goes through Europe/Madrid.",
    result: "In testing with the council. Residents can book, change or cancel a pickup by phone in Catalan or Spanish, and the handover pack includes an operations manual and a data-protection register.",
  },
  {
    slug: "bitllets",
    name: "bitllets.cat",
    kind: "Ticketing company, co-founder",
    year: "2026",
    line: "Tickets and door control for clubs, venues and wineries, sold under each client’s brand and paid into each client’s own bank.",
    role: "Co-founder. I run the nightlife side and write most of the code.",
    stack: ["Next.js 16", "Expo", "Supabase", "Redsys", "three.js"],
    status: "Live and on the App Store",
    links: [{ label: "bitllets.cat", href: "https://bitllets.cat" }, appStore("6831376037")],
    colors: { bg: "#a7ff9c", fg: "#06120a" },
    gallery: [
      film("/work/bitllets/film-seats.mp4", "/work/bitllets/film-seats.webp", 360, 640, "Picking a seat in a 3D venue"),
      film("/work/bitllets/film-brand.mp4", "/work/bitllets/film-brand.webp", 360, 640, "Sales under the client’s own brand"),
      img("/work/bitllets/app-home.webp", 600, 1304, "The staff app: tonight’s sales"),
      img("/work/bitllets/app-door.webp", 600, 1304, "The staff app at the door"),
    ],
    store: { since: "Dec 2026", devices: "iPhone" },
    problem: "Clubs, venues and wineries sell through platforms that hold their money and put someone else’s brand on their tickets.",
    did: "A multi-client platform where every row belongs to an organisation. Each client is paid through their own Redsys terminal, sales embed on the client’s site under their own domain, a 3D preview shows the seat before you buy it, and a staff app on the App Store runs the door, with a demo club that deletes itself after 24 hours.",
    result: "In production since November 2026, with 1,554 tests behind it.",
  },
  {
    slug: "lanit",
    name: "La Nit",
    kind: "Club platform in Vilafranca del Penedès",
    year: "2026",
    line: "Online sales, promoters, guest lists and an offline door app for a 1,000-capacity club, replacing a commercial ticketing platform.",
    role: "Sole developer. Public site designed by Pol Alcoverro.",
    stack: ["Next.js 16", "Supabase", "Expo", "Redsys", "Wallet passes"],
    links: [{ label: "lanitvilafranca.cat", href: "https://lanitvilafranca.cat" }],
    colors: { bg: "#e50914", fg: "#ffffff" },
    gallery: [film("/work/lanit/film-door.mp4", "/work/lanit/film-door.webp", 360, 640, "Selling, paying and scanning at the door"), img("/work/lanit/pass.webp", 1125, 432, "The wallet pass")],
    problem: "A 1,000-capacity club wanted to stop paying a commercial ticketing platform and own its sales, its promoters and its door.",
    did: "Online sales with Redsys and Bizum, promoter links, guest lists, wallet passes, a live dashboard and a door app that keeps working with no signal. Postgres decides stock, money and entry, QR codes are signed with a key that never leaves the database, and the door works offline with a manifest that carries no personal data.",
    result: "The first version shipped in one day: 66 commits, 19 migrations and 605 tests. A scan answers in 0.34 ms at p95, and twenty buyers racing for five places get exactly five tickets.",
  },
  {
    slug: "most",
    name: "MOST",
    kind: "Website for a party series",
    year: "2026",
    line: "Its own site, domain and ticket sales, built from the client’s design, with a 3D map of Vilafranca.",
    role: "Developer, from the client’s design.",
    stack: ["Next.js 16", "MapLibre", "Redsys"],
    links: [{ label: "mostvilafranca.cat", href: "https://mostvilafranca.cat" }],
    colors: { bg: "#c12147", fg: "#ffffff" },
    gallery: [img("/work/most/events.webp", 1440, 900, "MOST event pages and tickets"), img("/work/most/phone.webp", 390, 844, "MOST on a phone"), img("/work/most/mascot.webp", 600, 491, "The MOST mascot")],
    problem: "A party series wanted a site, a domain and ticket sales of its own.",
    did: "Built from the client’s design: the home, event pages with their posters, ticket sales with Redsys and a 3D map of Vilafranca in MapLibre with OpenFreeMap tiles.",
    result: "Live at mostvilafranca.cat, with its own domain, email and checkout.",
  },
  {
    slug: "scachs",
    name: "Scachs",
    kind: "Chess app for iPhone",
    year: "2026",
    line: "Chess for people who love it but rarely play: twelve guardians cut from minerals, puzzles from real games and reviews of your own games, on the phone.",
    role: "Solo: design, Swift, Metal and the data pipeline.",
    stack: ["Swift", "SwiftUI", "Metal", "Stockfish 19", "Blender"],
    status: "On the App Store",
    links: [appStore("6829113197"), { label: "Source on GitHub", href: "https://github.com/Jsolee/chess-puzzle-app" }],
    colors: { bg: "#c9bbfa", fg: "#150f2b" },
    gallery: [img("/work/scachs/store-1.webp", 600, 1304, "Learn from your own games"), img("/work/scachs/store-2.webp", 600, 1304, "Challenge the guardians"), img("/work/scachs/store-3.webp", 600, 1304, "Your games, reviewed"), img("/work/scachs/store-4.webp", 600, 1304, "Every move, explained")],
    store: { since: "Nov 2026", devices: "iPhone" },
    problem: "Most chess apps are built for people who play every day. I wanted one for people who love the game and rarely play.",
    did: "The design, glass-gem pieces rendered in Blender that catch the light as you tilt the phone, Stockfish 19 compiled into the app so reviews work offline, move labels calibrated on 1,016,588 Lichess games across ten rating bands, and a pipeline that packs 100,741 puzzles into 4.8 MB.",
    result: "On the App Store since November 2026 and on version 1.5 a month later, in Catalan, Spanish and English, with no accounts and no data collected. The source is public.",
  },
  {
    slug: "batty",
    name: "Batty",
    kind: "Music player for iPhone",
    year: "2026",
    line: "Each album cover colours the whole screen, and a DJ that runs on the device talks between songs.",
    role: "Built with Pol Alcoverro. I set up the project and its Gitflow and wrote most of the DJ.",
    stack: ["Swift 6", "SwiftUI", "SwiftData", "Foundation Models"],
    status: "On the App Store",
    links: [appStore("6835457738")],
    colors: { bg: "#b5f23d", fg: "#1f1a33" },
    gallery: [film("/work/batty/film.mp4", "/work/batty/film.webp", 360, 780, "Every song paints the screen"), img("/work/batty/now.webp", 600, 1304, "Now playing"), img("/work/batty/dj.webp", 600, 1304, "Batty DJ")],
    store: { since: "Nov 2026", devices: "iPhone, iPad and Mac" },
    problem: "Music players look the same whatever you play, and a DJ that talks usually needs a server.",
    did: "Two playback engines behind one player, a hidden web view for YouTube and AVPlayer for local files, sharing the queue, the lock screen and CarPlay. The DJ’s lines come from Apple’s on-device model with a four-second limit and a neural voice, and songs are ordered by tempo and key. 53 pull requests between the two of us, on a Gitflow I set up.",
    result: "On the App Store. Text contrast is enforced in code and tested against 729 cover colours.",
  },
  {
    slug: "rebost",
    name: "Rebost",
    kind: "Finance app for iPhone",
    year: "2026",
    line: "Spending and income logged almost on their own: Apple Pay payments arrive by themselves, and every figure stays on the iPhone.",
    role: "Built with Pol Alcoverro: his idea, published on my developer account. 98 of its 182 commits are mine.",
    stack: ["Swift 6", "SwiftUI", "SwiftData", "App Intents", "Foundation Models"],
    status: "On the App Store",
    links: [appStore("6827483189")],
    colors: { bg: "#24506f", fg: "#ffe08f" },
    gallery: [img("/work/rebost/store-1.webp", 600, 1304, "Two taps, logged"), img("/work/rebost/store-2.webp", 600, 1304, "Apple Pay logs itself"), img("/work/rebost/store-3.webp", 600, 1304, "Your month, in one wave"), img("/work/rebost/store-4.webp", 600, 1304, "Your data stays on your iPhone")],
    store: { since: "Dec 2026", devices: "iPhone" },
    problem: "In Spain, Apple doesn’t let other apps read Wallet payments, and every bank only shows its own accounts.",
    did: "A native app that gathers every source in one list. A Shortcuts automation hands each Apple Pay payment to the app with the shop and the category, a double tap on the back of the iPhone logs cash or Bizum in seconds, recurring charges log themselves and bank statements import without duplicates. Apple Intelligence sorts what’s left, on the device.",
    result: "On the App Store since December 2026, in Catalan, Spanish and English. No accounts and no servers, 262 tests, and 15 decisions on record.",
  },
  {
    slug: "wealdmark",
    name: "Wealdmark",
    kind: "Board game for iPhone and the browser",
    year: "2026",
    line: "A turn-based board game for three to six friends, on an island where every tile has its own people at work.",
    role: "Solo: design, 3D, rules, server and apps.",
    stack: ["TypeScript", "React", "three.js", "Blender", "Cloudflare Workers", "Capacitor"],
    status: "On the App Store",
    links: [appStore("6840433864")],
    colors: { bg: "#3f9fb0", fg: "#04181c" },
    gallery: [img("/work/wealdmark/screen-1.webp", 600, 1304, "A Wealdmark match by day"), img("/work/wealdmark/screen-2.webp", 600, 1304, "The same island at night"), img("/work/wealdmark/screen-4.webp", 600, 1304, "The island up close"), img("/work/wealdmark/screen-5.webp", 600, 1304, "The guided first match")],
    store: { since: "Dec 2026", devices: "iPhone" },
    problem: "Friends want to play a long board game together, and never find the same free evening.",
    did: "Everyone plays their turn when they can, and the phone tells them when it’s theirs. The rules are a pure engine that ran 10,000 random matches without an error, every match lives in its own Cloudflare Durable Object, and the server hides from each player what they shouldn’t know. The island, its people and its pieces are modelled in Blender by scripts, and the light follows the real time of day.",
    result: "On the App Store three weeks after the first commit. It also runs in the browser, and it’s hosted on a free plan.",
  },
  {
    slug: "fresnel",
    name: "Fresnel",
    kind: "Mac app for product films",
    year: "2026",
    line: "3D device mockups and product films of live apps, lit like product photography and directed from a chat.",
    role: "Solo.",
    stack: ["Rust", "wgpu", "MCP"],
    links: [{ label: "Fresnel site", href: "https://fresnel.jsolee.workers.dev" }],
    colors: { bg: "#e3b47a", fg: "#1d1408" },
    gallery: [film("/work/fresnel/film.mp4", "/work/fresnel/film.webp", 360, 640, "A Fresnel product film"), img("/work/fresnel/arch.webp", 1200, 1200, "A Fresnel set"), img("/work/fresnel/cyc.webp", 1200, 1200, "Another Fresnel set")],
    problem: "Product films of an app usually mean a screen recording dropped into a template.",
    did: "A Mac app in Rust and wgpu that renders a live app or site inside 3D devices under studio light, records pages at a true 60 fps by giving them a virtual clock, and takes direction from Claude through its own MCP server.",
    result: "A frame renders in about 0.2 seconds on an M4, with exports from H.264 to ProRes.",
  },
  {
    slug: "qusap",
    name: "QusAP",
    kind: "Learning platform for a UPC school",
    year: "2026",
    line: "Instant grading for a whole university course, where every student gets their own numbers. It replaced a legacy Access system, and 132 students use it every week.",
    role: "Sole developer.",
    stack: ["Next.js 16", "Supabase", "Postgres RLS", "Stripe", "next-intl"],
    links: [{ label: "qusap.com", href: "https://qusap.com" }],
    colors: { bg: "#8fdcae", fg: "#04170c" },
    gallery: [
      img("/work/qusap/demo.webp", 1440, 900, "The same question, never repeated: every attempt draws new values"),
      img("/work/qusap/tools.webp", 1440, 900, "A real class, minute by minute: what the student sees and what the teacher sees"),
      film("/work/qusap/film.mp4", "/work/qusap/film.webp", 360, 640, "Every student, different numbers"),
      img("/work/qusap/course.webp", 1440, 900, "How a course is organised"),
      img("/work/qusap/phone.webp", 390, 844, "QusAP on a phone"),
      img("/work/qusap/brot.webp", 600, 600, "Brot, the QusAP mascot"),
    ],
    problem: "A UPC school graded its exercises with a legacy Access system.",
    did: "Courses, live classes with instant grading, parametrised questions that give each student their own values, Stripe billing and three languages. Row-level security on all 35 tables, the grading engine runs inside Postgres, and the teacher’s live console is pushed by the database. 472 commits since July, with 54 SQL smoke tests and the client’s grading spec checked case by case.",
    result: "132 students use it every week. A live class froze at 282 requests a second; one query per heartbeat fixed it, and an 80-student simulation ran with 0 errors on 4% of one core. The course page went from 3.5 MB to 0.41 MB.",
  },
];

export const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p])) as Record<string, Project>;

export const experience = [
  { years: "2026, now", org: "TheEtailers", role: "Fullstack developer, AI products", note: "Joined as an intern in March, permanent since September." },
  { years: "2026, now", org: "bitllets.cat", role: "Co-founder", note: "Ticketing and door control for nightlife and wine tourism." },
  { years: "2025 to 2026", org: "Bjarke Ingels Group", role: "IT intern", note: "Azure, Entra ID and Intune for an international architecture firm." },
  { years: "2024", org: "Ollé Amortidors", role: "Programmer and data analyst", note: "C++ and VBA tools for production planning." },
  { years: "2021, now", org: "FIB, UPC", role: "B.Sc. Computer Engineering", note: "Universitat Politècnica de Catalunya, in progress." },
];

export const kit = {
  repo: "https://github.com/Jsolee/jsolee-kit",
  body: "Ask an AI for a website and you get the page everyone else got. This is the skill I load in Claude Code so that doesn’t happen: it throws away the first idea, bans the default look and checks every screen twice. It’s open source.",
  examples: [
    { name: "Pliego", moment: "Invoices stack up while the VAT return fills itself", film: film("/work/kit/pliego.mp4", "/work/kit/pliego.webp", 1088, 680, "Pliego: invoices stack up through October, November and December until the quarter is done") },
    { name: "Bodega Llum", moment: "The glass takes the colour of each wine on the list", film: film("/work/kit/bodega-llum.mp4", "/work/kit/bodega-llum.webp", 1088, 680, "Bodega Llum: the glass changes colour with each wine on the list") },
    { name: "Fibra Gràcia", moment: "Light runs down each connected street", film: film("/work/kit/fibra-gracia.mp4", "/work/kit/fibra-gracia.webp", 1088, 680, "Fibra Gràcia: lines of light run down the streets of Gràcia") },
    { name: "Forn Mirall", moment: "Two cuts draw the mark onto the awning", film: film("/work/kit/forn-mirall.mp4", "/work/kit/forn-mirall.webp", 1088, 680, "Forn Mirall: the mark on the awning, then the two cuts drawing into it") },
    { name: "Clínica Dental Mar", moment: "A patient slides from the waiting room into the day", film: film("/work/kit/clinica-mar.mp4", "/work/kit/clinica-mar.webp", 1088, 680, "Clínica Dental Mar: Marc goes from the waiting room into chair 2") },
  ],
};

/** Joan's order. */
export const order = ["bitllets", "scachs", "traingenio", "picgenio", "qusap", "lanit", "most", "fresnel", "batty", "rebost", "wealdmark", "voice"].map((k) => bySlug[k]);

// How I work, one storey of the tower each. The artifacts are real, shortened to fit.
export const steps = [
  {
    scene: "decide" as const, by: "me",
    title: "First I write the decision down",
    body: "The problem, what I turned down and why. My agents read it before they touch any code.",
    kind: "note", artifact: ["The QR secret never leaves the database", "Turned down: keeping it on the door phone. A lost phone could forge tickets.", "Chosen: Postgres checks the signature, and the key stays in its vault."],
    figure: "222", proof: "decisions on record",
  },
  {
    scene: "write" as const, by: "agents",
    title: "Then my agents write it",
    body: "Claude Code, inside my rules: one branch per change, small commits, and hooks that stop it from skipping a step. That last line is what turns a block green.",
    kind: "code", artifact: ["feat(kit): show the kit through five", "  of its real pages in motion", "", "Co-Authored-By: Claude"],
    figure: "651", proof: "agent runs on record",
  },
  {
    scene: "test" as const, by: "agents",
    title: "Tests try to break it",
    body: "Against a real database, once per role. This one caught a check that let through anyone who wasn’t a promoter.",
    kind: "code", artifact: ["- if not (promoter_id = me()) then", "+ if not coalesce(promoter_id = me(), false) then", "    raise exception 'not allowed';"],
    figure: "1,554", proof: "tests on bitllets.cat alone",
  },
  {
    scene: "review" as const, by: "me",
    title: "And I answer for all of it",
    body: "Every change goes through a pull request and green checks. When something still breaks, I measure before I guess and write it up, so it happens once.",
    kind: "note", artifact: ["A live class froze", "Blamed: the database, at 0.7 ms a query.", "Found: a polling loop making 282 requests a second.", "Fixed: 80 students at once, 0 errors."],
    figure: "22", proof: "incidents written up",
  },
];

const shot = (slug: string, src: string) => bySlug[slug].gallery.find((m) => ("poster" in m ? m.poster : m.src) === src)!;
export type Stop = { scene: SceneName; slug: string; title?: string; text: string; shots: (Img | Film)[]; side: "left" | "right" };
export const work: Stop[] = [
  { scene: "qr", slug: "bitllets", side: "right", text: "Tickets and door control for clubs, venues and wineries, sold under each client’s brand and paid into each client’s own bank. I co‑founded it. Go on, scan the code.", shots: [shot("bitllets", "/work/bitllets/app-home.webp"), shot("bitllets", "/work/bitllets/app-door.webp")] },
  { scene: "chess", slug: "scachs", side: "left", text: "Chess for people who love it but rarely play. Stockfish runs inside the iPhone, and its move labels are calibrated on 1,016,588 real games. Designed and built alone.", shots: [shot("scachs", "/work/scachs/store-1.webp"), shot("scachs", "/work/scachs/store-3.webp")] },
  { scene: "course", slug: "traingenio", side: "right", text: "Upload a company manual, get a course back: video, quizzes, an exam and an app. In a team of two I built the learner side, its app and the engine that turns HTML into video.", shots: [shot("traingenio", "/work/traingenio/app.webp")] },
  { scene: "photo", slug: "picgenio", side: "left", title: "Picgenio starts with one product photo", text: "The kind a shop already has. White background, nothing else.", shots: [] },
  { scene: "campaign", slug: "picgenio", side: "left", title: "And gives back a campaign", text: "Editorial shots, scenes and video. I built the video generator, which falls through seven Kling models and Google Veo until one delivers.", shots: [shot("picgenio", "/work/picgenio/scene.webp"), shot("picgenio", "/work/picgenio/social.webp")] },
  { scene: "students", slug: "qusap", side: "right", text: "132 university students use it every week, one tower each, and every one of them gets different numbers in the same exercise. It grades them on the spot and replaced a legacy Access system.", shots: [shot("qusap", "/work/qusap/phone.webp")] },
  { scene: "floor", slug: "lanit", side: "left", text: "Sales, promoters, guest lists and a door app that works with no signal, for a club with room for 1,000. That’s one column each. A scan answers in 0.34 ms.", shots: [shot("lanit", "/work/lanit/film-door.webp")] },
];

export const more = [
  { slug: "most", line: "Site and tickets for a party series, with a 3D map", src: "/work/most/phone.webp", w: 390, h: 844 },
  { slug: "fresnel", line: "A Mac app in Rust that films live apps in 3D", src: "/work/fresnel/arch.webp", w: 1200, h: 1200 },
  { slug: "batty", line: "Music player with a DJ that runs on the phone", src: "/work/batty/now.webp", w: 600, h: 1304 },
  { slug: "rebost", line: "Spending that logs itself from Apple Pay", src: "/work/rebost/store-3.webp", w: 600, h: 1304 },
  { slug: "wealdmark", line: "A board game for friends who never share a free evening", src: "/work/wealdmark/screen-1.webp", w: 600, h: 1304 },
];

/** The voice agent has no screen to show, so its page shows a call. */
export const call: [who: "agent" | "resident", said: string, means: string][] = [
  ["agent", "Bon dia! Quin moble hem de recollir?", "Good morning! What are we picking up?"],
  ["resident", "Un sofà i un matalàs.", "A sofa and a mattress."],
  ["agent", "A quin carrer?", "Which street?"],
  ["resident", "Calle San Carlos, 12.", "The street’s name in Spanish"],
  ["agent", "Carrer de Sant Carles, 12. Dijous al matí hi ha lloc.", "It finds the street in Catalan, and a free slot on Thursday"],
];
