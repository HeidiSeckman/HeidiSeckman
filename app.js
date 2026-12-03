const hubPlatforms = [
  {
    id: "lex-social",
    name: "LeX Social",
    category: "lex",
    status: "Live",
    logo: "assets/lex-social-logo.png",
    description: "Connect with friends, share updates, customize your profile, and explore your community.",
    chips: ["Social Feed", "Profiles", "Real-Time"],
    highlights: [
      "Custom user profiles, feeds, and social discovery",
      "Seamlessly paired with LeX Messenger",
      "Hosted live on Render"
    ],
    theme: "lex-theme",
    buttonText: "Open LeX Social",
    url: "www.lexsocial.space"
  },
  {
    id: "lex-messenger",
    name: "LeX Messenger",
    category: "lex",
    status: "Live",
    logo: "assets/lex-messenger-logo.png",
    description: "Fast, private direct messaging built exclusively for the LeX Social ecosystem.",
    chips: ["Instant DMs", "LeX Sync", "Private"],
    highlights: [
      "Dedicated direct messaging companion for LeX Social",
      "Real-time message delivery and clean dark interface",
      "Hosted live on Render"
    ],
    theme: "lex-theme",
    buttonText: "Launch Messenger",
    url: "messenger.lexsocial.space"
  },
  {
    id: "down4",
    name: "Down4",
    category: "meetup",
    status: "18+ Live",
    logo: "assets/down4-logo.png",
    description: "Spontaneous local meetups, live vibe boards, and instant 3-slot chats without endless swiping.",
    chips: ["Skip The Swipe", "Vibe Board", "3-Slot Chats"],
    highlights: [
      "Live Down4 Board for spontaneous local plans",
      "Mutual vibe matching & 5-tag profile builder",
      "Focused 3-slot real-time chats with built-in safety tools"
    ],
    theme: "down4-theme",
    buttonText: "Open Down4",
    url: "https://down4-app.onrender.com"
  },
  {
    id: "pennynibblers",
    name: "PennyNibblers",
    category: "budget",
    status: "Live • 100% Free",
    logo: "assets/pennynibblers-logo.png",
    description: "Real-time local shelf prices, direct item links, and budget-locked family meal plans across 8 major stores.",
    chips: ["Live Prices", "Budget-Locked", "Meal Plans"],
    highlights: [
      "Live local shelf pricing and direct product links across major grocery chains",
      "Strict budget lock with optional 7% register tax cushion for cash shoppers",
      "Fresh rotating family dinner plans tailored to household size and diet"
    ],
    theme: "penny-theme",
    buttonText: "Open PennyNibblers",
    url: "https://pennynibblers.onrender.com"
  },
  {
    id: "breadcrumb",
    name: "Breadcrumb",
    category: "safety",
    status: "Confidential • 2027",
    logo: "assets/breadcrumb-logo.png",
    description: "Next-generation family and child safety technology engineered for everyday accessibility. Technical architecture kept strictly confidential ahead of release.",
    chips: ["Confidential R&D", "Zero-Subscription", "2027 Launch"],
    highlights: [
      "Proprietary mobile safety system currently in closed development",
      "Built to keep life-saving protection accessible with zero monthly fees",
      "Full reveal scheduled following patent filing and controlled testing"
    ],
    theme: "breadcrumb-theme",
    buttonText: "Coming 2027",
    url: "#confidential"
  }
];
function formatTargetUrl(rawUrl) {
  if (rawUrl === "#confidential") return "#confidential";
  return rawUrl.startsWith("http") ? rawUrl : "https://" + rawUrl;
}

function renderHubCards(filter = "all") {
  const grid = document.getElementById("platform-grid");
  if (!grid) return;

  const filtered = filter === "all"
    ? hubPlatforms
    : hubPlatforms.filter((item) => item.category === filter);

  grid.innerHTML = filtered.map((app) => {
    const chipsHtml = app.chips.map((c) => '<span class="chip">' + c + '</span>').join("");
    const isLocked = app.url === "#confidential";
    const actionBtn = isLocked
      ? '<button class="btn-primary" data-app-id="' + app.id + '">' + app.buttonText + '</button>'
      : '<a class="btn-primary" href="' + formatTargetUrl(app.url) + '" target="_blank" rel="noopener noreferrer">' + app.buttonText + '</a>';

    return '<article class="app-card ' + app.theme + '">' +
      '<div class="card-top">' +
        '<div class="app-logo"><img src="' + app.logo + '" alt="' + app.name + ' Logo" /></div>' +
        '<span class="status-badge">' + app.status + '</span>' +
      '</div>' +
      '<h2>' + app.name + '</h2>' +
      '<p>' + app.description + '</p>' +
      '<div class="feature-chips">' + chipsHtml + '</div>' +
      '<div class="card-actions">' +
        actionBtn +
        '<button class="btn-secondary" data-app-id="' + app.id + '">Details</button>' +
      '</div>' +
    '</article>';
  }).join("");
}

function openAppModal(appId) {
  const app = hubPlatforms.find((item) => item.id === appId);
  const modal = document.getElementById("app-modal");
  const content = document.getElementById("modal-content");
  if (!app || !modal || !content) return;

  const listHtml = app.highlights.map((h) => '<li>' + h + '</li>').join("");
  const isLocked = app.url === "#confidential";
  const modalAction = isLocked
    ? '<button class="btn-primary ' + app.theme + '" id="close-modal-primary">' + app.buttonText + '</button>'
    : '<a class="btn-primary ' + app.theme + '" href="' + formatTargetUrl(app.url) + '" target="_blank" rel="noopener noreferrer">' + app.buttonText + '</a>';

  content.innerHTML =
    '<div class="modal-header">' +
      '<img src="' + app.logo + '" alt="' + app.name + '" />' +
      '<div><span class="status-badge">' + app.status + '</span><h2 style="margin-top:6px;">' + app.name + '</h2></div>' +
    '</div>' +
    '<p style="color:#9aa4b6;font-size:0.95rem;line-height:1.5;">' + app.description + '</p>' +
    '<ul class="modal-list">' + listHtml + '</ul>' +
    '<div class="card-actions">' +
      modalAction +
      '<button class="btn-secondary" id="close-modal-btn">Close</button>' +
    '</div>';

  modal.classList.add("open");
}

document.addEventListener("DOMContentLoaded", () => {
  renderHubCards("all");

  document.getElementById("filter-bar")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderHubCards(btn.dataset.filter);
  });

  document.getElementById("platform-grid")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-app-id]");
    if (btn) openAppModal(btn.dataset.appId);
  });

  document.getElementById("app-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "app-modal" || e.target.id === "close-modal-btn" || e.target.id === "close-modal-primary") {
      e.currentTarget.classList.remove("open");
    }
  });
});
