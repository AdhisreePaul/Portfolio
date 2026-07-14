const featuredProjects = [
  {
    title: "GrowEasy AI CSV Importer",
    category: ["ai", "backend", "fullstack"],
    type: "AI assignment / Full-stack system",
    problem: "Import arbitrary CSV files, preview rows first, then transform selected data into CRM-ready lead records.",
    approach:
      "Built a stateless TypeScript monorepo with Next.js, Express, Zod validation, batched OpenAI processing, and shared types.",
    decision:
      "AI processing starts only after Confirm Import, and rows are skipped only when both email and mobile number are missing.",
    result:
      "Repository documents strict JSON validation, skipped/imported counts, backend-only API key handling, and a live Vercel frontend.",
    tech: ["Next.js", "React", "TypeScript", "Express", "Zod", "OpenAI"],
    source: "https://github.com/AdhisreePaul/groweasy-ai-csv-importer",
    demo: "https://groweasy-ai-csv-importer-web-xi.vercel.app",
    status: "Recent, documented"
  },
  {
    title: "Hebbrix AI Memory System",
    category: ["ai", "backend"],
    type: "AI memory / Django REST API",
    problem: "Show how a conversational assistant can store durable facts, retrieve relevant memory, and use it in responses.",
    approach:
      "Separated fact extraction, embedding generation, SQLite memory storage, semantic retrieval, and response generation.",
    decision:
      "Stored atomic memories instead of full conversation logs to reduce irrelevant context and improve retrieval precision.",
    result:
      "README documents a complete store -> retrieve -> use loop with cosine similarity ranking and evaluation metrics.",
    tech: ["Python", "Django REST", "Embeddings", "SQLite", "React"],
    source: "https://github.com/AdhisreePaul/HEBBRIX-chatbot",
    demo: "",
    status: "Assessment project"
  },
  {
    title: "Compound Risk Scoring Pipeline",
    category: ["data", "backend"],
    type: "Data pipeline / Web3 analytics",
    problem: "Score 100 Compound V2/V3 wallet addresses from 0 to 1000 using on-chain transaction behavior.",
    approach:
      "Fetched Etherscan transaction data, engineered wallet-level features, and produced explainable score distributions.",
    decision:
      "Used activity, value movement, gas usage, and protocol-behavior features to keep the model reproducible and inspectable.",
    result:
      "Repository includes scripts for fetching transactions, scoring wallets, and visualizing output distributions.",
    tech: ["Python", "Etherscan API", "Data Processing", "Scoring", "Visualization"],
    source: "https://github.com/AdhisreePaul/Risk-Scoring",
    demo: "",
    status: "Documented pipeline"
  },
  {
    title: "Multi-Tenant Blogging Platform",
    category: ["backend", "fullstack"],
    type: "SaaS architecture / Backend system",
    problem: "Give each tenant an isolated blogging space with its own users, roles, themes, and content workflows.",
    approach:
      "Built tenant-scoped routing, authentication, role management, CRUD posts, file uploads, and MongoDB session storage.",
    decision:
      "Used URL segments for tenant identity and Passport.js Local Strategy for scoped authentication.",
    result:
      "README documents tenant architecture, admin/author/reader roles, theming, Quill editor, and protected routes.",
    tech: ["Node.js", "Express", "MongoDB", "Passport.js", "EJS", "Multer"],
    source: "https://github.com/AdhisreePaul/tenant-blog",
    demo: "https://tenant-blog.vercel.app",
    status: "Full-stack project"
  },
  {
    title: "Beyond Price",
    category: ["ai", "data"],
    type: "Resume-backed ML project",
    problem: "Improve trading decisions by combining market behavior with financial news sentiment.",
    approach:
      "Integrated fine-tuned FinBERT sentiment analysis into PPO reinforcement learning agents using Stable Baselines3 and Gymnasium.",
    decision:
      "Used risk-adjusted metrics instead of raw return alone to evaluate whether the trading agent improved decision quality.",
    result:
      "Resume reports approximately 24% higher Sharpe Ratio and 34% higher Sortino Ratio through backtesting.",
    tech: ["Python", "FinBERT", "PPO", "Stable Baselines3", "Gymnasium"],
    source: "",
    demo: "",
    status: "Public link needs confirmation"
  },
  {
    title: "ReLeaf",
    category: ["fullstack", "ai"],
    type: "Resume-backed mobile product",
    problem: "Help students complete and verify real-world environmental actions in a measurable way.",
    approach:
      "Built a gamified React Native platform with interactive maps and a multi-signal verification workflow.",
    decision:
      "Combined EXIF GPS, ML checks, and teacher approval so verification did not rely on a single signal.",
    result:
      "Resume reports a less than 1% fraud rate and measurable reporting value.",
    tech: ["React Native", "JavaScript", "Maps", "EXIF GPS", "ML Checks"],
    source: "",
    demo: "",
    status: "Public link needs confirmation"
  }
];

const otherProjects = [
  ["AI Chatbot", "React + Node.js + Gemini API", "https://github.com/AdhisreePaul/chatbotFE"],
  ["Web3 Journalism Platform", "Algorand, React, TypeScript", "https://github.com/AdhisreePaul/journal-web3"],
  ["Real-Time Leaderboard", "React, Node.js, Socket.io", "https://github.com/AdhisreePaul/leaderboard"],
  ["3D Solar System", "Three.js interactive visualization", "https://github.com/AdhisreePaul/Solar_System"],
  ["Wallet Credit Scoring", "Python scoring and visualization", "https://github.com/AdhisreePaul/wallet"]
];

const commands = [
  { label: "View projects", detail: "Jump to featured case studies", target: "#projects" },
  { label: "Open experience", detail: "See internship and engineering timeline", target: "#experience" },
  { label: "Browse skills", detail: "Technical capabilities by evidence", target: "#skills" },
  { label: "Contact Adhisree", detail: "Email, LinkedIn, GitHub, resume", target: "#contact" },
  { label: "Download resume", detail: "Open the current PDF resume", target: "assets/Adhisree_Paul_Resume.pdf", external: true },
  { label: "Open GitHub", detail: "github.com/AdhisreePaul", target: "https://github.com/AdhisreePaul", external: true },
  { label: "Open LinkedIn", detail: "linkedin.com/in/adhisree-paul", target: "https://www.linkedin.com/in/adhisree-paul/", external: true }
];

const caseGrid = document.querySelector("#case-grid");
const filterButtons = document.querySelectorAll("[data-filter]");
const otherContainer = document.querySelector("#other-projects");

function renderProjects(filter = "all") {
  const visible = featuredProjects.filter((project) => filter === "all" || project.category.includes(filter));
  caseGrid.innerHTML = visible
    .map(
      (project) => `
        <article class="case-card">
          <span class="project-kicker">${project.type}</span>
          <h3>${project.title}</h3>
          <p>${project.problem}</p>
          <dl>
            <div>
              <dt>Approach</dt>
              <dd>${project.approach}</dd>
            </div>
            <div>
              <dt>Engineering decision</dt>
              <dd>${project.decision}</dd>
            </div>
            <div>
              <dt>Evidence</dt>
              <dd>${project.result}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>${project.status}</dd>
            </div>
          </dl>
          <div class="tag-row">
            ${project.tech.map((tag) => `<span>${tag}</span>`).join("")}
          </div>
          <div class="project-links">
            ${project.source ? `<a href="${project.source}" target="_blank" rel="noreferrer">Source</a>` : ""}
            ${project.demo ? `<a href="${project.demo}" target="_blank" rel="noreferrer">Live demo</a>` : ""}
          </div>
        </article>
      `
    )
    .join("");
}

function renderOtherProjects() {
  otherContainer.className = "other-list";
  otherContainer.innerHTML = otherProjects
    .map(([name, detail, link]) => `<a href="${link}" target="_blank" rel="noreferrer">${name} / ${detail}</a>`)
    .join("");
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    renderProjects(button.dataset.filter);
  });
});

const overlay = document.querySelector("[data-command-overlay]");
const input = document.querySelector("#command-input");
const list = document.querySelector("#command-list");
const openButtons = document.querySelectorAll("[data-open-command]");
const closeButton = document.querySelector("[data-close-command]");

function renderCommands(query = "") {
  const normalized = query.trim().toLowerCase();
  const filtered = commands.filter((command) => {
    return (
      command.label.toLowerCase().includes(normalized) ||
      command.detail.toLowerCase().includes(normalized)
    );
  });
  list.innerHTML = filtered
    .map(
      (command) => `
        <button class="command-item" type="button" data-target="${command.target}" data-external="${Boolean(command.external)}">
          <strong>${command.label}</strong>
          <small>${command.detail}</small>
        </button>
      `
    )
    .join("");
}

function openCommandPalette() {
  overlay.hidden = false;
  renderCommands();
  requestAnimationFrame(() => input.focus());
}

function closeCommandPalette() {
  overlay.hidden = true;
}

openButtons.forEach((button) => button.addEventListener("click", openCommandPalette));
closeButton.addEventListener("click", closeCommandPalette);
input.addEventListener("input", () => renderCommands(input.value));

list.addEventListener("click", (event) => {
  const button = event.target.closest("[data-target]");
  if (!button) return;
  const target = button.dataset.target;
  closeCommandPalette();
  if (button.dataset.external === "true") {
    window.open(target, "_blank", "noreferrer");
    return;
  }
  document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
});

document.addEventListener("keydown", (event) => {
  const isCommand = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
  if (isCommand) {
    event.preventDefault();
    openCommandPalette();
  }
  if (event.key === "Escape" && !overlay.hidden) {
    closeCommandPalette();
  }
});

overlay.addEventListener("click", (event) => {
  if (event.target === overlay) closeCommandPalette();
});

renderProjects();
renderOtherProjects();
