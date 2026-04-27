const projects = [
  {
    title: "Beyond Price",
    type: "AI / Reinforcement Learning",
    summary:
      "Sentiment-aware trading agent that integrates fine-tuned FinBERT with PPO reinforcement learning using Stable Baselines3 and Gymnasium. Backtests showed stronger risk-adjusted returns, including higher Sharpe and Sortino ratios.",
    tags: ["Python", "FinBERT", "PPO", "Stable Baselines3"],
    link: "https://github.com/AdhisreePaul"
  },
  {
    title: "ReLeaf",
    type: "Mobile / Impact Product",
    summary:
      "Gamified environmental-action tracker for students with interactive maps and a multi-signal verification pipeline using EXIF GPS, ML checks, and teacher approval to reduce fraudulent submissions.",
    tags: ["React Native", "JavaScript", "Maps", "ML Checks"],
    link: "https://github.com/AdhisreePaul"
  },
  {
    title: "AI Chatbot Platform",
    type: "Full-Stack AI Application",
    summary:
      "ChatGPT-inspired AI chatbot experience built across frontend and backend layers, integrating Google Gemini for conversational intelligence and practical user workflows.",
    tags: ["React", "Node.js", "Express", "Gemini API"],
    link: "https://github.com/AdhisreePaul/chatbotFE"
  },
  {
    title: "Multi-Tenant Blogging Platform",
    type: "Backend / SaaS Architecture",
    summary:
      "Multi-tenant platform where each tenant can manage users, themes, and blog content independently. Built to demonstrate auth, routing, data modeling, and isolated tenant workflows.",
    tags: ["Node.js", "MongoDB", "Auth", "SaaS"],
    link: "https://github.com/AdhisreePaul/tenant-blog"
  },
  {
    title: "Compound Risk Scoring Pipeline",
    type: "Data / Web3 Analytics",
    summary:
      "Reproducible pipeline that assigns 0-1000 risk scores to Compound V2/V3 wallets based on on-chain behavior, designed for transparent data processing and scoring.",
    tags: ["Python", "Web3", "Risk Scoring", "Data"],
    link: "https://github.com/AdhisreePaul/Risk-Scoring"
  },
  {
    title: "3D Solar System",
    type: "Frontend / Interactive UI",
    summary:
      "Real-time Three.js solar system visualizer with adjustable orbit speeds, visual themes, and hover interactions, focused on rendering quality and interactive controls.",
    tags: ["Three.js", "JavaScript", "3D", "UI"],
    link: "https://github.com/AdhisreePaul/Solar_System"
  }
];

const projectGrid = document.querySelector("#project-grid");

projectGrid.innerHTML = projects
  .map(
    (project) => `
      <article class="project-card">
        <span class="project-type">${project.type}</span>
        <h3>${project.title}</h3>
        <p>${project.summary}</p>
        <div class="tag-row">
          ${project.tags.map((tag) => `<span>${tag}</span>`).join("")}
        </div>
        <a href="${project.link}" target="_blank" rel="noreferrer">View project</a>
      </article>
    `
  )
  .join("");
