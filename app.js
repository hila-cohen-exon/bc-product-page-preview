let currentOutboundLabel = "amazon.com/dp/B0DCBT53WD";

const STORES = {
  amazon: {
    name: "Amazon",
    viaLabel: "via Amazon",
    ctaLabel: "View on Amazon",
    secureLabel: "Secure redirect to amazon.com",
    midTrust: "Prime shipping available · One-time purchase · 30-day returns",
    finalTrust: "Prime shipping available · One-time purchase · 30-day Amazon returns",
    guaranteeDays: "30",
    footerCopy:
      "As an Amazon Associate, Best Choice earns from qualifying purchases. Copyright © 2026 by bestchoice.com",
    footerDisclaimer:
      "CERTAIN CONTENT THAT APPEARS ON THIS SITE COMES FROM AMAZON. THIS CONTENT IS PROVIDED ‘AS IS’ AND IS SUBJECT TO CHANGE OR REMOVAL AT ANY TIME.",
    logoHtml: document.getElementById("heroStoreLogo").innerHTML,
  },
  target: {
    name: "Target",
    viaLabel: "via Target",
    ctaLabel: "View on Target",
    secureLabel: "Secure redirect to target.com",
    midTrust: "Free shipping over $35 · Drive Up & Pickup · 90-day returns",
    finalTrust: "Target Circle perks · Free 90-day returns · Fast pickup or delivery",
    guaranteeDays: "90",
    footerCopy:
      "Target and the Target logo are trademarks of Target. Copyright © 2026 by bestchoice.com",
    footerDisclaimer: "",
    logoHtml: `<svg class="target-wordmark" width="86" height="25" viewBox="0 0 86 25" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M8.32274 17.4555C5.56716 17.4555 3.33091 15.2228 3.33091 12.4668C3.33091 9.70574 5.56716 7.47467 8.32274 7.47467C11.0807 7.47467 13.3142 9.70574 13.3142 12.4668C13.3142 15.2228 11.0807 17.4555 8.32274 17.4555ZM8.32274 4.98209C4.19179 4.98209 0.841919 8.33281 0.841919 12.4668C0.841919 16.5976 4.19179 19.9472 8.32274 19.9472C12.4555 19.9472 15.8106 16.5976 15.8106 12.4668C15.8106 8.33281 12.4555 4.98209 8.32274 4.98209Z" fill="#CC0000"/>
      <path d="M8.32276 9.90195C6.90677 9.90195 5.75946 11.0465 5.75946 12.4668C5.75946 13.8824 6.90673 15.0303 8.32276 15.0303C9.7401 15.0303 10.8899 13.8823 10.8899 12.4668C10.8899 11.0465 9.7401 9.90195 8.32276 9.90195Z" fill="#CC0000"/>
      <path d="M21.6149 8.60822H17.9485V6.34555H27.9717V8.60822H24.3052V18.5802H21.6149V8.60822Z" fill="#CC0000"/>
      <path d="M26.8068 18.5802H29.5299L30.4902 15.855H35.0652L35.9908 18.5802H38.7832L34.2082 6.34555H31.4502L26.8068 18.5802ZM32.7864 9.36021H32.8201L34.3615 13.8503H31.1939L32.7864 9.36021Z" fill="#CC0000"/>
      <path d="M39.8441 18.58H42.5356V13.7996H45.2241C46.579 13.7996 47.0749 14.3646 47.2629 15.6491C47.4016 16.6261 47.3667 17.8086 47.6926 18.5802H50.3812C49.902 17.8951 49.9197 16.4539 49.8676 15.6831C49.7815 14.4476 49.4061 13.164 48.0857 12.8216V12.7878C49.441 12.2398 50.023 11.1616 50.023 9.72033C50.023 7.87121 48.634 6.3461 46.4415 6.3461H39.8443L39.8441 18.58ZM42.5356 8.43585H45.4833C46.6808 8.43585 47.3324 8.95013 47.3324 10.1311C47.3324 11.3642 46.6808 11.8792 45.4833 11.8792H42.5356V8.43585Z" fill="#CC0000"/>
      <path d="M60.7133 17.1913C59.77 18.4096 58.5385 18.8738 57.3556 18.8738C53.5697 18.8738 51.3416 16.042 51.3416 12.5121C51.3416 8.8814 53.5695 6.05547 57.3556 6.05547C59.8565 6.05547 62.2219 7.59743 62.5139 10.3709H59.9424C59.6334 9.01598 58.6227 8.31608 57.3556 8.31608C54.9394 8.31608 54.03 10.3709 54.03 12.5121C54.03 14.5522 54.9394 16.6074 57.3556 16.6074C59.1038 16.6074 60.1126 15.6656 60.2676 13.9683H57.5617V11.9658H62.7008V18.5799H60.9861L60.7133 17.1913Z" fill="#CC0000"/>
      <path d="M64.5346 6.34555H73.6812V8.60822H67.2244V11.2286H73.1516V13.3209H67.2244V16.3175H73.8199V18.5802H64.5346V6.34555Z" fill="#CC0000"/>
      <path d="M78.6861 8.60822H75.0195V6.34555H85.044V8.60822H81.3755V18.5802H78.6861V8.60822Z" fill="#CC0000"/>
    </svg>`,
  },
};

function setOutboundTarget(data) {
  const url = data.outboundUrl || `https://www.amazon.com/dp/${data.asin}`;
  currentOutboundLabel = data.outboundLabel || `amazon.com/dp/${data.asin}`;
  document.querySelectorAll(".js-out").forEach((el) => {
    el.href = url;
    el.target = "_blank";
    el.rel = "noopener noreferrer sponsored";
  });
}

setOutboundTarget({ asin: "B0DCBT53WD" });

// Mockup instrumentation: show toast on CTA click unless "Follow merchant links" is checked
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
    toast.textContent = `CTA clicked (${link.dataset.loc}) → ${currentOutboundLabel}`;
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

// Product switcher (captures initial BakBlade DOM so there's no duplicate data)
const sections = document.querySelectorAll("main > section.section");
const heroImg = document.querySelector(".hero-media img");
const heroTitle = document.querySelector(".hero-card h1");
const heroCopy = document.querySelector(".hero-copy");
const stickyThumb = document.querySelector(".sticky-thumb");
const stickyStrong = document.querySelector(".sticky-copy strong");
const stickySpan = document.querySelector(".sticky-copy span");

function snapshotCurrentProduct() {
  const s0 = sections[0];
  const s1 = sections[1];
  const s2 = sections[2];
  const s3 = sections[3];
  const s4 = sections[4];
  const s5 = sections[5];
  const s6 = sections[6];
  const s7 = sections[7];

  return {
    store: "amazon",
    asin: "B0DCBT53WD",
    docTitle: document.title,
    image: heroImg.src,
    imageAlt: heroImg.alt,
    h1: heroTitle.textContent,
    heroCopy: heroCopy.textContent,
    stickyTitle: stickyStrong.textContent,
    stickySubtitle: stickySpan.textContent,
    problem: {
      eyebrow: s0.querySelector(".editorial-main .eyebrow").textContent,
      h2Html: s0.querySelector(".editorial-main h2").innerHTML,
      paragraphs: [...s0.querySelectorAll(".editorial-main p:not(.eyebrow)")].map((p) => p.textContent),
      stats: [...s0.querySelectorAll(".stat-pill")].map((pill) => [
        pill.querySelector("strong").textContent,
        pill.querySelector("span").textContent,
      ]),
    },
    glance: {
      h2: s1.querySelector("h2").textContent,
      cards: [...s1.querySelectorAll(".take-card p")].map((p) => p.textContent),
    },
    reasons: {
      eyebrow: s2.querySelector(".eyebrow").textContent,
      h2: s2.querySelector("h2").textContent,
      items: [...s2.querySelectorAll(".reasons-list li")].map((li) => [
        li.querySelector("h3").textContent,
        li.querySelector("p").textContent,
      ]),
    },
    features: {
      eyebrow: s3.querySelector(".eyebrow").textContent,
      h2: s3.querySelector("h2").textContent,
      items: [...s3.querySelectorAll(".feature-card")].map((card) => [
        card.querySelector(".feature-tag").textContent,
        card.querySelector("h3").textContent,
        card.querySelector("p").textContent,
      ]),
    },
    pros: [...s4.querySelectorAll(".pc-card-pros .pc-list li")].map((li) => li.textContent),
    cons: [...s4.querySelectorAll(".pc-card-cons .pc-list li")].map((li) => li.textContent),
    faq: {
      h2: s5.querySelector("h2").textContent,
      items: [...s5.querySelectorAll(".faq-list details")].map((d) => [
        d.querySelector("summary").textContent,
        d.querySelector("p").textContent,
      ]),
    },
    guarantee: {
      h2: s6.querySelector(".guarantee-banner h2").textContent,
      p: s6.querySelector(".guarantee-banner p").textContent,
      perks: [...s6.querySelectorAll(".guarantee-perks span")].map((sp) => sp.textContent),
    },
    finalCta: {
      h2: s7.querySelector(".final-cta-card h2").textContent,
      p: s7.querySelector(".final-cta-card > p:first-of-type").textContent,
    },
  };
}

const PRODUCTS = {
  bakblade: snapshotCurrentProduct(),
  dress: {
    asin: "B00JG3FCVO",
    docTitle: "The Bandage Dress That Smooths, Sculpts, and Never Rides Up. — meilun Bandage Cocktail Dress | Best Choice",
    image: "https://m.media-amazon.com/images/I/71K500ti8xL._AC_SY879_.jpg",
    imageAlt: "meilun Bandage Bodycon Cocktail Dress in Black",
    h1: "The Bandage Dress That Smooths, Sculpts, and Never Rides Up.",
    heroCopy:
      "Our top pick for nights out: we chose the meilun Bandage Dress for its thick, non-sheer knit and clean V-neck—so you look put-together in one zip. Backed by Amazon’s 30-day returns.",
    stickyTitle: "meilun Bandage Cocktail Dress",
    stickySubtitle: "V-neck · Sculpting stretch fit",
    problem: {
      eyebrow: "WHY FLIMSY PARTY DRESSES DISAPPOINT",
      h2Html: "Most budget bodycon dresses twist, ride up, or <em>feel sheer under lights.</em>",
      paragraphs: [
        "You want a cocktail dress that holds its shape and flatters your silhouette from dinner through the last drink—not thin jersey that clings awkwardly or creases in the car.",
        "No constant tugging at the hem. No fussy layers or flimsy straps. Just structured, heavyweight bandage knit that smooths and contours in one zip.",
      ],
      stats: [
        ["Heavyweight", "Thick bandage knit smooths lines without feeling stiff"],
        ["V-Neck Cut", "Clean sleeveless neckline dresses up fast with heels or a blazer"],
        ["All-Season", "Works for date nights, cocktail parties, weddings, and dinners"],
      ],
    },
    glance: {
      h2: "Is the meilun Bandage Dress right for your plans?",
      cards: [
        "Women heading to cocktail parties, date nights, or formal dinners who want a sleek, contoured silhouette without complicated styling.",
        "Its thick, curve-hugging bandage knit holds its shape all evening while the tailored V-neckline frames your shoulders cleanly.",
        "Unlike thin knit bodycon dresses that show every seam, heavyweight bandage fabric sculpts and supports with a subtle satin sheen.",
        "Throw it on with strappy heels and minimal gold jewelry for a five-minute evening outfit, or layer a crisp blazer over it for dinner.",
      ],
    },
    reasons: {
      eyebrow: "WHY BUYERS LOVE THIS DRESS",
      h2: "Five reasons this cocktail dress earns a permanent spot in your closet.",
      items: [
        [
          "Curve-sculpting stretch holds its shape",
          "Thick, structured bandage fabric smooths your silhouette naturally instead of sagging or riding up as you move.",
        ],
        [
          "Flattering V-neckline front and back",
          "Clean sleeveless lines elongate your neckline and pair effortlessly with statement earrings or delicate layered necklaces.",
        ],
        [
          "Opaque finish with zero see-through worry",
          "Heavyweight 95% polyester, 5% spandex knit gives full coverage under restaurant lighting and flash photos.",
        ],
        [
          "Hidden zipper for a sleek, tailored look",
          "Smooth back zipper closure creates an uninterrupted finish from waist to hem without bulky seams.",
        ],
        [
          "30-day Amazon returns guarantee",
          "Try it on at home with your shoes and accessories. If the fit isn’t quite right, return it within 30 days through Amazon.",
        ],
      ],
    },
    features: {
      eyebrow: "DESIGNED FOR NIGHTS OUT",
      h2: "Three details that make getting dressed effortless.",
      items: [
        [
          "SCULPTING KNIT",
          "Heavyweight Bandage Stretch",
          "Dense, supportive weave contours to your waist and hips while staying comfortable enough to sit, dine, and dance in.",
        ],
        [
          "CLEAN SILHOUETTE",
          "Sleeveless V-Neck & Mini Hem",
          "Balanced above-the-knee length keeps the look polished for cocktail events, weddings, birthdays, and date nights.",
        ],
        [
          "EASY STYLING",
          "One-Zip Evening Ready",
          "Skip complicated wraps or pins—one smooth zipper and minimal accessories take you straight out the door.",
        ],
      ],
    },
    pros: [
      "Heavyweight bandage fabric provides a thick, smoothing, non-sheer fit.",
      "Contoured bodycon cut flatters curves without constant adjusting.",
      "Versatile mini length transitions easily from date night to cocktail parties.",
      "Clean sleeveless V-neckline pairs effortlessly with jackets or heels.",
    ],
    cons: [
      "Compression-style fit means checking the brand’s size chart closely before ordering.",
      "Hand wash recommended to preserve the structured bandage stretch.",
    ],
    faq: {
      h2: "Everything you need to know before ordering.",
      items: [
        [
          "How should I pick my size?",
          "Bandage dresses are cut for a snug, sculpted fit. Check the seller’s size chart in the listing rather than guessing your usual size.",
        ],
        [
          "Is the fabric thick enough not to be see-through?",
          "Yes — it’s made from a dense, heavyweight bandage knit (95% polyester, 5% spandex) designed for solid coverage and structure.",
        ],
        [
          "What occasions does this dress work best for?",
          "It’s a go-to for date nights, cocktail parties, birthdays, wedding receptions, holiday dinners, and nights out.",
        ],
        [
          "How should I wash and care for it?",
          "Hand wash cold and lay flat or hang to dry so the heavy bandage knit keeps its elasticity and shape.",
        ],
        [
          "What if the fit isn’t right when it arrives?",
          "Orders fulfilled through Amazon include a 30-day return window so you can try it on at home risk-free.",
        ],
      ],
    },
    guarantee: {
      h2: "Try it on at home for 30 days — risk-free through Amazon.",
      p: "Check the fit with your favorite heels in your own mirror. If it’s not the exact silhouette you want, return it within 30 days through Amazon.",
      perks: ["Sculpting bandage knit", "·", "Sleek V-neckline", "·", "30-day Amazon returns"],
    },
    finalCta: {
      h2: "Ready for an effortless date-night staple?",
      p: "See available colors, size chart details, and Prime delivery options for the meilun Bandage Cocktail Dress on Amazon.",
    },
  },
  target: {
    store: "target",
    outboundUrl:
      "https://www.target.com/p/archaeo-light-filtering-jigsaw-embroidery-linen-blend-curtain-panel/-/A-54325412?preselect=91940937",
    outboundLabel: "target.com/p/-/A-54325412",
    docTitle:
      "Soften Harsh Morning Glare — Without Making Your Room Feel Dark. — Archaeo Linen-Blend Curtain | Best Choice",
    image:
      "https://target.scene7.com/is/image/Target/GUEST_ca6609b9-1e6d-4ac5-a9c3-9c68077802e6",
    imageAlt: "Archaeo Light-Filtering Jigsaw Embroidery Linen-Blend Curtain Panel",
    h1: "Soften Harsh Morning Glare — Without Making Your Room Feel Dark.",
    heroCopy:
      "Our top pick for brighter living spaces: we chose this Archaeo Linen-Blend Curtain for its airy weave and subtle stitched detail—upgrading any window for under $25. Backed by Target’s 90-day returns.",
    stickyTitle: "Archaeo Linen-Blend Curtain",
    stickySubtitle: "Light-filtering · Single 52\"×84\" panel",
    problem: {
      eyebrow: "WHY CHEAP CURTAINS MISS THE MARK",
      h2Html: "Heavy blackouts cave in the room — <em>and flimsy sheers offer zero privacy.</em>",
      paragraphs: [
        "Most budget panels force a bad trade-off: thick polyester that turns sunny rooms gloomy, or paper-thin tulle that washes out in daylight and tangles at the rod.",
        "Archaeo’s linen-blend weave diffuses harsh glare into warm, natural light while subtle jigsaw embroidery gives your living room or bedroom a custom-draped finish.",
      ],
      stats: [
        ["Linen Blend", "Textured airy weave filters glare while keeping natural daylight"],
        ["Stitched Trim", "Subtle jigsaw embroidery adds warmth without busy patterns"],
        ["Under $25", "Single-panel pricing makes refreshing a window easy on any budget"],
      ],
    },
    glance: {
      h2: "Is the Archaeo Linen-Blend Curtain right for your room?",
      cards: [
        "Renters and homeowners refreshing living rooms, bedrooms, or dining spaces who want softer daylight and daytime privacy.",
        "Combines a natural-looking linen blend with tonal jigsaw embroidery so windows feel finished even when drawn open.",
        "Built-in rod pocket fits standard curtain rods up to 1.5 inches wide—just slide it on without buying extra rings.",
        "Available in neutral white and earthy tones that layer cleanly over blinds or pair effortlessly with wood and brass hardware.",
      ],
    },
    reasons: {
      eyebrow: "WHY BUYERS LOVE THIS TARGET FIND",
      h2: "Five reasons this curtain panel is a favorite under $25.",
      items: [
        [
          "Diffuses harsh sunlight into warm daylight",
          "Light-filtering weave takes the sting out of direct sun and screen glare without turning the room dark.",
        ],
        [
          "Custom-looking jigsaw embroidery",
          "Tonal stitched detailing adds tactile farmhouse texture that looks far more expensive than its $21 price tag.",
        ],
        [
          "Slides straight onto standard rods",
          "The sewn-in rod pocket accommodates rods up to 1.5 inches in diameter—no clips, hooks, or hardware upgrades needed.",
        ],
        [
          "Machine washable & low-maintenance",
          "Linen-cotton-poly blend holds its drape wash after wash instead of shrinking or losing structure.",
        ],
        [
          "90-day Target returns guarantee",
          "Hold it up against your wall paint and daylight at home. If the tone or length isn’t right, return it within 90 days to Target.",
        ],
      ],
    },
    features: {
      eyebrow: "DESIGNED FOR EASY ROOM REFRESHES",
      h2: "Three details that elevate any window in ten minutes.",
      items: [
        [
          "AIRY TEXTURE",
          "Light-Filtering Linen Blend",
          "Breathable weave softens bright afternoon sun while preserving the open, airy feel of your space.",
        ],
        [
          "TAILORED FINISH",
          "Jigsaw Stitch Accent",
          "Clean geometric stitching along the drape gives plain neutral walls subtle architectural interest.",
        ],
        [
          "NO-FUSS HANGING",
          "1.5-Inch Rod Pocket",
          "Simple top pocket glides onto existing curtain rods cleanly so one person can hang a pair in minutes.",
        ],
      ],
    },
    pros: [
      "Light-filtering linen blend softens glare while keeping rooms bright.",
      "Subtle jigsaw embroidery adds boutique texture for ~$20.99 per panel.",
      "Easy rod-pocket top fits standard curtain rods up to 1.5 inches.",
      "4.75-star average across 135+ verified Target shopper reviews.",
    ],
    cons: [
      "Sold as a single panel—order two panels per standard window.",
      "Light-filtering weave won’t block streetlamps at night like blackout panels.",
    ],
    faq: {
      h2: "Everything you need to know before ordering.",
      items: [
        [
          "Does one order include one panel or a pair?",
          "Each package includes one single curtain panel, so measure your window width and order two panels if you want a full pair.",
        ],
        [
          "Will it fit my existing curtain rod?",
          "Yes — the sewn-in rod pocket fits standard decorative or tension rods up to 1.5 inches in diameter.",
        ],
        [
          "How sheer is the fabric during the day and night?",
          "It’s a semi-sheer, light-filtering linen blend: great for daytime privacy and glare reduction, while letting soft daylight through.",
        ],
        [
          "How should I clean it?",
          "Machine wash cold on a gentle cycle and tumble dry low or hang to dry—light steaming smooths out packaging folds quickly.",
        ],
        [
          "What if the color doesn’t match my room?",
          "Target offers free 90-day returns in-store or by mail, making it easy to test the shade against your furniture and daylight.",
        ],
      ],
    },
    guarantee: {
      h2: "Try it in your own daylight for 90 days — risk-free at Target.",
      p: "Hang it up and see how it softens your room from morning sun to evening lamps. If it’s not the right fit, Target gives you 90 days for easy returns.",
      perks: ["Light-filtering linen blend", "·", "Fits 1.5\" rods", "·", "90-day Target returns"],
    },
    finalCta: {
      h2: "Ready for brighter, softer windows under $25?",
      p: "Check current stock, colors, and Drive Up or shipping options for the Archaeo Linen-Blend Curtain Panel on Target.",
    },
  },
};

function applyProduct(key) {
  const data = PRODUCTS[key] || PRODUCTS.bakblade;
  const store = STORES[data.store || "amazon"];
  setOutboundTarget(data);
  document.title = data.docTitle;
  heroImg.src = data.image;
  heroImg.alt = data.imageAlt;
  heroTitle.textContent = data.h1;
  heroCopy.textContent = data.heroCopy;
  stickyThumb.src = data.image;
  stickyStrong.textContent = data.stickyTitle;
  stickySpan.textContent = data.stickySubtitle;

  const heroStore = document.getElementById("heroStore");
  if (heroStore) heroStore.setAttribute("aria-label", `Available on ${store.name}`);
  const heroStoreLogo = document.getElementById("heroStoreLogo");
  if (heroStoreLogo) heroStoreLogo.innerHTML = store.logoHtml;

  document.querySelector(".via-amazon").textContent = store.viaLabel;
  document.querySelectorAll(".cta-pill.js-out span:first-child").forEach((el) => {
    el.textContent = store.ctaLabel;
  });
  document.querySelector(".hero-secure span").textContent = store.secureLabel;
  document.querySelector(".mid-cta-wrap .trust-micro").textContent = store.midTrust;
  document.querySelector(".final-cta-card .trust-micro").textContent = store.finalTrust;
  document.querySelector(".guarantee-banner .badge-30").textContent = store.guaranteeDays;

  const footerCopy = document.querySelector(".bc-footer-copy");
  if (footerCopy) footerCopy.textContent = store.footerCopy;
  const footerDisclaimer = document.querySelector(".bc-footer-disclaimer");
  if (footerDisclaimer) {
    footerDisclaimer.textContent = store.footerDisclaimer;
    footerDisclaimer.style.display = store.footerDisclaimer ? "" : "none";
  }

  const s0 = sections[0];
  s0.querySelector(".editorial-main .eyebrow").textContent = data.problem.eyebrow;
  s0.querySelector(".editorial-main h2").innerHTML = data.problem.h2Html;
  const paras = s0.querySelectorAll(".editorial-main p:not(.eyebrow)");
  data.problem.paragraphs.forEach((txt, i) => {
    if (paras[i]) paras[i].textContent = txt;
  });
  const pills = s0.querySelectorAll(".stat-pill");
  data.problem.stats.forEach(([strong, span], i) => {
    if (!pills[i]) return;
    pills[i].querySelector("strong").textContent = strong;
    pills[i].querySelector("span").textContent = span;
  });

  const s1 = sections[1];
  s1.querySelector("h2").textContent = data.glance.h2;
  s1.querySelectorAll(".take-card p").forEach((p, i) => {
    if (data.glance.cards[i]) p.textContent = data.glance.cards[i];
  });

  const s2 = sections[2];
  s2.querySelector(".eyebrow").textContent = data.reasons.eyebrow;
  s2.querySelector("h2").textContent = data.reasons.h2;
  const reasonLis = s2.querySelectorAll(".reasons-list li");
  data.reasons.items.forEach(([h3, p], i) => {
    if (!reasonLis[i]) return;
    reasonLis[i].querySelector("h3").textContent = h3;
    reasonLis[i].querySelector("p").textContent = p;
  });

  const s3 = sections[3];
  s3.querySelector(".eyebrow").textContent = data.features.eyebrow;
  s3.querySelector("h2").textContent = data.features.h2;
  const featureCards = s3.querySelectorAll(".feature-card");
  data.features.items.forEach(([tag, h3, p], i) => {
    if (!featureCards[i]) return;
    featureCards[i].querySelector(".feature-tag").textContent = tag;
    featureCards[i].querySelector("h3").textContent = h3;
    featureCards[i].querySelector("p").textContent = p;
  });

  const s4 = sections[4];
  const fillList = (ul, items) => {
    ul.replaceChildren(
      ...items.map((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        return li;
      })
    );
  };
  fillList(s4.querySelector(".pc-card-pros .pc-list"), data.pros);
  fillList(s4.querySelector(".pc-card-cons .pc-list"), data.cons);

  const s5 = sections[5];
  s5.querySelector("h2").textContent = data.faq.h2;
  const faqList = s5.querySelector(".faq-list");
  faqList.replaceChildren(
    ...data.faq.items.map(([q, a], i) => {
      const details = document.createElement("details");
      if (i === 0) details.open = true;
      const summary = document.createElement("summary");
      summary.textContent = q;
      const p = document.createElement("p");
      p.textContent = a;
      details.append(summary, p);
      return details;
    })
  );

  const s6 = sections[6];
  s6.querySelector(".guarantee-banner h2").textContent = data.guarantee.h2;
  s6.querySelector(".guarantee-banner p").textContent = data.guarantee.p;
  s6.querySelector(".guarantee-perks").replaceChildren(
    ...data.guarantee.perks.map((txt) => {
      const sp = document.createElement("span");
      sp.textContent = txt;
      return sp;
    })
  );

  const s7 = sections[7];
  s7.querySelector(".final-cta-card h2").textContent = data.finalCta.h2;
  s7.querySelector(".final-cta-card > p:first-of-type").textContent = data.finalCta.p;
}

function selectProductButton(key) {
  document.querySelectorAll("#protoProducts .proto-btn").forEach((b) => {
    b.classList.toggle("is-active", b.dataset.product === key);
  });
}

document.getElementById("protoProducts")?.addEventListener("click", (e) => {
  const btn = e.target.closest(".proto-btn");
  if (!btn) return;
  const key = btn.dataset.product;
  selectProductButton(key);
  applyProduct(key);
});

const initialProduct = new URLSearchParams(window.location.search).get("product");
if (initialProduct && PRODUCTS[initialProduct]) {
  selectProductButton(initialProduct);
  applyProduct(initialProduct);
}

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
