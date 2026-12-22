export interface SkillItem {
  name: string;
  level?: string;
  levelJp?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  titleJp: string;
  items: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    titleJp: "プログラミング言語",
    items: [
      { name: "TypeScript / JavaScript", level: "Primary", levelJp: "メイン" },
      { name: "Go", level: "Primary", levelJp: "メイン" },
      { name: "HTML / CSS", level: "Primary", levelJp: "メイン" },
      { name: "Python", level: "Intermediate", levelJp: "中級" },
      { name: "Java", level: "Low-Intermediate", levelJp: "初中級" },
      { name: "Rust", level: "Learning", levelJp: "学習中" },
      { name: "Swift (iOS)", level: "Beginner", levelJp: "初級" },
      { name: "Dart (Flutter)", level: "Beginner", levelJp: "初級" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend, UI & Motion",
    titleJp: "フロントエンド・UI・モーション",
    items: [
      { name: "React / Next.js" },
      { name: "Tailwind CSS" },
      { name: "shadcn/ui & Radix" },
      { name: "Ant Design & Chakra UI" },
      { name: "Framer Motion" },
      { name: "GSAP & Anime.js" },
      { name: "Pure CSS Animations" },
      { name: "Three.js & WebGL" },
      { name: "Redux & TanStack Query" },
      { name: "React Native" },
      { name: "Tauri", level: "Learning", levelJp: "学習中" },
    ],
  },
  {
    id: "backend",
    title: "Backend, APIs & Auth",
    titleJp: "バックエンド・API・認証",
    items: [
      { name: "Node.js & Express" },
      { name: "tRPC" },
      { name: "Gin & Fiber (Go)" },
      { name: "FastAPI & Flask (Python)" },
      { name: "Prisma & Drizzle ORM" },
      { name: "NextAuth & Clerk & JWT" },
      { name: "WebSockets" },
      { name: "Stripe & Razorpay" },
    ],
  },
  {
    id: "databases",
    title: "Databases & Caching",
    titleJp: "データベース・キャッシュ",
    items: [
      { name: "PostgreSQL & MySQL & SQL" },
      { name: "NeonDB & Supabase" },
      { name: "SQLite & MongoDB & Firebase" },
      { name: "Redis & AWS ElastiCache" },
    ],
  },
  {
    id: "devops",
    title: "Cloud, DevOps & Linux",
    titleJp: "クラウド・DevOps・Linux",
    items: [
      { name: "AWS & Microsoft Azure" },
      { name: "Docker & Docker Compose" },
      { name: "Nginx & SSH" },
      { name: "GitHub Actions, Vercel & Cloudflare" },
      { name: "Tailscale & WireGuard" },
      { name: "TrueNAS" },
      { name: "Ubuntu, Arch, Omakub, Mint, Pop!_OS, Red Hat" },
    ],
  },
  {
    id: "tooling",
    title: "Testing & Daily Tooling",
    titleJp: "テスト・開発ツール",
    items: [
      { name: "Playwright & Vitest" },
      { name: "pnpm, Bun, Deno & Turborepo" },
      { name: "VS Code, Cursor, Antigravity & Neovim" },
      { name: "tmux, Fish, Zsh & Bash" },
      { name: "Figma, Postman & Insomnia" },
      { name: "Notion & Obsidian" },
    ],
  },
  {
    id: "gamedev-ai",
    title: "Game Dev, 3D & Local AI",
    titleJp: "ゲーム開発・3D・ローカルAI",
    items: [
      { name: "Unity (C#), Godot & Unreal Engine" },
      { name: "Blender, Voxl 3D & GLSL Shaders" },
      { name: "Ollama & LM Studio" },
      { name: "Quantized Models (Kimi K2)" },
      { name: "Graphify (Knowledge & Vector Graph)" },
    ],
  },
  {
    id: "tinkering",
    title: "Side Quests & Off-Clock Tinkering",
    titleJp: "サイドクエスト・趣味",
    items: [
      { name: "3D Printing & Soldering" },
      { name: "OS Swapping & Hardware Troubleshooting" },
      { name: "Blacksmithing & Jewelry Faceting", level: "Enthusiast", levelJp: "興味・視聴" },
    ],
  },
  {
    id: "spoken",
    title: "Spoken Languages",
    titleJp: "言語",
    items: [
      { name: "English", level: "Native / Fluent", levelJp: "ネイティブ・流暢" },
      { name: "Hindi & Urdu", level: "Fluent", levelJp: "流暢" },
      { name: "Marathi, Kannada & Konkani", level: "Conversational / Basics", levelJp: "日常会話・基礎" },
      { name: "Japanese (日本語)", level: "Elementary (Learning)", levelJp: "初級（学習中）" },
    ],
  },
  {
    id: "hardware",
    title: "Hardware & Homelab",
    titleJp: "ハードウェア・ホームラボ",
    items: [
      { name: "MacBook Pro M5 Pro (24GB RAM, 1TB)" },
      { name: "PC: Ryzen 9700X3D, RX 7600 XT 16GB, 48GB RAM" },
      { name: "NAS: AMD Bulldozer, 12GB DDR4, 1TB TrueNAS" },
      { name: "MSI 27\" 1440p 180Hz, Keychron V2 (65%), DeathAdder V2" },
      { name: "Samsung Galaxy Tab S9 FE (S Pen)" },
    ],
  },
];
