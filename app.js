const hubPlatforms = [
  {
    name: "LeX Social",
    tag: "Social Network",
    logo: "assets/lex-social-logo.png",
    description: "Connect with friends, share updates, customize your profile, and explore your community.",
    theme: "lex-theme",
    buttonText: "Open LeX Social",
    url: ["https://", "lexsocial", ".space"].join("")
  },
  {
    name: "LeX Messenger",
    tag: "Real-Time Messaging",
    logo: "assets/lex-messenger-logo.png",
    description: "Fast, private direct messaging built exclusively for the LeX Social ecosystem.",
    theme: "lex-theme",
    buttonText: "Launch Messenger",
    url: ["https://", "lexsocial", ".space"].join("")
  },
  {
    name: "Down4",
    tag: "18+ Skip The Swipe",
    logo: "assets/down4-logo.png",
    description: "Spontaneous local meetups, live vibe boards, and instant 3-slot chats without endless swiping.",
    theme: "down4-theme",
    buttonText: "Open Down4",
    url: "#down4"
  }
];

function renderHubCards() {
  const grid = document.getElementById("platform-grid");
  if (!grid) return;

  grid.innerHTML = hubPlatforms.map((app) => {
    const isExternal = app.url.startsWith("http");
    const targetAttr = isExternal ? 'target="_blank" rel="noopener noreferrer"' : "";

    return `
      <article class="platform-card ${app.theme}">
        <div class="logo-frame">
          <img src="${app.logo}" alt="${app.name} Logo" loading="lazy" />
        </div>
        <div class="card-tag">${app.tag}</div>
        <h2>${app.name}</h2>
        <p>${app.description}</p>
        <a class="launch-btn" href="${app.url}" ${targetAttr}>
          ${app.buttonText}
        </a>
      </article>
    `;
  }).join("");
}

document.addEventListener("DOMContentLoaded", renderHubCards);
