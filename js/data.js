/* ============================================================
   UPGRADE-WEBSITE, data.js
   All site content in one place (same facts as the original site,
   re-presented professionally).
   ============================================================ */

/* ---------- Profile ---------- */
const PROFILE = {
  name: "Siva Balaa",
  nickname: "SharMi-Dev",
  firstName: "Siva",
  roles: ["Game Developer", "Application Developer", "Online Educator", "SharMi Inc Games Founder & CEO"],
  pitch: "I build games, applications and software with clean architecture, and I teach others to do the same. From Unity game systems to React/Electron desktop apps and AI-driven workflows, I design the logic first, then ship it fast.",
  photo: "./assets/Profile.png",
  resume: "./SivaResumeNew.pdf",
  location: "Tamil Nadu, Chennai · Bengaluru - Yemalur · Remote",
  education: "BCA, Bachelor of Computer Applications"
};

/* ---------- Socials & Contact ---------- */
const SOCIALS = [
  { label: "LinkedIn", url: "https://www.linkedin.com/in/siva-balaa-a770b020b", icon: "in" },
  { label: "GitHub", url: "https://github.com/shiva30122", icon: "gh" },
  { label: "WhatsApp", url: "https://wa.me/919444546017", icon: "wa" },
  { label: "Instagram", url: "https://www.instagram.com/shar_m_i", icon: "ig" },
  { label: "YouTube", url: "https://www.youtube.com/@SharMi_Plays_X_Dev", icon: "yt" }
];

const CONTACTS = [
  { label: "Email", value: "sivabalaa8@gmail.com", href: "mailto:sivabalaa8@gmail.com", icon: "✉️", note: "Great for detailed messages" },
  { label: "Phone", value: "+91 80155 23335", href: "tel:+918015523335", icon: "📞", note: "May miss regular calls due to network connectivity, WhatsApp is faster" },
  { label: "WhatsApp", value: "+91 94445 46017", href: "https://wa.me/919444546017", icon: "💬", preferred: true, note: "Message or call, preferred for fast replies" },
  { label: "Location", value: "Tamil Nadu, Chennai · Bengaluru - Yemalur · Remote", lines: ["Tamil Nadu, Chennai", "Bengaluru - Yemalur", "& Remote"], href: null, icon: "📍", note: "Family in Bengaluru as well, so I can work there too" }
];

/* ---------- Live experience counters ----------
   Same start dates as the original site. */
const COUNTERS = [
  { id: "counter-game-dev", label: "Hands-on Game Development (started as a college student)", start: new Date(2022, 0, 1) },
  { id: "counter-pro-exp", label: "Professional Game Development Experience", start: new Date(2024, 8, 1) }
];

/* ---------- Experience timeline ---------- */
const EXPERIENCE = [
  {
    id: "cdc",
    role: "Senior Game Developer",
    company: "CDC IT SOLUTIONS PVT LTD",
    companyMeta: "ONSITE, CHENNAI, INDIA",
    dates: "SEP 2026 - PRESENT",
    noticeStart: new Date(2026, 11, 8),
    noticeDays: 30,
    logo: "./assets/Images/cdc-logo.png",
    companyUrl: "https://www.linkedin.com/company/cendecen-tech",
    badgeClass: "green",
    ongoing: true,
    bullets: [
      "Built the story-based mobile game Junior Agent Family Mission toward Google Play public release, owning gameplay programming, mini-game integration and editor tooling.",
      "Developed reusable Unity Editor plugins: a configurable UI animation system with no external code dependency, image-compression quality/size preview, an AI-frame 2D animation alignment tool, and a scene manager with search, favourites and auto-load.",
      "Built the StoryTool inspector workflow with public variables and node-based linear story progression, tuning and test passes before designer handover.",
      "Integrated two independently developed mini-games into the main game: scene load/unload, automatic start, shared win/lose flow, exit and home navigation, plus coin-retry and rewarded-ad retry with central economy validation.",
      "Implemented IAP coin-shop integration and the purchase flow inside the central economy manager, covering retry costs, coin validation and rewarded-ad fallback.",
      "Managed Unity scene loading and scene freezing across multiple scenes, and applied scene optimization techniques to keep the mobile build performant.",
      "Owned end-to-end technical decisions from first implementation to final integration, working directly from the designer's GDD with the designer alone and no additional direction.",
      "Distributed tasks and integration planning across two mini-game developers and testing teammates through a 48-hour deadline, client change cycles and designer handovers.",
      "<strong>First onsite experience of my career:</strong> worked in person with the Chennai team and colleagues, after remote-only collaborations."
    ],
    achievements: [
      "All mini-games integrated successfully with the full gameplay flow verified end to end.",
      "First contributed title approaching a Google Play Store public release, roughly 90% complete.",
      "Custom tooling built once and reused across projects instead of rebuilt per project, an approach introduced by CODE_V."
    ],
    tags: ["Unity", "C#", "Editor Plugins", "StoryTool", "Mini-Game Integration", "Rewarded Ads", "IAP Coin Shop", "Scene Management", "Scene Optimization", "Mobile Optimization", "Unity Shaders", "Team Coordination"],
    setup: null,
    docs: [],
    links: [
      { label: "Project Preview", url: "https://www.linkedin.com/posts/siva-balaa-a770b020b_unity-gamedevelopment-unitydeveloper-activity-7535461928844902400-Rt6D", type: "link" }
    ]
  },
  {
    id: "revival",
    role: "Online Programming & Game Development Instructor",
    company: "Revival Mastery",
    companyMeta: "REMOTE - INDIA",
    dates: "JULY 2026 - PRESENT",
    logo: "./assets/Images/revival-mastery-logo.png",
    companyUrl: null,
    badgeClass: "green",
    ongoing: true,
    bullets: [
      "Teach programming and game development concepts through structured online coaching, adapting lessons to each student's skill level and learning goals.",
      "Prepare and deliver practical lessons, assignments, and homework focused on programming fundamentals, game development, and problem-solving.",
      "Guide students through hands-on projects, explaining programming logic, implementation approaches, debugging, and development workflows.",
      "Provide individual feedback and supervise student assignments to improve technical understanding and practical development skills.",
      "Create a professional, supportive online learning environment while maintaining clear communication and consistent lesson schedules.",
      "Adapt teaching methods, curriculum, and lesson content according to student requirements, subject complexity, and learning progress.",
      "Conduct remote classes using online communication and collaboration tools while maintaining reliable internet connectivity and a suitable teaching environment."
    ],
    achievements: [
      "Built a consistent base of online students through professional, structured coaching.",
      "Fully reliable teaching practice with clear scheduling, communication and student support."
    ],
    tags: ["Online Teaching", "Virtual Classroom", "Curriculum Delivery", "Student Communication", "Problem-Solving"],
    setup: null,
    links: []
  },
  {
    id: "codev",
    role: "Game Developer / Programmer",
    company: "CODE_V",
    companyMeta: "REMOTE, INDIA",
    dates: "JAN 2026 - AUG 2026",
    logo: "./assets/Images/Code_V.jpg",
    companyUrl: "https://www.linkedin.com/company/code-v-games/",
    badgeClass: "plain",
    bullets: [
      "Develop core gameplay logic, mechanics, and systems in Unity, ensuring high performance and engagement.",
      "Build and refine diverse game features including complex player controllers, level layouts, and interactive systems.",
      "Write clean, modular, and efficient C# code, maintaining high standards for maintainability and scalability.",
      "Collaborate closely with the team to turn conceptual ideas into polished, playable game builds.",
      "Experiment and contribute across multiple game engines, actively building and applying skills in Unreal Engine (Blueprints & C++)."
    ],
    achievements: [
      "Joined after the team spotted Unity programming, logic, and level design strengths during an interview for a different role, a perfect fit for a programming-heavy path.",
      "Receiving regular appreciation for strong performance and dedication to delivering fun, polished builds.",
      "Full freedom to experiment and contribute across engines (Unity & Unreal), enhancing overall development efficiency."
    ],
    tags: ["Unity", "C#", "Unreal Engine", "Blueprints", "Gameplay Logic", "Level Design", "Team Collaboration"],
    setup: "High-performance PC: i7-14700K, RTX 4060Ti 16GB, 32GB RAM, 2TB SSD + 1TB HDD, optimized for Unity & Unreal development and testing.",
    links: [{ label: "Company LinkedIn", url: "https://www.linkedin.com/company/code-v-games/", type: "link" }]
  },
  {
    id: "sharmi",
    role: "SharMi Inc Games Founder & CEO",
    company: "SharMi Inc (Independent Studio)",
    companyMeta: "INDIA",
    badgeClass: "green",
    /* TODO: exact dates of the 12-student batch from Siva, currently placeholder */
    dates: "2025",
    logo: "./assets/Images/sharmi-inc-logo.png",
    companyUrl: null,
    bullets: [
      "Founded SharMi Inc Games, an independent studio focused on games, applications and software development.",
      "Built a Unity Game Development internship after college juniors asked for practical technical training, the class grew from 1 to 3 students to 12 college students.",
      "Taught engine fundamentals, C# logic and project workflow, students progressed from zero to building their own games and software.",
      "Mentored real project work: debugging, iteration and deployment, emphasizing problem-solving over tool dependence.",
      "Professional ethics: no separate coaching center, student details never shared, NDA respected, works alongside other teaching companies including Revival Mastery."
    ],
    achievements: [
      "Trained 12 college students who can now create games, applications and software independently.",
      "Built a complete teaching curriculum covering Unity fundamentals, game logic and project structure.",
      "Taught AI fundamentals as well: how to understand AI, how to build projects with AI, and how to read and own the codebase yourself without letting AI take over the logic."
    ],
    tags: ["Unity", "C#", "Curriculum Design", "Teaching & Mentoring", "Student Training", "Problem-Solving"],
    setup: null,
    links: []
  },
  {
    id: "rathergames",
    role: "Unity Junior Game Developer",
    company: "RATHERGAMES : HANUL",
    companyMeta: "REMOTE, CALIFORNIA",
    dates: "SEP 2024 - NOV 2025",
    logo: null,
    companyUrl: null,
    badgeClass: "muted",
    bullets: [
      "Developed Pokémon GO-inspired games using REST API calls for real-time data and interactive gameplay.",
      "Contributed to game development in a dynamic startup, collaborating with a small team for innovative solutions.",
      "Designed and implemented UI layouts with seamless alignment and user-friendly interfaces.",
      "Developed and maintained C# code for gameplay, backend logic, and multiplayer using Mirror (Basic).",
      "Implemented IAP systems for Android with Azure Functions for secure server-side validation.",
      "Integrated serverless architecture with Azure Functions, managing Azure Cosmos DB, MongoDB, and Azure Blob Storage.",
      "Prepared and uploaded AABs via Google Play Console."
    ],
    achievements: [
      "Optimized game performance by 20%, improving player experience on Android devices.",
      "Enhanced REST API integration, enabling real-time features 30% faster than initial estimates.",
      "Collaborated seamlessly with a Senior Developer on the same branch and Main.scene, effectively managing version control to prevent conflicts."
    ],
    tags: ["Unity", "C#", "UI Design", "Mirror", "Azure Functions", "Azure Cosmos DB", "Azure Blob Storage", "REST APIs", "Android IAP", "Google Play Console"],
    setup: "High-performance PC: i7-14700K, RTX 4060Ti 16GB, 32GB RAM, 2TB SSD, optimized for Unity development and testing.",
    docs: [
      { label: "Joining Offer", file: "./RatherGames/Letter of Employment - JUP - Siva.pdf", name: "Joining_Offer_Siva.pdf" },
      { label: "Experience Certificate", file: "./RatherGames/Siva Certificate of Employment.pdf", name: "Experience_Certificate_Siva.pdf" }
    ],
    links: []
  }
];

/* ---------- Projects ---------- */
const PROJECTS = [
  /* ===== Professional (CODE_V) ===== */
  {
    id: "tap-match-food",
    title: "Tap and Match Food",
    category: "professional",
    company: "CODE_V",
    status: "Completed, Sent to Designer",
    statusClass: "completed",
    image: "./assets/Images/Professional/Tap And Match Food.png",
    summary: "Sorting puzzle game built from scratch, with conveyor mechanics, 4 power-ups and full UI/UX ownership.",
    tags: ["Unity", "C#", "Gameplay", "IAP", "UI/UX"],
    video: "https://youtu.be/wBIz3cFGRUo",
    videoType: "youtube",
    details: `<h3>Tap and Match Food: Sorting Puzzle Game</h3>
<p>Developed <strong>from scratch</strong>. Completed the core playable version in approximately <strong>2 weeks</strong>, with continued improvements across UI/UX, rewards, monetization, balancing, and polish.</p>
<p>A <strong>tap-and-match / sorting puzzle game</strong> where players organize and transfer food items strategically to complete levels.</p>
<h4>Core Gameplay</h4>
<ul>
<li>Players sort food items using a <strong>conveyor-based movement system</strong>.</li>
<li>Food items can only be transferred into baskets under valid matching conditions.</li>
<li>Basket movement and transfer rules create puzzle constraints.</li>
<li>Players lose if conveyors become full and no valid transfers remain.</li>
<li>Players win once all food items are successfully sorted.</li>
</ul>
<h4>Contributions</h4>
<ul>
<li>Designed and developed the entire gameplay prototype from scratch.</li>
<li>Built the complete sorting and matching gameplay loop.</li>
<li>Implemented conveyor mechanics, basket transfer systems, and move validation.</li>
<li>Developed progression and reward systems including UI/UX flows, Bonus Pass, rewards, and IAP foundations.</li>
<li>Fixed animation and interaction issues; handled complex animation sync, spacing, race-condition fixes and transitions.</li>
</ul>
<h4>Implemented Power-ups</h4>
<ul>
<li><strong>Conveyor Expand</strong> - increases conveyor capacity.</li>
<li><strong>AutoSort</strong> - automatically sorts nearby food in a 3x3 area.</li>
<li><strong>Basket Smasher</strong> - clears a selected basket and creates usable space.</li>
<li><strong>Protection (One-Time Block)</strong> - prevents one accidental failure per level.</li>
</ul>
<p><strong>Status:</strong> Core gameplay fully functional. Multiple redesigns refined quality. Hoping this becomes the <strong>first fully released project</strong> within the company.</p>`,
    links: []
  },
  {
    id: "project-malware",
    title: "Project Malware",
    category: "professional",
    company: "CODE_V",
    status: "Discontinued",
    statusClass: "discontinued",
    image: "./assets/Images/Professional/Malware.png",
    summary: "Digital combat game rebuilt with Unity DOTS/ECS, featuring 4 enemy variants and 3D world-space health display.",
    tags: ["Unity", "C#", "DOTS/ECS", "AI Systems", "Mobile Optimization"],
    video: "https://youtu.be/oeIHY0QVDpU",
    videoType: "youtube",
    details: `<h3>Project Malware: Digital Combat / DOTS ECS</h3>
<p>Designed around a digital combat concept where the player progresses through a system and destroys the <strong>core of a PC environment</strong> by breaking through layers such as firewalls and security systems.</p>
<p>The project went through multiple redesign phases. Enemy systems initially followed a standard AI approach, later migrated toward <strong>Unity DOTS / ECS</strong> for scalability.</p>
<h4>Contributions</h4>
<ul>
<li>Contributed to core gameplay architecture and system redesign during the DOTS / ECS transition.</li>
<li>Implemented <strong>4 unique enemy variants</strong>: Boomer (explosive), Shield (defensive), Split (divides into units), Laser (ranged).</li>
<li>Designed enemy behavior systems for distinct combat interactions.</li>
<li>Implemented optimized <strong>3D world-space enemy health display</strong> (avoided UI Canvas for performance).</li>
<li>Built logic to dynamically scale and update 3D health indicators through ECS-driven systems.</li>
<li>Worked on improving performance and scalability for larger enemy counts.</li>
</ul>
<h4>Challenges</h4>
<p>Significant dev time spent on restructuring architecture. Multiple redesigns increased complexity.</p>
<p><strong>Status:</strong> Discontinued, company shifted strategy toward faster production cycles with simpler casual games and higher content output.</p>`,
    links: []
  },
  {
    id: "defygeometry-3d",
    title: "DefyGeometry (3D)",
    category: "professional",
    company: "CODE_V",
    status: "R&D Prototype",
    statusClass: "prototype",
    image: "./assets/Images/Professional/DefyGeometry 3D.png",
    summary: "Independent 2D→3D prototype using ECS, Graph systems and Entity workflows, with AI combat, stealth mode and missiles.",
    tags: ["Unity", "C#", "DOTS/ECS", "3D", "AI Combat", "Rapid Prototyping"],
    video: "https://youtu.be/I6G3ABcRolw",
    videoType: "youtube",
    details: `<h3>DefyGeometry: 3D Prototype / R&D</h3>
<p>Started as an exploration to convert DefyGeometry from <strong>2D into 3D</strong>. Worked independently on prototyping and gameplay implementation for around <strong>1 month</strong>. Most implementation, gameplay systems, and technical decisions were created and owned by me.</p>
<h4>Contributions</h4>
<ul>
<li>Recreated and expanded the core gameplay loop from 2D into 3D.</li>
<li>Built project architecture using <strong>Unity DOTS / ECS, Graph systems, and Entity-based workflows</strong>.</li>
<li>Sourced and integrated 3D assets independently.</li>
<li>Developed <strong>3D space movement controls</strong> with single joystick control.</li>
<li>Implemented <strong>gear and progression mechanics</strong> (speed increases with progression).</li>
<li>Created <strong>stealth mode</strong> where enemies temporarily lose player tracking.</li>
<li>Built firing system with dual-button controls and fast missile combat, including automatic aiming and target-lock shooting.</li>
<li>Created <strong>AI combat behaviors</strong>: enemy shooting, projectile interactions, rock obstacle damage, combat responses.</li>
<li>Tested various rocket VFX and combat effects.</li>
</ul>
<p><strong>Status:</strong> Reassigned before completion. Gave significant experience in <strong>3D gameplay architecture, ECS optimization, AI systems, and rapid prototyping</strong>.</p>`,
    links: []
  },
  {
    id: "defygeometry-2d",
    title: "DefyGeometry (2D)",
    category: "professional",
    company: "CODE_V",
    status: "Discontinued",
    statusClass: "discontinued",
    image: "./assets/Images/Professional/DefyGeometry 2D.png",
    summary: "Enemy AI optimization for mobile, using object pooling and DOTS/ECS scaling from 500 up to 5,000 enemies.",
    tags: ["Unity", "C#", "DOTS/ECS", "AI", "Object Pooling", "Performance"],
    video: "https://youtu.be/_Az4jc0Lv2g",
    videoType: "youtube",
    details: `<h3>DefyGeometry: 2D Enemy AI / ECS Optimization</h3>
<p>Worked on an existing 2D game built from provided assets and playable levels.</p>
<h4>Contributions</h4>
<ul>
<li>Designed and implemented an improved <strong>enemy chasing AI algorithm</strong>.</li>
<li>Solved enemy spawning and object pooling issues for better performance.</li>
<li>Implemented enemy spawn/teleport behavior for dynamic positioning.</li>
<li>Integrated and optimized using <strong>Unity DOTS / ECS architecture</strong> for mobile performance.</li>
<li>Optimized large-scale enemy simulation: <strong>500 enemies</strong> at stable 40+ FPS, <strong>1,000 enemies</strong> functional with minor drops, tested up to <strong>5,000 enemies</strong>, and around <strong>60 FPS</strong> on modern mobile chipsets under practical conditions.</li>
</ul>
<p><strong>Status:</strong> Development direction changed from 2D to 3D; project discontinued and reassigned.</p>`,
    links: []
  },
  {
    id: "logic-block",
    title: "Logic Block",
    category: "professional",
    company: "CODE_V",
    status: "Discontinued",
    statusClass: "discontinued",
    image: "./assets/Images/Professional/Logic-Block.png",
    summary: "Tetris-like puzzle game, with a Daily Mission system, TNT/Rubik/Target levels and 3 power-ups.",
    tags: ["Unity", "C#", "Puzzle", "Level Design", "Power-ups"],
    video: "https://youtu.be/W8MkUxKga8Q",
    videoType: "youtube",
    details: `<h3>Logic Block: Tetris-like Game</h3>
<p>Worked on an existing game project with a level-based progression system and level unlocking mechanics.</p>
<h4>Contributions</h4>
<ul>
<li>Designed and implemented a <strong>Daily Mission system</strong> with regular content updates.</li>
<li>Created and completed multiple new levels with different gameplay mechanics.</li>
<li>Developed <strong>TNT level</strong>, <strong>Rubik-style level</strong>, and <strong>target level</strong>, unique level variations.</li>
<li>Implemented and integrated <strong>3 power-ups</strong>: TNT, Magnetic Pull, One Block.</li>
<li>Worked on improving gameplay flow and expanding level content.</li>
</ul>
<p>Worked on this project for around <strong>1+ month</strong>. The project was later stopped and I was moved to another project because the team decided the <strong>core gameplay loop was not engaging enough</strong> to continue development.</p>`,
    links: []
  },
  {
    id: "hanul",
    title: "HANUL",
    category: "professional",
    company: "RATHERGAMES",
    status: "NDA Protected",
    statusClass: "nda",
    image: "./assets/Images/restricted.jpg",
    summary: "Pokémon GO-style mobile game, with REST APIs, Azure serverless architecture, IAP and Google Play release.",
    tags: ["Unity", "C#", "Azure", "REST APIs", "IAP"],
    video: null,
    videoType: null,
    details: "<p><strong>Details protected under NDA.</strong></p><p>Location-based AR-style game built with Unity, C# and Azure serverless architecture.</p>",
    links: []
  },

  /* ===== Personal ===== */
  {
    id: "shopbilling",
    title: "ShopBilling",
    category: "personal",
    company: "SharMi Inc Games",
    status: "Published v1.0.0",
    statusClass: "published",
    image: "./assets/Images/shopbilling.png",
    summary: "AI-powered desktop billing app, built with React 19, Electron 43 and a custom MCP AI engine with 40+ tools.",
    tags: ["React", "Electron", "SQLite", "MCP Server", "AI"],
    video: "https://youtu.be/W_7Gy0XdFcE",
    videoType: "youtube",
    details: `<h3>ShopBilling: AI-Powered Desktop Billing (React + Electron + MCP)</h3>
<p>An AI-powered desktop billing application built with React, Electron, and a local MCP Server for intelligent shop management.</p>
<h4>Tech Stack</h4>
<ul>
<li><strong>Frontend:</strong> React 19 (JSX), Vite, React Router, Dashboard, Billing, Products, Bills History, Reports, Settings modules.</li>
<li><strong>Desktop Shell:</strong> Electron 43, context-isolated preload bridge, native file dialogs, printer detection, PDF bill export.</li>
<li><strong>Database:</strong> SQLite via better-sqlite3, local-first architecture (products, tags, transactions, bills, incoming goods, waste, users).</li>
<li><strong>AI Engine (MCP Server):</strong> Custom MCP server on <code>localhost:4321</code>, 40+ tools for full CRUD, billing-flow simulation, profit reports, top-selling analysis, date-range queries, low-stock notifications, and waste tracking.</li>
</ul>
<h4>Architecture Highlights</h4>
<ul>
<li><strong>IPC Bridge:</strong> All DB operations go through Electron IPC (contextBridge), secure separation.</li>
<li><strong>MCP Billing Flow:</strong> AI can simulate the entire billing workflow, search, lock product, set quantity, add to cart, preview and generate a real bill.</li>
<li><strong>Bill Modification:</strong> Modified bills restore parent stock before deducting new quantities, full audit trail with parentBillId.</li>
<li><strong>Profit Tracking:</strong> Auto-calculated profit per product; date-range filtered reports.</li>
<li><strong>Data Portability:</strong> Backup/restore (.db dialog) and CSV export for all tables.</li>
</ul>
<h4>Desktop Features</h4>
<ul>
<li>Native Windows installer via electron-builder (NSIS, ~60MB).</li>
<li>Local-first, no cloud dependency, all data stays on-device.</li>
<li>Printer detection and PDF bill generation with A4 formatted template.</li>
<li>Low-stock notifications and multi-user login/session management.</li>
</ul>
<p><strong>Status:</strong> Version 1.0.0, fully functional desktop release. Published under <strong>SharMi Inc Games.</strong></p>`,
    links: []
  },
  {
    id: "shopcalculator",
    title: "ShopCalculator",
    category: "personal",
    company: "SharMi Inc Games",
    status: "Pre-Launch, Completed",
    statusClass: "published",
    image: "./assets/Images/Shopcalculator.png",
    summary: "Android shop calculator, built with Kotlin, SQLite, AdMob, Firebase Auth and cloud save. Production-ready.",
    tags: ["Android Studio", "Kotlin", "SQLite", "AdMob", "Firebase"],
    video: null,
    videoType: null,
    phases: [
      {
        title: "Phase 1: Prototype",
        video: "./assets/Videos/Shop Calculator.mp4",
        details: `<h3>ShopCalculator (Phase 1: Prototype)</h3>
<p>A dynamic vegetable calculator specifically designed for Android shop applications, redeveloped from scratch to enhance efficiency and user experience.</p>
<h4>Problem Statement</h4>
<p>Manual calculation of vegetable quantities and prices in shop applications for Android devices is inefficient and prone to errors. VegCal addresses these challenges with an optimized solution tailored for mobile devices.</p>
<h4>Technologies Used</h4>
<p>Android Studio, Kotlin, SQLite Database, AdMob, Firebase, Android SDK, Java JDK</p>
<h4>Key Features</h4>
<ul>
<li><strong>User-Friendly Design:</strong> Completely revamped UI in Android Studio for accessibility and ease of use.</li>
<li><strong>Efficient Backend:</strong> SQLite database with real-time updates.</li>
<li><strong>Optimized Performance:</strong> Base APK optimized to under 5MB.</li>
<li><strong>Monetization & Authentication:</strong> Google AdMob banner ads and Google Authentication for secure access.</li>
</ul>`
      },
      {
        title: "Phase 2: Final Product",
        video: "./assets/Videos/Shop Calculator Phase 2.mp4",
        details: `<h3>ShopCalculator (Phase 2: Production-Ready)</h3>
<p>Phase 2 marks the comprehensive upgrade of ShopCalculator into a production-ready utility, featuring advanced data management, security, and monetization.</p>
<h4>Production Status</h4>
<p>Core development cycle completed; currently in the <strong>Pre-Launch Stage</strong>, readying for upload and release on the <strong>Google Play Store under SharMi Inc Games</strong>.</p>
<h4>Newly Implemented Features</h4>
<ul>
<li><strong>Cloud Save:</strong> ensures data persistence and prevents loss of critical shop records.</li>
<li><strong>Import / Export:</strong> back up data locally or transfer between devices seamlessly.</li>
<li><strong>Monetization:</strong> fully implemented Ads (Banner & Interstitial) with Google AdMob.</li>
<li><strong>Security:</strong> complete security implementation to safeguard user data and application integrity.</li>
</ul>
<p><strong>Final Completed: December 13, 2025</strong></p>`
      }
    ],
    details: "",
    links: []
  },
  {
    id: "fps-shooter",
    title: "FPS Shooter 3D",
    category: "personal",
    company: "Personal",
    status: "Playable",
    statusClass: "playable",
    image: "./assets/Images/fps.png",
    summary: "Modular FPS system inspired by PUBG, with an inventory manager, pickups and a centralized gun script.",
    tags: ["Unity", "C#", "3D", "Inventory", "Shooter"],
    video: "./assets/Videos/FPSVideo.mp4",
    videoType: "video",
    details: `<h3>FPS Shooter 3D: Modular System (Unity)</h3>
<p>A 3D game development endeavor creating a fully modular and flexible system inspired by the mechanics of PUBG.</p>
<h4>Architecture</h4>
<ul>
<li><strong>Pickups:</strong> Weapons and items are collected independently into the inventory, with each weapon type (Gun, Pistol, Melee) having its own designated slot.</li>
<li><strong>Inventory Manager:</strong> Efficiently handles all acquired items, stacking identical items, creating new slots, and one-time pickups that cannot be dropped.</li>
<li><strong>Gun Script:</strong> Centralized weapon functionality supporting Automatic Shooting, Burst Fire, Shotgun Mechanics and Multi-Point Shooting, with attachment support.</li>
</ul>
<p>Overcame challenges including Unity crashes during testing and while loops; transitioned from 2D to 3D and mastered essential concepts such as coroutines.</p>
<p>A heartfelt thank you to <strong>Hemanth Kumar K</strong> for inspiring this journey in 3D Unity game development.</p>`,
    links: [
      { label: "GitHub", url: "https://github.com/shiva30122/FPS-PUBG-Clone", type: "link" }
    ]
  },
  {
    id: "2d-puzzle",
    title: "2D Puzzle Adventures",
    category: "personal",
    company: "Personal",
    status: "Playable",
    statusClass: "playable",
    image: "./assets/Images/ancient.png",
    summary: "Modular swapping puzzles with drag-and-drop, level-based progression and increasing difficulty.",
    tags: ["Unity", "C#", "2D", "Puzzle", "Logic"],
    video: "./assets/Videos/2D_Puzzle.mp4",
    videoType: "video",
    details: `<h3>2D Puzzle Game (Unity)</h3>
<p>This 2D puzzle game offers diverse puzzles with increasing difficulty, featuring modular swapping and intuitive drag-and-drop controls for creative problem-solving.</p>
<h4>Background</h4>
<p>Following a setback during a technical interview at <strong>HFG Entertainments Private Limited</strong>, I refined my game logic skills. The constructive feedback I received inspired me to complete this puzzle project using modular, flexible and reusable code that can adapt to any type of swapping.</p>
<h4>Project Highlights</h4>
<ul>
<li><strong>Logical Thinking:</strong> Emphasizes logical thinking and strategic problem-solving.</li>
<li><strong>Engaging Experience:</strong> Each level balances challenge and enjoyment.</li>
</ul>
<p>This game became a representation of my growth, overcoming the issues that held me back made me more confident and determined to succeed.</p>`,
    links: [
      { label: "GitHub", url: "https://github.com/shiva30122/Unity-2D_Puzzle", type: "link" },
      { label: "Download APK", url: "https://github.com/shiva30122/Unity-2D_Puzzle/tree/main/APK", type: "link" }
    ]
  },
  {
    id: "apex-warriors",
    title: "Apex Warriors",
    category: "personal",
    company: "University Project",
    status: "Playable",
    statusClass: "playable",
    image: "./assets/Apex.jpeg",
    summary: "12-player WiFi multiplayer Android game built with Godot 4, featuring real-time synchronization over LAN.",
    tags: ["Godot 4", "GD Script", "Android Studio", "Multiplayer"],
    video: "./assets/Videos/Apex.mov",
    videoType: "video",
    details: `<h3>Multiplayer Android Game: Apex Warriors (Godot 4)</h3>
<p>A multiplayer Android game developed using the Godot Engine as part of a university project. It supports up to <strong>12 players simultaneously</strong> over a local Wi-Fi network, delivering a smooth, lag-free experience.</p>
<h4>Features</h4>
<ul>
<li><strong>Real-Time Multiplayer:</strong> Seamless connectivity for up to 12 players on the same local network.</li>
<li><strong>Local Wi-Fi Integration:</strong> Custom network code for efficient player connections and real-time synchronization.</li>
<li><strong>Dynamic Gameplay:</strong> Interaction and engagement between players in an immersive environment.</li>
<li><strong>Optimized UX:</strong> Fluid multiplayer setup and intuitive gameplay for all skill levels.</li>
</ul>
<h4>Technologies Used</h4>
<p>Godot 4, GD Script, Android Studio, Android SDK, Java JDK</p>
<h4>Future Improvements</h4>
<ul>
<li>Expanding network support, including internet-based gameplay.</li>
<li>Adding leaderboards and player stats tracking.</li>
<li>Cross-platform compatibility (PC and iOS).</li>
</ul>`,
    links: [
      { label: "GitHub", url: "https://github.com/shiva30122/Apex-Wifi-Based-Game", type: "link" },
      { label: "Download", url: "https://drive.google.com/drive/folders/1-852IS-uwtfmdZVqETNRP29YTiHivzab?usp=sharing", type: "link" }
    ]
  },
  {
    id: "vegcal",
    title: "VegCal",
    category: "personal",
    company: "Personal",
    status: "Playable",
    statusClass: "playable",
    image: "./assets/Images/calculator.png",
    summary: "Dynamic vegetable calculator for Android shops, built with Godot 4, GD Script and SQLite.",
    tags: ["Godot 4", "GD Script", "SQLite", "Android"],
    video: "./assets/Videos/Cal.mov",
    videoType: "video",
    details: `<h3>VegCal: Dynamic Vegetable Calculator (Godot 4)</h3>
<p>A dynamic vegetable calculator specifically designed for Android shop applications.</p>
<h4>Technologies Used</h4>
<p>Godot 4, GD Script, SQLite Database, Android Studio, Android SDK, Java JDK</p>
<h4>Project Duration</h4>
<p><strong>February 2024 - March 2024</strong></p>
<h4>Problem Statement</h4>
<p>Manual calculation of vegetable quantities and prices in shop applications for Android devices can be inefficient and prone to errors.</p>
<h4>Key Features</h4>
<ul>
<li><strong>User-Friendly Design:</strong> Tailored for ease of use, accessible for shop owners and staff.</li>
<li><strong>Efficient Backend:</strong> SQLite database integration for effective data management, with a CFG file as a simple text database for unsupported devices.</li>
</ul>`,
    links: [
      { label: "GitHub", url: "https://github.com/shiva30122/VegCal", type: "link" },
      { label: "Download APK", url: "https://github.com/shiva30122/VegCal/tree/main/APK", type: "link" }
    ]
  }
];

const PROJECT_FILTERS = [
  { id: "all", label: "All" },
  { id: "professional", label: "Professional" },
  { id: "personal", label: "Personal" }
];

/* ---------- Skills ---------- */
const SKILL_GROUPS = [
  {
    id: "game-dev",
    icon: "🎮",
    title: "Game Development",
    skills: [
      { name: "Unity Engine", level: "Experienced", pct: 90 },
      { name: "Godot Engine", level: "Experienced", pct: 85 },
      { name: "Unreal Engine", level: "Basic", pct: 40 },
      { name: "2D Development", level: "Experienced", pct: 88 },
      { name: "3D Development", level: "Experienced", pct: 85 },
      { name: "Game Design", level: "Experienced", pct: 88 },
      { name: "Debugging", level: "Experienced", pct: 90 },
      { name: "Animation", level: "Intermediate", pct: 65 }
    ]
  },
  {
    id: "software",
    icon: "💻",
    title: "Software & Backend",
    skills: [
      { name: "Android Studio", level: "Intermediate", pct: 70 },
      { name: "Microsoft Azure", level: "Experienced", pct: 85 },
      { name: "MongoDB", level: "Experienced", pct: 80 },
      { name: "REST API", level: "Experienced", pct: 85 },
      { name: "Unity Version Control", level: "Experienced", pct: 85 },
      { name: "Git", level: "Experienced", pct: 88 },
      { name: "Android Deployment", level: "Intermediate", pct: 70 },
      { name: "HTML, CSS & JS", level: "Experienced", pct: 85 },
      { name: "SQLite Database", level: "Experienced", pct: 85 }
    ]
  },
  {
    id: "teaching",
    icon: "🧑‍🏫",
    title: "Teaching & Mentoring",
    skills: [
      { name: "Online Teaching", level: "Experienced", pct: 88 },
      { name: "Curriculum Design", level: "Experienced", pct: 85 },
      { name: "Unity Instruction", level: "Experienced", pct: 90 },
      { name: "Student Mentoring", level: "Experienced", pct: 88 },
      { name: "Problem-Solving Coaching", level: "Experienced", pct: 90 },
      { name: "Batch Management", level: "Intermediate", pct: 70 }
    ]
  }
];

/* ---------- Teaching & Mentorship ---------- */
const TEACHING = [
  {
    badge: "Professional Teaching",
    title: "Online Educator",
    org: "Online Teaching",
    meta: "Remote, India",
    bullets: [
      "Professional online teacher delivering structured, one-to-one and small-group classes.",
      "Deliver subject / skill coaching with prepared material and supervised homework.",
      "Follow a structured curriculum and policies with fully professional conduct.",
      "Keep teaching inclusive, culturally sensitive and privacy-respecting.",
      "Teach game engines and programming languages: Unity, Unreal Engine, Godot, C#, C++, GD Script, Python, and any programming language you need."
    ],
    tags: ["Unity", "Unreal Engine", "Godot", "C#", "C++", "GD Script", "Python", "Any Programming Language"]
  },
  {
    badge: "Founder & CEO",
    title: "Founder & Instructor",
    org: "SharMi Inc Games",
    meta: "India (Games, Apps & Software)",
    bullets: [
      "Founded SharMi Inc Games, an independent studio focused on creating and launching games, apps and software.",
      "The internship started when college juniors asked for practical, technical game development training, so I built a hands-on Unity internship covering the full fundamentals.",
      "The class began with 1 to 3 students and grew to 12 in the room, all college students, plus 1 school student.",
      "Everyone learned to build games from scratch, and the students have already made 7 games and software projects together.",
      "Some students are now capable of building games and software independently.",
      "Professional ethics: I do not run a separate coaching center, I never share any student details, and I work alongside other teachers and teaching companies, including Revival Mastery, the online teaching platform I currently teach on, respecting their students and NDA agreements.",
      "Note: my schedule is very busy right now, so some of my own projects are still in progress and not yet published."
    ]
  }
];

const TEACHING_OUTCOMES = [
  { num: "13", label: "Students Trained (12 College + 1 School)" },
  { num: "7", label: "Games & Software Made by Students" },
  { num: "1", label: "Internship Batch" }
];

/* ---------- Work Style ---------- */
/* ---------- Services ---------- */
const SERVICES = [
  {
    icon: "🎮",
    title: "Game & App Development",
    desc: "End-to-end game and application development using Unity, Unreal Engine, Godot and C#, from core gameplay systems to mobile release.",
    tags: ["Unity", "Unreal", "Godot", "C#", "Mobile"]
  },
  {
    icon: "🧩",
    title: "Asset-Based Production",
    desc: "Already have 3D models, VFX or other assets? Send them to us and we will turn them into a finished, playable game. A GDD is required to start - if you do not have one, we will create it with you and confirm the scope before production. Simply contact us to discuss.",
    tags: ["3D Models", "VFX", "Asset Integration", "GDD Required", "SharMi Inc Games"]
  },
  {
    icon: "🛠️",
    title: "Full Production From Scratch",
    desc: "At SharMi Inc Games we can also build everything from scratch, including creating the assets themselves. A GDD is required, and creating assets from scratch adds extra asset-production charges.",
    tags: ["Concept", "Code", "Assets", "From Scratch", "GDD Required", "SharMi Inc Games"]
  },
  {
    icon: "🧑‍🏫",
    title: "Teaching & Mentorship Coding",
    desc: "One-to-one coaching or teaching multiple students at the same time. Lessons adapt to each student's age and level. Professional ethics always: I do not run a separate coaching center, I never share student details, I respect NDA agreements, and I work alongside other teaching companies, including the online teaching platform Revival Mastery that I currently teach on. I can teach any programming language, a programming language is like a spoken language, the words and the way of speaking change but the meaning stays the same, so I teach the logic behind them all.",
    tags: ["1-on-1", "Batch Teaching", "Age-Adapted", "English", "Professional Ethics"]
  }
];

const WORK_STYLE = {
  cards: [
    { icon: "🤖", title: "AI Workflow", text: "Agents, CLI tools, and structured prompts drive speed without losing control." },
    { icon: "🧠", title: "Code Flow", text: "I define the logic first, then let AI help me fill in the implementation gaps." },
    { icon: "⌨️", title: "Terminal Control", text: "I use CLI-driven workflows to stay fast, precise, and cost-aware." }
  ],
  paragraphs: [
    "I use AI as a force multiplier, not as the owner of my codebase. My workflow starts with architecture: I define the system, decide the function structure, control the logic flow, and then use AI to fill in the gaps, speed up implementation, and handle repetitive work. I do not let AI make random decisions for me. I keep the codebase under my control so the structure stays clean, predictable, and scalable.",
    "Before I write, or ask AI to write, code, I already know what the function should do, what its input and output are, and how it fits into the full system. That is how I avoid dead code, loose conditions, unnecessary complexity, and confusing logic paths.",
    "I prefer working with AI through agents and CLI-based workflows rather than relying too much on visual tools, because that gives me more control and less overhead. When a task is complex, I do not jump straight into implementation. I first break it into stages, simulate the behavior, and verify that the input and output match what I expect. If something is not working or I do not fully understand the behavior, I keep researching until I know the full system and how it works.",
    "I also use version control properly, because rollback safety is part of disciplined development. If something goes wrong, I can isolate the issue, compare versions, and revert safely. That gives me freedom to experiment without losing control. For simple tasks, I often write the code myself because that is faster and cleaner. For larger systems, I use AI to accelerate the work while I stay responsible for the architecture, performance, and long-term maintainability.",
    "On the cost side, I keep my AI usage efficient, most of the time I use API-based workflows in the range of about <span class='hl'>$20 - $30 per month</span>, and I rarely rely on subscriptions unless I really need them. I primarily use the DeepSeek API monthly while keeping OpenRouter APIs as a flexible fallback (Claude, GPT, Kimi and others when needed), with a hard cap of <span class='hl'>$40 - 60 per month</span> total, within that range I handle all my daily work without compromise."
  ],
  summary: "I use AI to accelerate development, but I own the architecture, learn before I build, validate the behavior, and keep the codebase under control."
};

/* ---------- Future Vision ---------- */
const FUTURE_VISION = {
  image: "./assets/Love.png",
  title: "Is This The Love I Lost?",
  story: "After my job experience I want to add something truly special, a visual-novel based game titled “Is This The Love I Lost?”.",
  truth: "This is 100% my true story. A short, simple, yet powerful tale that will make you feel the pain and understand what love really is.",
  quote: "I fell in love at first sight… but for her I proposed to another girl… then I finally knew what love meant…",
  tagline: "Suspense, emotion, and a story that stays with you.",
  note: "Devs, if you see this, let's talk! I can share the full story in an interview or a call.",
  brand: "SharMi Inc Games."
};

/* ---------- PC Setup ---------- */
const SETUP = {
  gallery: [
    { src: "./assets/Images/setup-current.jpg", label: "CURRENT SETUP", current: true },
    { src: "./assets/Images/PC.jpeg", label: "PREVIOUS SETUP", current: false }
  ],
  specs: [
    { label: "CPU", value: "Intel i7-14700K (20 Cores / 28 Threads)" },
    { label: "GPU", value: "NVIDIA RTX 4060 Ti 16GB (128-bit, 288 GB/s)" },
    { label: "RAM", value: "XPG 32GB DDR5 @ 6000MHz (2 × 16GB)" },
    { label: "Storage", value: "2TB Crucial P3 Plus NVMe Gen 4 (2 × 1TB) + 1TB HDD" },
    { label: "Monitor", value: "2 × Samsung monitors (32-inch + 27-inch)" },
    { label: "Mic", value: "MAONO microphone" },
    { label: "Laptop", value: "Dell Latitude E5530 (Zorin OS 17)" },
    { label: "OS", value: "Zorin OS 18.1 (Ubuntu/Debian-based), 100% daily driver" },
    { label: "Windows", value: "Available if preferred by the company" }
  ],
  description: [
    "I use <strong>Linux</strong> as my primary OS because it keeps <span class=\"hl\">GPU utilization lower</span> and gives me the fastest possible build times. A rebuild with no code changes takes about <span class=\"hl\">30 seconds</span>, and a rebuild with a large batch of changes, a <span class=\"hl\">2 GB APK</span>, takes about <span class=\"hl\">2 minutes 40 seconds</span>.",
    "On Windows the same builds take much longer and sometimes run into build issues. The main culprit is the antivirus constantly scanning files, which slows everything down and wastes time, especially when I need multiple builds for Android testing. For a 10-iteration test loop, an APK build takes at most about <span class=\"hl\">3 minutes</span> on Linux, while on Windows it takes <span class=\"hl\">8+ minutes</span> per build. ADB install and ADB debug logs work normally on both, but the timing difference is the real cost. I keep my Linux environment upgraded with AI-assisted tooling so the workflow stays comfortable, repeatable and predictable. This is how and why I handle builds the way I do.",
    "Unity, Godot, Unreal Engine and other frameworks run stably in this setup, and switching between them does not require a PC restart. On Windows, installing or updating an engine, SDK, driver or build tool often needs a restart before everything works again; here I just close the editor and continue working. If a company requires Windows, I can switch. Linux is a performance choice, not a limitation.",
    "Working with local LLMs, testing, exploring and running models, is far more flexible and comfortable on Linux than on Windows. For me, staying on Linux is a mission, not just a preference."
  ],
  offClock: [
    "I own PC games but I barely play them. I would rather create games than play them, so most of that time goes into building a game, learning a new skill, or exploring technology that is not even related to games. Off work I also install and experiment with custom ROMs, sometimes brick my Android phone, then recover it through EDL/BROM mode: opening the back cover, shorting the two test points to enter BROM, and reflashing. It is risky and genuinely fun, and it is the same curiosity that drives my local LLM experiments."
  ]
};

/* ---------- About text ---------- */
const ABOUT = {
  paragraphs: [
    "I am a passionate <strong>Unity Developer</strong> who believes that great games are built on solid logic, not just tools.",
    "My career took a defining turn after a technical interview where I realized I had become too reliant on AI. That moment was my wake-up call: I went back, rebuilt my fundamentals, and re-learned the core logic behind everything I write. Today I work with AI as a force multiplier, but I own the architecture, the decisions, and the code.",
    "Beyond game development, I build <strong>applications and software</strong>, from Android apps to React/Electron desktop tools with AI engines. I also <strong>teach</strong>: I founded <strong>SharMi Inc Games</strong>, where I designed and ran a Unity internship that trained <strong>12 college students</strong> to build games, apps and software on their own, and I currently teach online classes. Right now I am also <strong>mastering Unreal Engine</strong> to expand my toolkit.",
    "I don't build only for myself. I care about the team around me - I teach them, share what I learn, and learn from other developers just as much. For me the goal is simple: turn developer friends into a developer family.",
    "My focus: clean architecture, fast iteration, real problem-solving, and passing that mindset on to the next generation of developers."
  ]
};
