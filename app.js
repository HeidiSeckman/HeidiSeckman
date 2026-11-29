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
      "Hosted live at lexsocial.space"
    ],
    theme: "lex-theme",
    buttonText: "Open LeX Social",
    url: ["https://", "lexsocial", ".space/"].join("")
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
      "Hosted live at messenger.lexsocial.space"
    ],
    theme: "lex-theme",
    buttonText: "Launch Messenger",
    url: ["https://", "messenger.lexsocial", ".space/"].join("")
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
    url: ["https://", "down4-app.onrender", ".com/"].join("")
  }
];
function renderHubCards(filter = "all") {
  const grid = document.getElementById("platform-grid");
  if (!grid) return;

  const filtered = filter === "all"
    ? hubPlatforms
    : hubPlatforms.filter((item) => item.category === filter);

  grid.innerHTML = filtered.map((app) => {
    const isExternal = app.url.startsWith("http");
    const targetAttr = isExternal ? 'target="_blank" rel="noopener noreferrer"' : "";
    const chipsHtml = app.chips.map((c) => '<span class="chip">' + c + '</span>').join("");

    return '<article class="app-card ' + app.theme + '">' +
      '<div class="card-top">' +
        '<div class="app-logo"><img src="' + app.logo + '" alt="' + app.name + ' Logo" /></div>' +
        '<span class="status-badge">' + app.status + '</span>' +
      '</div>' +
      '<h2>' + app.name + '</h2>' +
      '<p>' + app.description + '</p>' +
      '<div class="feature-chips">' + chipsHtml + '</div>' +
      '<div class="card-actions">' +
        '<a class="btn-primary" href="' + app.url + '" ' + targetAttr + '>' + app.buttonText + '</a>' +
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

  const isExternal = app.url.startsWith("http");
  const targetAttr = isExternal ? 'target="_blank" rel="noopener noreferrer"' : "";
  const listHtml = app.highlights.map((h) => '<li>' + h + '</li>').join("");

  content.innerHTML =
    '<div class="modal-header">' +
      '<img src="' + app.logo + '" alt="' + app.name + '" />' +
      '<div><span class="status-badge">' + app.status + '</span><h2 style="margin-top:6px;">' + app.name + '</h2></div>' +
    '</div>' +
    '<p style="color:#9aa4b6;font-size:0.95rem;line-height:1.5;">' + app.description + '</p>' +
    '<ul class="modal-list">' + listHtml + '</ul>' +
    '<div class="card-actions">' +
      '<a class="btn-primary ' + app.theme + '" href="' + app.url + '" ' + targetAttr + '>' + app.buttonText + '</a>' +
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
    if (e.target.id === "app-modal" || e.target.id === "close-modal-btn") {
      e.currentTarget.classList.remove("open");
    }
  });
});
