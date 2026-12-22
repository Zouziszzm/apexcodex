export const SKILLS_SUBTITLES_EN = [
  "An ADHD-powered tech junkie's inventory: organized just enough to not sink the ship.",
  "47 tabs open, 3 machines running, and somehow it all ships.",
  "Half careful engineering, half controlled curiosity.",
  "A graveyard of side quests, a playground of things that actually shipped.",
  "Built on caffeine, dotfiles, and one too many late-night refactors.",
  "Curated chaos from someone who definitely tried switching distros twice this year.",
  "Tools collected across web, mobile, terminals, and one humming TrueNAS box.",
  "If it compiles, runs locally, and feels smooth at 60fps — it's probably here.",
  "An honest snapshot of what I reach for before reaching for the docs.",
  "Part toolbox, part rabbit-hole archive, always a work in progress.",
];

export const SKILLS_SUBTITLES_JP = [
  "ADHD気質のテック好きによる技術インベントリ：船が沈まない程度には整理済み。",
  "47個のタブと3台のマシンを走らせつつ、なぜかちゃんと出荷する。",
  "半分は堅実なエンジニアリング、半分は抑えきれない好奇心。",
  "サイドクエストの墓場であり、実際に動くプロダクトの遊び場。",
  "カフェインとdotfiles、そして深夜のリファクタリングで出来ている。",
  "今年もきっとディストロを乗り換えたくなる人の、整理されたカオス。",
  "Web・モバイル・ターミナル・自宅NASにまたがる愛用の道具たち。",
  "コンパイルが通り、ローカルで動き、60fpsで滑らかなら大体ここにある。",
  "ドキュメントを開く前に自然と手が伸びる技術スタックの記録。",
  "道具箱であり、沼のアーカイブであり、常にアップデート中。",
];

export const CATEGORY_DOODLE_POOL: Record<
  string,
  { side: "left" | "right"; en: string[]; jp: string[] }
> = {
  frontend: {
    side: "right",
    en: [
      "where pixels get obsessive",
      "60fps or it doesn't ship",
      "div soup, artisanally plated",
      "hover states are my cardio",
      "center it properly first",
    ],
    jp: [
      "ピクセルへのこだわり",
      "60fpsじゃないと出さない",
      "丁寧に盛り付けたdivたち",
      "ホバー演出が生きがい",
      "まずは中央揃えから",
    ],
  },
  backend: {
    side: "left",
    en: [
      "where the real bugs hide",
      "200 ok, deep breath",
      "apis that don't ghost you",
      "middleware all the way down",
      "no sleep till webhook",
    ],
    jp: [
      "本当のバグが潜む場所",
      "200 OK でひと安心",
      "裏切らないAPI設計",
      "ミドルウェアだらけ",
      "Webhook待ちの夜",
    ],
  },
  databases: {
    side: "right",
    en: [
      "drop table? never again",
      "indexes save friendships",
      "sql spoken fluently here",
      "cache first, ask later",
      "backups before bravery",
    ],
    jp: [
      "DROP TABLE は二度とやらない",
      "インデックスは命綱",
      "SQLで会話する場所",
      "まずキャッシュ、話は後",
      "勇気よりバックアップ",
    ],
  },
  languages: {
    side: "left",
    en: [
      "semicolons optional, vibes not",
      "picking fights with compilers",
      "typed for my future self",
      "syntax hops happen",
      "fluent in stack traces",
    ],
    jp: [
      "セミコロンよりバイブス",
      "コンパイラと毎晩格闘",
      "未来の自分のための型",
      "言語のつまみ食い癖",
      "スタックトレースは母国語",
    ],
  },
  devops: {
    side: "right",
    en: [
      "ssh into the void",
      "it works in the container",
      "yaml indentation trauma",
      "uptime is a lifestyle",
      "dns strikes again",
    ],
    jp: [
      "SSHで闇へ潜る",
      "コンテナの中なら動く",
      "YAMLのインデント恐怖症",
      "稼働率は生き様",
      "犯人はだいたいDNS",
    ],
  },
  tooling: {
    side: "left",
    en: [
      "dotfiles are never finished",
      "keyboard over trackpad",
      "my terminal has lore",
      "testing saves weekends",
      "shortcuts save centuries",
    ],
    jp: [
      "dotfilesは永遠に未完成",
      "トラックパッドよりキーボード",
      "ターミナルにも歴史あり",
      "テストは週末を救う",
      "ショートカットこそ正義",
    ],
  },
  "gamedev-ai": {
    side: "left",
    en: [
      "where it all started",
      "from sprites to shaders",
      "before ai wrote boilerplate",
      "physics bugs were features",
      "still a gamedev at heart",
    ],
    jp: [
      "すべての始まり",
      "スプライトからシェーダーへ",
      "AI以前からの原点",
      "物理バグも味のうち",
      "心は今もゲーム開発者",
    ],
  },
  tinkering: {
    side: "right",
    en: [
      "off the clock, still curious",
      "youtube rabbit holes live here",
      "mildly dangerous hobbies",
      "makerspace daydreams",
      "zero jira tickets required",
    ],
    jp: [
      "業務外でも好奇心全開",
      "YouTubeの沼はここ",
      "ちょっと危険な趣味たち",
      "ものづくりへの憧れ",
      "Jiraチケット不要の時間",
    ],
  },
  spoken: {
    side: "left",
    en: [
      "no compiler for grammar",
      "thinking in multiple accents",
      "lost in translation, happily",
      "ordering food in 5+ tongues",
      "subtitles off soon",
    ],
    jp: [
      "文法にコンパイラはない",
      "多言語で考える頭の中",
      "翻訳の迷子も楽しむ",
      "注文くらいならお任せ",
      "字幕なしまであと少し",
    ],
  },
  hardware: {
    side: "right",
    en: [
      "click the machines",
      "silently running 24/7",
      "cable management? maybe",
      "mac for ship, pc for heat",
      "tap for a tiny surprise",
    ],
    jp: [
      "マシンをクリック",
      "静かに24時間稼働中",
      "配線整理？そのうち",
      "Macで開発、PCで熱処理",
      "クリックで小さな仕掛け",
    ],
  },
};

export function pickSessionCategoryDoodles(): Record<string, number> {
  const keys = Object.keys(CATEGORY_DOODLE_POOL);
  const chosen = [...keys].sort(() => Math.random() - 0.5).slice(0, 3);
  return Object.fromEntries(
    chosen.map((k) => [
      k,
      Math.floor(Math.random() * CATEGORY_DOODLE_POOL[k].en.length),
    ]),
  );
}
