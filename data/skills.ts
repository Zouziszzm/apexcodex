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
    id: "frontend",
    title: "Frontend, UI & Motion",
    titleJp: "フロントエンド・UI・モーション",
    items: [
      { name: "React / Next.js", level: "Primary", levelJp: "メイン" },
      { name: "Tailwind CSS", level: "Primary", levelJp: "メイン" },
      { name: "shadcn/ui & Radix", level: "Primary", levelJp: "メイン" },
      { name: "Ant Design & Chakra UI", level: "Intermediate", levelJp: "中級" },
      { name: "Framer Motion", level: "Intermediate", levelJp: "中級" },
      { name: "GSAP & Anime.js", level: "Primary", levelJp: "メイン" },
      { name: "Pure CSS Animations", level: "Primary", levelJp: "メイン" },
      { name: "Three.js & WebGL", level: "Intermediate", levelJp: "中級" },
      { name: "Redux & TanStack Query", level: "Intermediate", levelJp: "中級" },
      { name: "React Native", level: "Beginner", levelJp: "初級" },
      { name: "Tauri", level: "Learning", levelJp: "学習中" },
    ],
  },
  {
    id: "backend",
    title: "Backend, APIs & Auth",
    titleJp: "バックエンド・API・認証",
    items: [
      { name: "Node.js & Express", level: "Primary", levelJp: "メイン" },
      { name: "tRPC", level: "Primary", levelJp: "メイン" },
      { name: "Gin & Fiber (Go)", level: "Primary", levelJp: "メイン" },
      { name: "FastAPI & Flask (Python)", level: "Intermediate", levelJp: "中級" },
      { name: "Prisma & Drizzle ORM", level: "Primary", levelJp: "メイン" },
      { name: "NextAuth & Clerk & JWT", level: "Intermediate", levelJp: "中級" },
      { name: "WebSockets", level: "Intermediate", levelJp: "中級" },
      { name: "Stripe & Razorpay", level: "Intermediate", levelJp: "中級" },
    ],
  },
  {
    id: "databases",
    title: "Databases & Caching",
    titleJp: "データベース・キャッシュ",
    items: [
      { name: "PostgreSQL & MySQL & SQL", level: "Primary", levelJp: "メイン" },
      { name: "NeonDB & Supabase", level: "Intermediate", levelJp: "中級" },
      { name: "SQLite & MongoDB & Firebase", level: "Intermediate", levelJp: "中級" },
      { name: "Redis & AWS ElastiCache", level: "Primary", levelJp: "メイン" },
    ],
  },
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
    id: "devops",
    title: "Cloud, DevOps & Linux",
    titleJp: "クラウド・DevOps・Linux",
    items: [
      { name: "AWS & Microsoft Azure", level: "Intermediate", levelJp: "中級" },
      { name: "Docker & Docker Compose", level: "Primary", levelJp: "メイン" },
      { name: "Nginx & SSH", level: "Intermediate", levelJp: "中級" },
      { name: "GitHub Actions, Vercel & Cloudflare", level: "Primary", levelJp: "メイン" },
      { name: "Tailscale & WireGuard", level: "Intermediate", levelJp: "中級" },
      { name: "TrueNAS", level: "Intermediate", levelJp: "中級" },
      { name: "Ubuntu, Arch, Omakub, Mint, Pop!_OS, Red Hat", level: "Primary", levelJp: "メイン" },
    ],
  },
  {
    id: "tooling",
    title: "Testing & Delivery Tools",
    titleJp: "テスト・デリバリーツール",
    items: [
      { name: "Playwright & Vitest", level: "Primary", levelJp: "メイン" },
      { name: "pnpm, Bun, Deno & Turborepo", level: "Primary", levelJp: "メイン" },
      { name: "VS Code, Cursor, Antigravity & Neovim", level: "Primary", levelJp: "メイン" },
      { name: "tmux, Fish, Zsh & Bash", level: "Primary", levelJp: "メイン" },
      { name: "Figma, Postman & Insomnia", level: "Intermediate", levelJp: "中級" },
      { name: "Notion & Obsidian", level: "Primary", levelJp: "メイン" },
    ],
  },
  {
    id: "gamedev-ai",
    title: "Game Dev, 3D & Local AI",
    titleJp: "ゲーム開発・3D・ローカルAI",
    items: [
      { name: "Unity (C#), Godot & Unreal Engine", level: "Intermediate", levelJp: "中級" },
      { name: "Blender, Voxl 3D & GLSL Shaders", level: "Intermediate", levelJp: "中級" },
      { name: "Ollama & LM Studio", level: "Intermediate", levelJp: "中級" },
      { name: "Quantized Models (Kimi K2)", level: "Intermediate", levelJp: "中級" },
      { name: "Graphify (Knowledge & Vector Graph)", level: "Primary", levelJp: "メイン" },
    ],
  },
  {
    id: "tinkering",
    title: "Side Quests & Off-Clock Tinkering",
    titleJp: "サイドクエスト・趣味",
    items: [
      { name: "3D Printing & Soldering", level: "Beginner", levelJp: "初級" },
      { name: "OS Swapping & Hardware Troubleshooting", level: "Primary", levelJp: "メイン" },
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
      { name: "Workstation: Ryzen 9700X3D, RX 7600 XT 16GB, 48GB RAM" },
      { name: "NAS: AMD Bulldozer, 12GB DDR4, 1TB TrueNAS" },
      { name: "MSI 27\" 1440p 180Hz, Keychron V2 (65%), DeathAdder V2" },
      { name: "Samsung Galaxy Tab S9 FE (S Pen)" },
    ],
  },
];
