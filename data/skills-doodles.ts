export {
  SKILLS_SUBTITLES_EN,
  SKILLS_SUBTITLES_JP,
  CATEGORY_DOODLE_POOL,
  pickSessionCategoryDoodles,
} from "./skills-category-doodles";

export const SUBITEM_DOODLE_POOL: Record<string, string[]> = {
  "React / Next.js": [
    "i react faster than my state",
    "next joke is in the app router",
    "don't useEffect my feelings",
    "hydration? i drink coffee",
    "re-rendering my life choices",
  ],
  "Tailwind CSS": [
    "className longer than my bio",
    "living on the utility edge",
    "flex-ing in public",
    "grid luck reading my html",
    "i don't css myself stopping",
  ],
  "shadcn/ui & Radix": [
    "copy-paste is my cardio",
    "radical accessibility choices",
    "owning components, not drama",
    "built different, styled the same",
    "primitives & chill",
  ],
  "GSAP & Anime.js": [
    "easing into bad decisions",
    "tweening between naps",
    "power4.out of my comfort zone",
    "keyframing my sanity",
    "smooth operator, literally",
  ],
  "Framer Motion": [
    "springing into action",
    "no motion sickness guaranteed",
    "exit animations for my bugs",
    "layoutId crises",
    "moving pixels professionally",
  ],
  "Three.js & WebGL": [
    "that deer owes me rent",
    "living in a mesh",
    "losing sleep over normals",
    "my gpu just sighed",
    "throwing shade(rs)",
  ],
  "Pure CSS Animations": [
    "no js was harmed here",
    "cascading into chaos",
    "margin-ally funny",
    "z-index: 999999 confidence",
    "float left, drift right",
  ],
  Tauri: [
    "rusting up my desktop",
    "electron? never heard of her",
    "tiny app, big attitude",
    "weighs less than my todo list",
    "cargo-culting desktop apps",
  ],
  "Node.js & Express": [
    "callback to better days",
    "express delivery of 500s",
    "event loop of denial",
    "npm install patience",
    "single-threaded like my brain",
  ],
  tRPC: [
    "no rest for the typed",
    "schema-ing behind your back",
    "end-to-end trust issues",
    "types speak louder than docs",
    "goodbye, curl guessing",
  ],
  "Gin & Fiber (Go)": [
    "sipping gin at 3am",
    "high fiber backend diet",
    "if err != nil, cry()",
    "go fast, break nothing",
    "goroutine therapy",
  ],
  "Prisma & Drizzle ORM": [
    "a little drizzle won't hurt",
    "prisma-tic view of sql",
    "migrating my problems",
    "schema-tically speaking",
    "select * from sleep",
  ],
  "PostgreSQL & MySQL & SQL": [
    "no sequel to this joke",
    "i have commitment, i index",
    "drop table expectations",
    "having a join good time",
    "acid trips, database edition",
  ],
  "Redis & AWS ElastiCache": [
    "cache me outside",
    "ttl: shorter than my focus",
    "living in memory rent-free",
    "flushall my regrets",
    "in-memory, out of mind",
  ],
  "TypeScript / JavaScript": [
    "any? we don't talk about any",
    "undefined is not a personality",
    "strict mode, loose morals",
    "nan-sense since day one",
    "typing my way out of trouble",
  ],
  Go: [
    "go figure",
    "gopher it",
    "less is more, except err checks",
    "deferring my responsibilities",
    "panic? recover!",
  ],
  Rust: [
    "borrowed time, literally",
    "oxidizing my spare hours",
    "lifetime commitments scare me",
    "unsafe? i live dangerously",
    "compiler is my strictest boss",
  ],
  Python: [
    "no semicolons, just vibes",
    "indented to impress",
    "import antigravity",
    "hiss-torically reliable",
    "gil-ty as charged",
  ],
  "Docker & Docker Compose": [
    "whale, whale, whale",
    "contained enthusiasm",
    "shipping containers, not excuses",
    "compose yourself",
    "it worked on my image",
  ],
  "GitHub Actions, Vercel & Cloudflare": [
    "pushing my luck daily",
    "living on the edge (network)",
    "ci/cd: cry in, cry done",
    "green checks give serotonin",
    "dns is always the culprit",
  ],
  "Ubuntu, Arch, Omakub, Mint, Pop!_OS, Red Hat": [
    "distro-hoppin' is cardio",
    "btw i broke arch once",
    "sudo make me a sandwich",
    "fresh mint condition",
    "wearing too many red hats",
  ],
  "Playwright & Vitest": [
    "playwrighting tragedies",
    "all the web's a stage",
    "testing my patience too",
    "flaky tests, steady nerves",
    "expect(sleep).toBe(false)",
  ],
  "VS Code, Cursor, Antigravity & Neovim": [
    "still figuring out how to quit vim",
    "hjkl is my love language",
    "cursor-y glance at the diff",
    "zero gravity coding",
    "keybinds over kindness",
  ],
  "tmux, Fish, Zsh & Bash": [
    "something smells fishy (my shell)",
    "bash-ing my head gently",
    "pane-fully productive",
    "detached from reality",
    "ctrl+b, pray",
  ],
  "Notion & Obsidian": [
    "obsidian: rock-solid notes",
    "notion-ally organized",
    "graph view looks smarter than me",
    "hoarding markdown files",
    "second brain, first chaos",
  ],
  "Unity (C#), Godot & Unreal Engine": [
    "waiting for godot to compile",
    "unreal expectations",
    "unity in bug diversity",
    "c# because i couldn't c++",
    "ragdoll physics = peak art",
  ],
  "Blender, Voxl 3D & GLSL Shaders": [
    "blending in with the cubes",
    "baked more than a bakery",
    "throwing shade in glsl",
    "voxel-izing my reality",
    "deleting the default cube",
  ],
  "Ollama & LM Studio": [
    "no prob-llama",
    "llama-te night inference",
    "quantized my electric bill",
    "local space heater",
    "running out of vram politely",
  ],
  "Graphify (Knowledge & Vector Graph)": [
    "graphing my way out of grep",
    "dot-connecting professionally",
    "saving tokens like coupons",
    "ast-ronomically useful",
    "vector? i hardly know her",
  ],
  "Blacksmithing & Jewelry Faceting": [
    "forging ahead on youtube",
    "facet-nating hobby",
    "striking while the tab is hot",
    "carat-fully procrastinating",
    "anvil-ly awaiting a workshop",
  ],
  "3D Printing & Soldering": [
    "no stringing attached",
    "bed leveling builds character",
    "lead-ing a solder life",
    "layer by layer, barely",
    "melted pla perfume",
  ],
  "Japanese (日本語)": [
    "kanji believe i'm still trying",
    "kana do attitude",
    "domo arigato, google",
    "one stroke at a time",
    "subtitles still winning",
  ],
  English: [
    "spelling bee retired",
    "pun-ishment specialist",
    "fluent in sarcasm too",
    "grammar? barely know her",
    "oxford comma loyalist",
  ],
};

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function buildSessionDoodles(
  categories: { id: string; items: { name: string }[] }[],
): Record<string, { text: string; side: "left" | "right" }> {
  const result: Record<string, { text: string; side: "left" | "right" }> = {};
  for (const cat of categories) {
    const eligible = cat.items.filter(
      (item) => (SUBITEM_DOODLE_POOL[item.name]?.length ?? 0) > 0,
    );
    const shuffled = [...eligible].sort(() => Math.random() - 0.5).slice(0, 3);
    shuffled.forEach((item, idx) => {
      const pool = SUBITEM_DOODLE_POOL[item.name];
      result[`${cat.id}:${item.name}`] = {
        text: pickRandom(pool),
        side: idx % 2 === 0 ? "right" : "left",
      };
    });
  }
  return result;
}
