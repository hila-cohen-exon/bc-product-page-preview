let currentAsin = "B0DCBT53WD";

function setOutboundAsin(asin) {
  currentAsin = asin;
  const url = `https://www.amazon.com/dp/${asin}`;
  document.querySelectorAll(".js-out").forEach((el) => {
    el.href = url;
    el.target = "_blank";
    el.rel = "noopener noreferrer sponsored";
  });
}

setOutboundAsin(currentAsin);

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
    toast.textContent = `CTA clicked (${link.dataset.loc}) → amazon.com/dp/${currentAsin}`;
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
    asin: currentAsin,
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
      "Our top pick for date-night dressing: we chose the meilun Bandage Dress because it gives you that effortless, pulled-together silhouette without sheer fabric, riding up, or endless outfit changes. Backed by Amazon’s 30-day returns.",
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
};

function applyProduct(key) {
  const data = PRODUCTS[key] || PRODUCTS.bakblade;
  setOutboundAsin(data.asin);
  document.title = data.docTitle;
  heroImg.src = data.image;
  heroImg.alt = data.imageAlt;
  heroTitle.textContent = data.h1;
  heroCopy.textContent = data.heroCopy;
  stickyThumb.src = data.image;
  stickyStrong.textContent = data.stickyTitle;
  stickySpan.textContent = data.stickySubtitle;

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
