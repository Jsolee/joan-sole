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
  short?: string;
  kind: string;
  year: string;
  line: string;
  role: string;
  roleShort: string;
  stack: string[];
  status?: string;
  links: Link[];
  colors: { bg: string; fg: string };
  icon?: string;
  gallery: (Img | Film)[];
  film?: Film & { title: string };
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
    roleShort: "Team of two",
    stack: ["Next.js 16", "Prisma", "Supabase", "Remotion", "Gemini", "Expo"],
    status: "App Store and Google Play",
    links: [{ label: "traingenio.ai", href: "https://traingenio.ai" }, appStore("6838721449"), { label: "Google Play", href: "https://play.google.com/store/apps/details?id=ai.traingenio.app" }],
    colors: { bg: "#5DD62C", fg: "#091504" },
    icon: "/work/traingenio/icon.webp",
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
    roleShort: "Team product",
    stack: ["Next.js", "Prisma", "Gemini", "Kling", "Veo 3", "Stripe"],
    links: [{ label: "picgenio.ai", href: "https://picgenio.ai" }],
    colors: { bg: "#FF5636", fg: "#0E0E0E" },
    gallery: [
      img("/work/picgenio/original.webp", 1000, 1000, "The product photo a shop uploads"),
      img("/work/picgenio/editorial.webp", 1200, 1490, "An editorial shot made from it"),
      img("/work/picgenio/social.webp", 1000, 746, "A social post made from the same photo"),
    ],
    problem: "Shops need dozens of product images and videos for every launch, and a studio shoot for each one doesn’t scale.",
    did: "I built the video generator: a cascade of seven Kling models with Google Veo as the fallback, storyboards generated scene by scene in parallel and stitched in the browser, and generation that survives navigation and reloads. Also Campaigns v2, the design-system overhaul, onboarding and the partner landings.",
    result: "One product photo becomes editorial shots, lifestyle scenes and video. A failed generation now stops about 10 seconds sooner, and videos no longer vanish when their CDN links expire.",
  },
  {
    slug: "voice",
    name: "Council voice agent",
    short: "Voice agent",
    kind: "Phone agent at TheEtailers",
    year: "2026",
    line: "Residents of Santa Coloma de Gramenet call and book, change or cancel a bulky-waste pickup by voice, in Catalan or Spanish.",
    role: "Sole developer: the ElevenLabs agent and the broker to the council’s booking system.",
    roleShort: "Sole developer",
    stack: ["ElevenLabs", "Next.js", "7 webhooks", "Twilio", "Vercel KV"],
    status: "In testing",
    links: [],
    colors: { bg: "#1a1a1a", fg: "#f2f2f2" },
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
    role: "Co-founder. I run the nightlife side and wrote 358 of its 367 commits.",
    roleShort: "Co-founder",
    stack: ["Next.js 16", "Expo", "Supabase", "Redsys", "three.js"],
    status: "Live and on the App Store",
    links: [{ label: "bitllets.cat", href: "https://bitllets.cat" }, appStore("6831376037")],
    colors: { bg: "#a7ff9c", fg: "#000000" },
    icon: "/work/bitllets/icon.webp",
    gallery: [
      film("/work/bitllets/film-seats.mp4", "/work/bitllets/film-seats.webp", 360, 640, "Picking a seat in a 3D venue"),
      film("/work/bitllets/film-brand.mp4", "/work/bitllets/film-brand.webp", 360, 640, "Sales under the client’s own brand"),
      img("/work/bitllets/app-home.webp", 600, 1304, "The staff app: tonight’s sales"),
      img("/work/bitllets/app-door.webp", 600, 1304, "The staff app at the door"),
    ],
    store: { since: "Dec 2026", devices: "iPhone" },
    film: { ...film("/work/bitllets/film-seats.mp4", "/work/bitllets/film-seats.webp", 360, 640, "Picking a seat in 3D"), title: "Seats in 3D" },
    problem: "Clubs, venues and wineries sell through platforms that hold their money and put someone else’s brand on their tickets.",
    did: "A multi-client platform where every row belongs to an organisation. Each client is paid through their own Redsys terminal, sales embed on the client’s site under their own domain, a 3D preview shows the seat before you buy it, and a staff app on the App Store runs the door, with a demo club that deletes itself after 24 hours.",
    result: "In production since November 2026. 1,554 tests check that no role, table or function leaks across clients.",
  },
  {
    slug: "lanit",
    name: "La Nit",
    kind: "Club platform in Vilafranca del Penedès",
    year: "2026",
    line: "Online sales, promoters, guest lists and an offline door app for a 1,000-capacity club, replacing a commercial ticketing platform.",
    role: "Sole developer. Public site designed by Pol Alcoverro.",
    roleShort: "Sole developer",
    stack: ["Next.js 16", "Supabase", "Expo", "Redsys", "Wallet passes"],
    links: [{ label: "lanitvilafranca.cat", href: "https://lanitvilafranca.cat" }],
    colors: { bg: "#e50914", fg: "#ffffff" },
    gallery: [film("/work/lanit/film-door.mp4", "/work/lanit/film-door.webp", 360, 640, "Selling, paying and scanning at the door"), img("/work/lanit/pass.webp", 1125, 432, "The wallet pass")],
    film: { ...film("/work/lanit/film-door.mp4", "/work/lanit/film-door.webp", 360, 640, "The door app"), title: "The door app" },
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
    roleShort: "Developer",
    stack: ["Next.js 16", "MapLibre", "Redsys"],
    links: [{ label: "mostvilafranca.cat", href: "https://mostvilafranca.cat" }],
    colors: { bg: "#C12147", fg: "#ffffff" },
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
    roleShort: "Solo",
    stack: ["Swift", "SwiftUI", "Metal", "Stockfish 19", "Blender"],
    status: "On the App Store",
    links: [appStore("6829113197"), { label: "Source on GitHub", href: "https://github.com/Jsolee/chess-puzzle-app" }],
    colors: { bg: "#0c0b16", fg: "#cdb9ff" },
    icon: "/work/scachs/icon.webp",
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
    roleShort: "With Pol Alcoverro",
    stack: ["Swift 6", "SwiftUI", "SwiftData", "Foundation Models"],
    status: "On the App Store",
    links: [appStore("6835457738")],
    colors: { bg: "#B5F23D", fg: "#1F1A33" },
    icon: "/work/batty/icon.webp",
    gallery: [film("/work/batty/film.mp4", "/work/batty/film.webp", 360, 780, "Every song paints the screen"), img("/work/batty/now.webp", 600, 1304, "Now playing"), img("/work/batty/dj.webp", 600, 1304, "Batty DJ")],
    store: { since: "Nov 2026", devices: "iPhone, iPad and Mac" },
    film: { ...film("/work/batty/film.mp4", "/work/batty/film.webp", 360, 780, "Every song paints the screen"), title: "Every song paints the screen" },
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
    roleShort: "With Pol Alcoverro",
    stack: ["Swift 6", "SwiftUI", "SwiftData", "App Intents", "Foundation Models"],
    status: "On the App Store",
    links: [appStore("6827483189")],
    colors: { bg: "#243c54", fg: "#ecc96f" },
    icon: "/work/rebost/icon.webp",
    gallery: [img("/work/rebost/store-1.webp", 600, 1304, "Two taps, logged"), img("/work/rebost/store-2.webp", 600, 1304, "Apple Pay logs itself"), img("/work/rebost/store-3.webp", 600, 1304, "Your month, in one wave"), img("/work/rebost/store-4.webp", 600, 1304, "Your data stays on your iPhone")],
    store: { since: "Dec 2026", devices: "iPhone" },
    problem: "In Spain, Apple doesn’t let other apps read Wallet payments, and every bank only shows its own accounts.",
    did: "A native app that gathers every source in one list. A Shortcuts automation hands each Apple Pay payment to the app with the shop and the category, a double tap on the back of the iPhone logs cash or Bizum in seconds, recurring charges log themselves and bank statements import without duplicates. Apple Intelligence sorts what’s left, on the device.",
    result: "On the App Store since December 2026, in Catalan, Spanish and English. No accounts and no servers, 262 tests, and 15 decisions on record.",
  },
  {
    slug: "fresnel",
    name: "Fresnel",
    kind: "Mac app for product films",
    year: "2026",
    line: "3D device mockups and product films of live apps, lit like product photography and directed from a chat.",
    role: "Solo.",
    roleShort: "Solo",
    stack: ["Rust", "wgpu", "MCP"],
    links: [{ label: "Fresnel site", href: "https://fresnel.jsolee.workers.dev" }],
    colors: { bg: "#17140f", fg: "#e3b47a" },
    gallery: [film("/work/fresnel/film.mp4", "/work/fresnel/film.webp", 360, 640, "A Fresnel product film"), img("/work/fresnel/arch.webp", 1200, 1200, "A Fresnel set"), img("/work/fresnel/cyc.webp", 1200, 1200, "Another Fresnel set")],
    film: { ...film("/work/fresnel/film.mp4", "/work/fresnel/film.webp", 360, 640, "A product film made with Fresnel"), title: "Product films" },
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
    roleShort: "Sole developer",
    stack: ["Next.js 16", "Supabase", "Postgres RLS", "Stripe", "next-intl"],
    links: [{ label: "qusap.com", href: "https://qusap.com" }],
    colors: { bg: "#2f9e62", fg: "#04170c" },
    gallery: [
      img("/work/qusap/demo.webp", 1440, 900, "The same question, never repeated: every attempt draws new values"),
      img("/work/qusap/tools.webp", 1440, 900, "A real class, minute by minute: what the student sees and what the teacher sees"),
      film("/work/qusap/film.mp4", "/work/qusap/film.webp", 360, 640, "Every student, different numbers"),
      img("/work/qusap/course.webp", 1440, 900, "How a course is organised"),
      img("/work/qusap/phone.webp", 390, 844, "QusAP on a phone"),
      img("/work/qusap/brot.webp", 600, 600, "Brot, the QusAP mascot"),
    ],
    film: { ...film("/work/qusap/film.mp4", "/work/qusap/film.webp", 360, 640, "Every student gets different numbers, and copying stops working"), title: "Different numbers for everyone" },
    problem: "A UPC school graded its exercises with a legacy Access system.",
    did: "Courses, live classes with instant grading, parametrised questions that give each student their own values, Stripe billing and three languages. Row-level security on all 35 tables, the grading engine runs inside Postgres, and the teacher’s live console is pushed by the database. 472 commits since July, with 54 SQL smoke tests and the client’s grading spec checked case by case.",
    result: "132 students use it every week. A live class froze at 282 requests a second; one query per heartbeat fixed it, and an 80-student simulation ran with 0 errors on 4% of one core. The course page went from 3.5 MB to 0.41 MB.",
  },
];

export const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p])) as Record<string, Project>;

export const disciplines = [
  { title: "Tickets and doors", body: "Sales, promoter links, guest lists and a door app that keeps scanning with no signal.", tools: "Redsys, Wallet passes, signed QR codes, Expo", seen: "bitllets.cat, La Nit, MOST", media: img("/work/lanit/crowd.webp", 1400, 2100, "A packed night at La Nit") },
  { title: "Mobile", body: "SwiftUI and Expo, from a chess app with its engine on board to a finance app that logs Apple Pay on its own.", tools: "Swift, SwiftUI, Metal, Expo", seen: "Scachs, Batty, Rebost", media: img("/work/scachs/store-2.webp", 600, 1304, "Scachs: challenge the guardians") },
  { title: "AI products", body: "Image, video and voice pipelines, with a fallback for when a model fails.", tools: "Gemini, Veo, Kling, ElevenLabs, Ollama", seen: "Traingenio, Picgenio, the voice agent", media: img("/work/picgenio/editorial.webp", 1200, 1490, "An editorial shot Picgenio made from one product photo") },
  { title: "Interface and motion", body: "Design systems, type and motion. WebGL only when a page needs it.", tools: "React, Next.js, GSAP, three.js, Remotion", seen: "Fresnel, Batty, this site", media: film("/work/batty/film.mp4", "/work/batty/film.webp", 360, 780, "Every song paints the screen") },
  { title: "Backend and data", body: "Postgres first: row-level security, logic in SQL, migrations that ship before the code.", tools: "Node, Postgres, Supabase, Prisma, Stripe", seen: "QusAP, bitllets.cat, La Nit", media: img("/phone/screens/bitllets-1.webp", 640, 1391, "bitllets.cat: a night’s entries and sales, live") },
];

// How I work: the life of one change, with the real artifact at each step.
export const change = [
  {
    step: "Decide",
    title: "Write the decision down first",
    body: "Before the code, a short record: the problem, the options I turned down and why. The next project reads it before it starts.",
    artifact: { kind: "adr" as const, lines: ["045 · La Nit", "The QR secret never leaves the database", "Rejected: the secret on the door phone. A lost phone could forge tickets.", "Rejected: a server env var. Every scan would have to leave the database.", "Chosen: HMAC checked inside Postgres, key in Vault, rotation by key id."] },
    proof: "170 decisions on record",
  },
  {
    step: "Branch",
    title: "One branch per change",
    body: "A branch named after the change, small commits written as Conventional Commits that say why, not only what.",
    artifact: { kind: "code" as const, lines: ["$ git switch -c feat/promoter-one-night", "feat(promoters): a promoter can be brought in for one night only", "fix(stats): v_customer_stats runs as whoever asks"] },
    proof: "98% of 403 commits",
  },
  {
    step: "Test",
    title: "Test it against a real database",
    body: "Every role gets a test, the obvious ones too. One caught a permission check that never raised for anyone who wasn’t a promoter.",
    artifact: { kind: "diff" as const, lines: ["- if not (promoter_id = fn_current_promoter_id()) then", "+ if not coalesce(promoter_id = fn_current_promoter_id(), false) then", "    raise exception 'not allowed';"] },
    proof: "1,554 tests on bitllets.cat",
  },
  {
    step: "Review",
    title: "Review like I’ll maintain it",
    body: "Nothing lands without a pull request and green CI. On Talaia, a team of six, I set up the repo and CI, ran the first sprint as Scrum master and reviewed 48 pull requests.",
    artifact: { kind: "review" as const, lines: ["#57 GET /recomanacions", "A slot after midnight lands on the wrong night.", "Changes requested", "#66 Visibility index: clamp every factor to [0, 1]", "Approved"] },
    proof: "48 reviews, 40 of mine merged",
  },
  {
    step: "Ship",
    title: "Ship in steps",
    body: "Migrations go out before the code that needs them, and changes move through environments before they reach users.",
    artifact: { kind: "envs" as const, lines: ["snapshot", "stable", "prod"] },
    proof: "3 environments on Talaia",
  },
  {
    step: "Learn",
    title: "Measure, fix, write it up",
    body: "When something breaks, I measure before I guess, then write the incident up with its root cause so nobody falls in twice.",
    artifact: { kind: "incident" as const, lines: ["Live class froze", "Blamed: the database (0.7 ms per query)", "Found: a polling loop at 282 req/s", "Fix: one query per heartbeat", "80 students, 0 errors, 4% of a core"] },
    proof: "22 incidents, 222 traps written down",
  },
];

export const team = [
  { title: "In a team of six", body: "Talaia, a university project: repo, CI and design system, Scrum master for the first sprint, 48 reviews." },
  { title: "In a pair", body: "bitllets.cat and Batty with Pol Alcoverro, on a Gitflow enforced by git hooks, branch protection and CI." },
  { title: "With AI, on a leash", body: "I build with Claude Code. It reads the knowledge base before touching code, hooks stop it from skipping the process, and jsolee-kit sets the bar for every interface." },
];

export const experience = [
  { years: "2026 – now", org: "TheEtailers", role: "Fullstack developer, AI products", note: "Joined as an intern in March, permanent since September." },
  { years: "2026 – now", org: "bitllets.cat", role: "Co-founder", note: "Ticketing and door control for nightlife and wine tourism." },
  { years: "2025 – 2026", org: "Bjarke Ingels Group", role: "IT intern", note: "Azure, Entra ID and Intune for an international architecture firm." },
  { years: "2024", org: "Ollé Amortidors", role: "Programmer and data analyst", note: "C++ and VBA tools for production planning." },
  { years: "2021 – now", org: "FIB · UPC", role: "B.Sc. Computer Engineering", note: "Universitat Politècnica de Catalunya, in progress." },
];

// jsolee-kit: method and figures from its README, 23 December 2026.
export const kit = {
  repo: "https://github.com/Jsolee/jsolee-kit",
  install: "npx skills add Jsolee/jsolee-kit --skill jsolee-kit -g -a claude-code",
  body: "Ask an AI for a website and you get the page everyone else got. jsolee-kit is how I get out of it: the skill I load in Claude Code for every interface. It throws away the first idea, bans today’s default look and checks each page before it ships. This one went through it too.",
  examples: [
    { name: "Pliego", kind: "Invoicing for freelancers", moment: "Eighteen invoices stack up through the quarter while the VAT return fills itself.", type: "Ibarra Real Nova, cut for a 1780 Quixote", film: film("/work/kit/pliego.mp4", "/work/kit/pliego.webp", 1088, 680, "Pliego: invoices stack up through October, November and December until the quarter is done") },
    { name: "Bodega Llum", kind: "A natural wine bar", moment: "The glass takes the colour of each of the twelve wines as you scroll the list.", type: "Commissioner, with Llum at weight 240", film: film("/work/kit/bodega-llum.mp4", "/work/kit/bodega-llum.webp", 1088, 680, "Bodega Llum: the glass changes colour with each wine on the list") },
    { name: "Fibra Gràcia", kind: "A neighbourhood fibre co-op", moment: "A line of light runs down each connected street, then the count rises to 2,140 homes.", type: "Archivo at its narrowest and heaviest", film: film("/work/kit/fibra-gracia.mp4", "/work/kit/fibra-gracia.webp", 1088, 680, "Fibra Gràcia: lines of light run down the streets of Gràcia") },
    { name: "Forn Mirall", kind: "A bakery’s identity", moment: "Two cuts draw into the mark, and the mark lands on the real awning.", type: "Trochut, a revival of 1940s Barcelona printers’ type", film: film("/work/kit/forn-mirall.mp4", "/work/kit/forn-mirall.webp", 1088, 680, "Forn Mirall: the mark on the awning, then the two cuts drawing into it") },
    { name: "Clínica Dental Mar", kind: "A dental front desk", moment: "Send Marc in: his name travels to chair 2 and his block slides into the day.", type: "Atkinson Hyperlegible Next, tabular figures", film: film("/work/kit/clinica-mar.mp4", "/work/kit/clinica-mar.webp", 1088, 680, "Clínica Dental Mar: Marc goes from the waiting room into chair 2") },
  ],
  steps: [
    { title: "Decide", body: "One picture from the subject’s own world, the material to make it with, one colour and one typeface. Before any code." },
    { title: "Build it rich", body: "The main picture first, judged alone at full size. Then the page around it, in the same language." },
    { title: "Look and fix, twice", body: "Every screen, desktop and phone. Name the three weakest things as an art director would, fix them, look again." },
  ],
  figures: [
    { figure: "59", label: "skills it points to" },
    { figure: "69", label: "reference sites, by section" },
    { figure: "MIT", label: "open source, yours to fork" },
  ],
};
