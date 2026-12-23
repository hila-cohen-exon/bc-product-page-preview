const AMAZON_URL = "https://www.amazon.com/dp/B0DCBT53WD";

// Wire outbound Amazon links cleanly (no backend)
document.querySelectorAll(".js-out").forEach((el) => {
  el.href = AMAZON_URL;
  el.target = "_blank";
  el.rel = "noopener noreferrer sponsored";
});

// Mockup instrumentation: show toast on CTA click unless "Follow Amazon links" is checked
let clickCount = 0;
let toastTimer;
const toast = document.getElementById("toast");

document.addEventListener("click", (e) => {
  const link = e.target.closest(".js-out");
  if (!link) return;

  clickCount += 1;
  document.getElementById("protoCount").textContent = clickCount;

  if (!document.getElementById("protoLive").checked) {
    e.preventDefault();
    toast.textContent = `CTA clicked (${link.dataset.loc}) → amazon.com/dp/B0DCBT53WD`;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }
});

// Desktop / Mobile preview switcher in the prototype toolbar
document.getElementById("protoModes").addEventListener("click", (e) => {
  const btn = e.target.closest(".proto-btn");
  if (!btn) return;
  document.querySelectorAll("#protoModes .proto-btn").forEach((b) => b.classList.remove("is-active"));
  btn.classList.add("is-active");
  document.documentElement.classList.toggle("preview-mobile", btn.dataset.mode === "mobile");
});

document.getElementById("protoHide").addEventListener("click", () => {
  document.getElementById("protoBar").classList.add("is-hidden");
});

// Hero badge priority: 1) % of sale -> 2) Limited-Time Deal -> 3) Editor's Pick
function resolveHeroBadge({ discountPercent, isLimitedTimeDeal }) {
  if (typeof discountPercent === "number" && discountPercent > 0) {
    return { label: `${Math.round(discountPercent)}% Off`, tone: "deal" };
  }
  if (isLimitedTimeDeal) {
    return { label: "Limited-Time Deal", tone: "deal" };
  }
  return { label: "Editor's Pick", tone: "pick" };
}

const heroBadgeEl = document.getElementById("heroBadge");
const BADGE_PRESETS = {
  sale: { discountPercent: 20, isLimitedTimeDeal: true },
  deal: { discountPercent: null, isLimitedTimeDeal: true },
  pick: { discountPercent: null, isLimitedTimeDeal: false },
};

function applyHeroBadge(state) {
  if (!heroBadgeEl) return;
  const resolved = resolveHeroBadge(state);
  heroBadgeEl.textContent = resolved.label;
  heroBadgeEl.classList.toggle("bc-badge-deal", resolved.tone === "deal");
  heroBadgeEl.classList.toggle("bc-badge-pick", resolved.tone === "pick");
}

applyHeroBadge(BADGE_PRESETS.sale);

document.getElementById("protoBadges")?.addEventListener("click", (e) => {
  const btn = e.target.closest(".proto-btn");
  if (!btn) return;
  document.querySelectorAll("#protoBadges .proto-btn").forEach((b) => b.classList.remove("is-active"));
  btn.classList.add("is-active");
  applyHeroBadge(BADGE_PRESETS[btn.dataset.badge] || BADGE_PRESETS.pick);
});

// Reveal sticky bottom CTA once the above-the-fold hero card scrolls out of view
const sticky = document.getElementById("stickyCta");
const heroCard = document.querySelector(".hero-card");

if (sticky && heroCard) {
  new IntersectionObserver(
    ([entry]) => {
      const hidden = entry.isIntersecting;
      sticky.classList.toggle("show", !hidden);
      sticky.setAttribute("aria-hidden", String(hidden));
    },
    { threshold: 0.1 }
  ).observe(heroCard);
}
