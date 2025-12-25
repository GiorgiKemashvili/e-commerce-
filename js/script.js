// ======================================================
//  FRONTEND PRODUCT DATA (NO BACKEND)
// ======================================================
const allProducts = [
  { id: 1, category: "tvs", name: "Samsung 55'' 4K TV", price: 799, image: "https://i5.walmartimages.com/seo/SAMSUNG-55-Class-CU7000B-Crystal-UHD-4K-Smart-Television-UN55CU7000BXZA_76061f73-bf65-4f71-934a-c42e5ffa8338.9fd15e6bb578750ebdde8027bfdd3bdc.jpeg", description: "Crystal UHD 4K Smart TV" },
  { id: 2, category: "tvs", name: "LG 65'' OLED", price: 1299, image: "https://pcshop.ge/wp-content/uploads/I33360-300x300.jpg", description: "OLED 4K, perfect blacks, 120Hz" },
  { id: 3, category: "tvs", name: "Sony Bravia 3 50” K-50S30", price: 7327.00, image: "https://pcshop.ge/wp-content/uploads/2025/10/I35803-300x300.jpg", description: "4K Smart TV, 4K Processor X1." },
  { id: 4, category: "tvs", name: "Hisense 58” 58E7Q Smart", price: 7424.00, image: "https://pcshop.ge/wp-content/uploads/2025/11/I35911.jpg", description: "4K QLED Smart TV." },
  
  

  { id: 5, category: "speakers", name: "JBL Flip 6", price: 129, image: "images/jbl-6.webp", description: "Portable Bluetooth speaker" },
  { id: 6, category: "speakers", name: "Sony SRS-XB33", price: 149, image: "https://www.sony.co.uk/image/c4bb4756719a61ce95de58c38039f842?fmt=png-alpha&wid=1578&hei=1050&bgcolor=F6F9FF", description: "Extra Bass wireless speaker"},
  { id: 7, category: "speakers", name: "Amazon Echo Dot (5th Gen)", price: 836.00, image: "https://pcshop.ge/wp-content/uploads/I27816-300x300.jpg", description: "it enhances entertainment."},
  { id: 8, category: "speakers", name: "Panasonic SC TMAX 20", price: 7432.00, image: "https://pcshop.ge/wp-content/uploads/I30767-300x300.jpg", description: "300W/Bluetooth/LED."},

  { id: 9, category: "headphones", name: "Sony WH-1000XM4", price: 349, image: "https://imgstore.alta.ge/images/400/120/120131_1607_3.webp", description: "Noise cancelling headphones" },
  { id: 10, category: "headphones", name: "AirPods Pro 2", price: 249, image: "https://cdn0.it4profit.com/s3size/el:t/rt:fill/w:900/plain/s3://cms/product/32/b8/32b8b73b2b5874026aadfb4c4a4f403f/250408160013834684.webp", description: "ANC wireless earbuds" },
  { id: 11, category: "headphones", name: "HyperX Cloud Alpha", price: 2432.00, image: "https://pcshop.ge/wp-content/uploads/I31830-300x300.jpg", description: "HyperX Cloud Alpha Pro."},
  { id: 12, category: "headphones", name: "Sony WH-CH520 Bluetooth", price: 354.00, image: "https://pcshop.ge/wp-content/uploads/I33410-300x300.jpg", description: "Sony WH-CH520." },
];

// =============================
// Currency / Pricing utilities
// =============================
const exchangeRates = {
  USD: 1,
  EUR: 0.93,
  GBP: 0.80,
  GEL: 2.85
};

let currentCurrency = {
  code: localStorage.getItem('currencyCode') || 'USD',
  symbol: localStorage.getItem('currencySymbol') || '$',
  rate: exchangeRates[localStorage.getItem('currencyCode')] || 1
};

function setCurrency(code, symbol) {
  currentCurrency.code = code;
  currentCurrency.symbol = symbol;
  currentCurrency.rate = exchangeRates[code] || 1;
  localStorage.setItem('currencyCode', code);
  localStorage.setItem('currencySymbol', symbol);
  updateDisplayedPrices();
}

// Update chatbot price selector option labels to match current currency
function updatePriceSelectorLabels() {
  const sel = document.getElementById('chatbot-price');
  if (!sel) return;
  for (const opt of sel.options) {
    const low = opt.getAttribute('data-low');
    const high = opt.getAttribute('data-high');
    if (!low) continue; // skip 'any'
    const lowN = Number(low) || 0;
    if (high === '+' || high === 'Infinity') {
      opt.text = `${formatPrice(lowN)}+`;
    } else {
      const highN = Number(high) || 0;
      opt.text = `${formatPrice(lowN)} - ${formatPrice(highN)}`;
    }
  }
}

function formatPrice(priceUsd) {
  const converted = (Number(priceUsd) * (currentCurrency.rate || 1));
  // GEL often displayed without decimals, but keep 2 decimals for consistency
  return `${currentCurrency.symbol}${converted.toFixed(2)}`;
}

function updateDisplayedPrices() {
  // Update product cards and any element with data-price-usd
  document.querySelectorAll('[data-price-usd]').forEach(el => {
    const usd = Number(el.getAttribute('data-price-usd')) || 0;
    el.innerText = formatPrice(usd);
  });
  // Fallback: update any element with class 'price' that doesn't have data-price-usd
  document.querySelectorAll('.price').forEach(el => {
    if (el.hasAttribute('data-price-usd')) return; // already handled
    const text = el.innerText || el.textContent || '';
    const match = text.replace(/,/g, '').match(/([0-9]+(?:\.[0-9]+)?)/);
    if (match) {
      const usd = Number(match[1]) || 0;
      el.innerText = formatPrice(usd);
      // set data for future updates
      el.setAttribute('data-price-usd', usd);
    }
  });
}


// ======================================================
//  LOAD PRODUCTS (FRONTEND ONLY)
// ======================================================
function loadProducts(category = "", search = "") {
  if (typeof allProducts === "undefined") {
    console.error("allProducts is not defined");
    return;
  }

  let products = [...allProducts];

  // Category filter
  if (category) {
    const c = category.toLowerCase();
    products = products.filter(p => p.category?.toLowerCase() === c);
  }

  // Search filter
  if (search) {
    const s = search.toLowerCase();
    products = products.filter(p =>
      p.name?.toLowerCase().includes(s) ||
      p.category?.toLowerCase().includes(s)
    );
  }

  const list = document.getElementById("product-list");
  if (!list) {
    console.warn("product-list element not found.");
    return;
  }

  list.innerHTML = "";

  if (products.length === 0) {
    list.innerHTML = `
      <div class="text-center mt-5">
        <h4 class="text-danger fw-bold">No products found</h4>
        <p class="text-muted">Try another search or category.</p>
      </div>
    `;
    return;
  }

  products.forEach(product => {
    list.innerHTML += `
      <div class="card m-2" style="width:18rem;">
        <img src="${product.image}" class="card-img-top" alt="${product.name}">
        <div class="card-body text-center">
          <h5>${product.name}</h5>
          <p>${product.description || ""}</p>
          <p class="fw-bold price" data-price-usd="${product.price}">${formatPrice(product.price)}</p>
          <button class="btn btn-info purchase-btn text-white">კალათაში დამატება</button>
        </div>
      </div>
    `;
  });
}


// ======================================================
//  CART COUNTER + CLEAR BUTTON
// ======================================================
let cartItems = parseInt(localStorage.getItem("cartItems") || "0", 10);

document.addEventListener("DOMContentLoaded", () => {
  const cartCount = document.getElementById("cart-count");
  const clearBtn = document.getElementById("clear-cart");

  if (cartCount) {
    cartCount.textContent = cartItems;
  }

  if (clearBtn) {
    clearBtn.style.display = cartItems > 0 ? "inline-block" : "none";
  }

  // Add to Cart
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("purchase-btn") || e.target.closest(".purchase-btn")) {
      cartItems++;
      localStorage.setItem("cartItems", cartItems);
      if (cartCount) cartCount.textContent = cartItems;
      if (clearBtn) clearBtn.style.display = "inline-block";
    }
  });

  // Clear Cart
  if (clearBtn && cartCount) {
    clearBtn.addEventListener("click", () => {
      cartItems = 0;
      localStorage.setItem("cartItems", "0");
      cartCount.textContent = "0";
      clearBtn.style.display = "none";
      clearBtn.innerHTML = "Cleared ✓";
      setTimeout(() => (clearBtn.innerHTML = "Clear"), 1000);
    });
  }
});


// ======================================================
//  CHATBOT WIDGET (LIGHTWEIGHT LOCAL AI-LIKE HELP)
// ======================================================
document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("chatbot-root");
  const toggle = document.getElementById("chatbot-toggle");
  const closeBtn = document.getElementById("chatbot-close");
  const windowEl = document.getElementById("chatbot-window");
  const messagesEl = document.getElementById("chatbot-messages");
  const form = document.getElementById("chatbot-form");
  const input = document.getElementById("chatbot-input");
  const priceSelect = document.getElementById("chatbot-price");
  const priceApply = document.getElementById("chatbot-price-apply");

  if (!root || !toggle || !windowEl || !messagesEl || !form || !input) return;

  function openChat() {
    root.classList.add("open");
    windowEl.setAttribute("aria-hidden", "false");
    setTimeout(() => input.focus(), 150);
  }

  function closeChat() {
    root.classList.remove("open");
    windowEl.setAttribute("aria-hidden", "true");
  }

  toggle.addEventListener("click", () => {
    if (root.classList.contains("open")) closeChat(); else openChat();
  });
  closeBtn.addEventListener("click", closeChat);

  function scrollBottom() {
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function appendMessage(text, sender = "bot") {
    const el = document.createElement("div");
    el.className = `chat-bubble ${sender}`;
    el.innerHTML = text.replace(/\n/g, "<br>");
    messagesEl.appendChild(el);
    scrollBottom();
    return el;
  }

  const productList = (typeof allProducts !== 'undefined') ? allProducts : [];
  let currentPriceRange = 'any';

  function parsePriceRange(val) {
    if (!val || val === 'any') return [0, Infinity];
    if (val.endsWith('+')) {
      const low = parseFloat(val.replace('+','')) || 0;
      return [low, Infinity];
    }
    const parts = val.split('-');
    const low = parseFloat(parts[0]) || 0;
    const high = parseFloat(parts[1]) || Infinity;
    return [low, high];
  }

  function priceSearchReply(rangeVal) {
    const [low, high] = parsePriceRange(rangeVal);
    const matches = productList.filter(p => {
      const price = Number(p.price) || 0;
      return price >= low && price <= high;
    });
    if (matches.length === 0) return "No products found in that price range. Try a different range.";
    const lines = matches.slice(0,6).map(m => {
      const searchUrl = `products.html?search=${encodeURIComponent(m.name)}`;
      return `<strong>${m.name}</strong> — ${formatPrice(m.price)} <a href="${searchUrl}" onclick="event.stopPropagation()">View</a>`;
    });
    return `Found ${matches.length} product(s) in that range:<br>` + lines.join("<br>");
  }

  function simpleSearchReply(query) {
    const q = query.toLowerCase();
    const [low, high] = parsePriceRange(currentPriceRange);
    const matches = productList.filter(p => {
      const matchesText = (p.name && p.name.toLowerCase().includes(q)) ||
             (p.category && p.category.toLowerCase().includes(q)) ||
             (p.description && p.description.toLowerCase().includes(q));
      const price = Number(p.price) || 0;
      const matchesPrice = price >= low && price <= high;
      return matchesText && matchesPrice;
    });

    if (matches.length === 0) return "I couldn't find matching products — try different keywords (e.g., 'headphones', '4K TV').";

    const lines = matches.slice(0,5).map(m => {
      const searchUrl = `products.html?search=${encodeURIComponent(m.name)}`;
      return `<strong>${m.name}</strong> — ${formatPrice(m.price)} <a href="${searchUrl}" onclick="event.stopPropagation()">View</a>`;
    });
    return `Found ${matches.length} match(es):<br>` + lines.join("<br>");
  }

  function findCategoryFromText(t) {
    const map = {
      headphones: ['headphone','headphones','earbud','earbuds'],
      speakers: ['speaker','speakers'],
      tvs: ['tv','tvs','television','televisions']
    };
    for (const key of Object.keys(map)) {
      if (map[key].some(k => t.includes(k))) return key;
    }
    return null;
  }

  // Build a brand set from product names and detect brand words in user text
  function buildBrandSet() {
    const s = new Set();
    productList.forEach(p => {
      if (!p.name) return;
      const first = String(p.name).split(/\s+/)[0].toLowerCase().replace(/[^a-z0-9]/g, '');
      if (first) s.add(first);
    });
    return s;
  }

  const brandSet = buildBrandSet();

  function findBrandFromText(t) {
    if (!t) return null;
    for (const b of brandSet) {
      if (t.includes(b)) return b;
    }
    return null;
  }

  function generateReply(text) {
    const t = text.toLowerCase();
    // Treat "find me <category>" as a recommendation request
    if (/find me/.test(t)) {
      const cat = findCategoryFromText(t);
      if (cat) {
        const [lowF, highF] = parsePriceRange(currentPriceRange);
        const picks = productList.filter(p => p.category && p.category.toLowerCase() === cat)
                                .filter(p => {
                                  const price = Number(p.price) || 0;
                                  return price >= lowF && price <= highF;
                                }).slice(0,5);
        if (picks.length === 0) return `I don't have products in the ${cat} category right now.`;
        const pageMap = {headphones: 'headphones.html', speakers: 'speakers.html', tvs: 'tvs.html'};
        const pageLink = pageMap[cat] || 'products.html';
        return `Recommended ${cat}:<br>` + picks.map(p => `<strong>${p.name}</strong> — ${formatPrice(p.price)} <a href="${pageLink}?search=${encodeURIComponent(p.name)}">View</a>`).join("<br>");
      }
      // if no category found, fall back to search
      return simpleSearchReply(text);
    }
    
      // Handle plain "find <term>" (e.g. "find headphones") and apply price filter
      const findMatch = t.match(/^find\s+(.*)/);
      if (findMatch) {
        const rest = findMatch[1].trim();
        const restLower = rest.toLowerCase();
        // If user asked for a direct product name, return exact/partial matches first
        const [lowP, highP] = parsePriceRange(currentPriceRange);
        const directMatches = productList.filter(p => p.name && p.name.toLowerCase().includes(restLower))
                                     .filter(p => {
                                       const price = Number(p.price) || 0;
                                       return price >= lowP && price <= highP;
                                     });
        if (directMatches.length > 0) {
          return `Found ${directMatches.length} product(s) matching "${rest}" (price filter applied):<br>` + directMatches.slice(0,6).map(p => `<strong>${p.name}</strong> — ${formatPrice(p.price)} <a href="products.html?search=${encodeURIComponent(p.name)}">View</a>`).join("<br>");
        }
        const cat = findCategoryFromText(rest) || findCategoryFromText(t);
        const brand = findBrandFromText(rest) || findBrandFromText(t);
        if (brand) {
          const [lowB, highB] = parsePriceRange(currentPriceRange);
          const picks = productList.filter(p => p.name && p.name.toLowerCase().includes(brand))
                                  .filter(p => {
                                    const price = Number(p.price) || 0;
                                    return price >= lowB && price <= highB;
                                  }).slice(0,6);
          if (picks.length === 0) return `I couldn't find products for ${brand} in that price range.`;
          return `Found ${picks.length} ${brand.toUpperCase()} product(s) (price filter applied):<br>` + picks.map(p => `<strong>${p.name}</strong> — ${formatPrice(p.price)} <a href="products.html?search=${encodeURIComponent(p.name)}">View</a>`).join("<br>");
        }
        if (cat) {
          const [lowF, highF] = parsePriceRange(currentPriceRange);
          const picks = productList.filter(p => p.category && p.category.toLowerCase() === cat)
                                  .filter(p => {
                                    const price = Number(p.price) || 0;
                                    return price >= lowF && price <= highF;
                                  }).slice(0,5);
          if (picks.length === 0) return `I don't have products in the ${cat} category right now.`;
          const pageMap = {headphones: 'headphones.html', speakers: 'speakers.html', tvs: 'tvs.html'};
          const pageLink = pageMap[cat] || 'products.html';
          return `Found ${picks.length} in ${cat} (price filter applied):<br>` + picks.map(p => `<strong>${p.name}</strong> — ${formatPrice(p.price)} <a href="${pageLink}?search=${encodeURIComponent(p.name)}">View</a>`).join("<br>");
        }
        // if not a known category or brand, run a text search limited by price
        return simpleSearchReply(rest);
      }

    if (/(find|search|do you have|looking for|show me)/.test(t)) {
      return simpleSearchReply(text);
    }

    if (/(recommend|suggest|recommendation)/.test(t)) {
      const cat = findCategoryFromText(t);
      const brand = findBrandFromText(t);
      let picks = [];
      if (cat) {
        const [lowR, highR] = parsePriceRange(currentPriceRange);
        picks = productList.filter(p => p.category && p.category.toLowerCase() === cat)
                          .filter(p => {
                            const price = Number(p.price) || 0;
                            return price >= lowR && price <= highR;
                          }).slice(0,5);
        if (picks.length === 0) return `I don't have products in the ${cat} category right now.`;
        const pageMap = {headphones: 'headphones.html', speakers: 'speakers.html', tvs: 'tvs.html'};
        const pageLink = pageMap[cat] || 'products.html';
        return `Recommended ${cat}:<br>` + picks.map(p => `<strong>${p.name}</strong> — ${formatPrice(p.price)} <a href="${pageLink}?search=${encodeURIComponent(p.name)}">View</a>`).join("<br>");
      }

      if (brand) {
        const [lowB, highB] = parsePriceRange(currentPriceRange);
        picks = productList.filter(p => p.name && p.name.toLowerCase().includes(brand))
                          .filter(p => {
                            const price = Number(p.price) || 0;
                            return price >= lowB && price <= highB;
                          }).slice(0,5);
        if (picks.length === 0) return `I couldn't find ${brand.toUpperCase()} products in that price range.`;
        return `Recommended ${brand.toUpperCase()}:<br>` + picks.map(p => `<strong>${p.name}</strong> — ${formatPrice(p.price)} <a href="products.html?search=${encodeURIComponent(p.name)}">View</a>`).join("<br>");
      }

      // no category specified -> global picks
      const [lowG, highG] = parsePriceRange(currentPriceRange);
      picks = productList.filter(p => {
        const price = Number(p.price) || 0;
        return price >= lowG && price <= highG;
      }).slice(0,3);
      if (picks.length === 0) return "I don't have product data right now, but I can help with search queries.";
      return "I recommend:<br>" + picks.map(p => `<strong>${p.name}</strong> — ${formatPrice(p.price)} <a href=\"products.html?search=${encodeURIComponent(p.name)}\">View</a>`).join("<br>");
    }

    if (/(cart|basket|how many items)/.test(t)) {
      const count = localStorage.getItem("cartItems") || "0";
      return `You have ${count} item(s) in your cart. Visit <a href=\"products.html\">Products</a> to add more.`;
    }

    return "Hi — I can help you search products (try 'Find headphones'), give recommendations (try 'Recommend speakers'), or show your cart. What would you like?";
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    appendMessage(text, "user");
    input.value = "";

    const typing = appendMessage("...", "bot");

    setTimeout(() => {
      const reply = generateReply(text);
      typing.remove();
      appendMessage(reply, "bot");
    }, 700);
  });

  // Price selector handling
  if (priceApply && priceSelect) {
    // update current price on change so subsequent queries use it
    priceSelect.addEventListener('change', () => {
      currentPriceRange = priceSelect.value;
    });

    priceApply.addEventListener('click', (e) => {
      e.preventDefault();
      const val = priceSelect.value;
      currentPriceRange = val;
      appendMessage(`Price: <strong>${priceSelect.options[priceSelect.selectedIndex].text}</strong>`, 'user');
      const typing = appendMessage('...', 'bot');
      setTimeout(() => {
        const reply = priceSearchReply(val);
        typing.remove();
        appendMessage(reply, 'bot');
      }, 400);
    });
  }

  setTimeout(() => {
    appendMessage("Welcome! Ask me to find products, get recommendations, or check your cart. Try: 'Recommend headphones'", "bot");
  }, 800);
});


// ======================================================
//  SEARCH BAR (HEADER)  → products.html?search=...
// ======================================================
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");
  const searchButton = document.getElementById("searchButton");

  if (!searchInput || !searchButton) return;

  function runSearch() {
    const query = searchInput.value.trim();
    if (query) {
      window.location.href = `products.html?search=${encodeURIComponent(query)}`;
    }
  }

  searchButton.addEventListener("click", runSearch);
  searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") runSearch();
  });
});


// ======================================================
//  MOBILE SEARCH BAR SUPPORT
// ======================================================
document.addEventListener("DOMContentLoaded", () => {
  const mobileInput = document.getElementById("searchInputMobile");
  const mobileButton = document.getElementById("searchButtonMobile");

  if (!mobileInput || !mobileButton) return;

  function runMobileSearch() {
    const query = mobileInput.value.trim();
    if (query) {
      window.location.href = `products.html?search=${encodeURIComponent(query)}`;
    }
  }

  mobileButton.addEventListener("click", runMobileSearch);

  mobileInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") runMobileSearch();
  });
});


// ======================================================
//  COUNTRY & CURRENCY SELECTOR
// ======================================================
function updateCountry(country, currency) {
  const button = document.getElementById("country-btn");
  if (button) {
    button.innerHTML = `<strong>${country} (${currency})</strong>`;
  }

  // parse currency code and symbol (currency param looks like 'USD $' or 'GEL ლ')
  const parts = String(currency || '').split(' ');
  const code = parts[0] || 'USD';
  const symbol = parts.slice(1).join(' ') || '$';
  setCurrency(code, symbol);
  }

// initialize currency UI and prices on load
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('country-btn');
  if (btn) btn.innerHTML = `<strong>${currentCurrency.code} (${currentCurrency.symbol})</strong>`;
  // update any prices that are rendered on the page
  updateDisplayedPrices();
  // update chatbot selector labels if present
  updatePriceSelectorLabels();
});

// Delegate clicks on dropdown items that use inline onclick="updateCountry(...)"
document.addEventListener('click', (ev) => {
  const a = ev.target.closest && ev.target.closest('.dropdown-menu .dropdown-item');
  if (!a) return;
  const onclick = a.getAttribute && a.getAttribute('onclick');
  if (!onclick || !onclick.includes('updateCountry')) return;
  ev.preventDefault();
  try {
    const m = onclick.match(/updateCountry\s*\(([^)]+)\)/);
    if (!m) return;
    // split args, remove surrounding quotes and whitespace
    const args = m[1].split(',').map(s => s.trim().replace(/^['"]|['"]$/g, ''));
    updateCountry(args[0] || 'USA', args[1] || 'USD $');
  } catch (e) {
    console.error('Failed to parse updateCountry onclick:', e);
  }
});

// Ensure selector labels update whenever currency changes
// wrap setCurrency to also refresh selector labels
const _origSetCurrency = setCurrency;
setCurrency = function(code, symbol) {
  _origSetCurrency(code, symbol);
  try { updatePriceSelectorLabels(); } catch (e) {}
};



// ======================================================
//  HERO CAROUSEL SWIPE (INDEX ONLY)
// ======================================================
document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.querySelector("#heroCarousel");
  if (!carousel) return;

  let startX = 0;

  carousel.addEventListener("mousedown", (e) => {
    startX = e.clientX;
  });

  carousel.addEventListener("mouseup", (e) => {
    const endX = e.clientX;
    const diff = startX - endX;
    const bsCarousel = bootstrap.Carousel.getInstance(carousel);

    if (!bsCarousel) return;

    if (diff > 50) {
      bsCarousel.next();
    } else if (diff < -50) {
      bsCarousel.prev();
    }
  });
});


// ======================================================
//  FEATURED COLLECTION TOGGLE + SWIPE
// ======================================================
document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("toggleCollection");
  const bsCarouselElement = document.querySelector("#collectionCarousel");
  const customCarousel = document.querySelector(".featured-carousel");

  if (!toggleBtn || !bsCarouselElement || !customCarousel) return;

  const bsCarousel = new bootstrap.Carousel(bsCarouselElement);
  let showingFirst = true;
  let isDragging = false;
  let startX = 0;

  toggleBtn.addEventListener("click", (e) => {
    e.preventDefault();

    if (showingFirst) {
      bsCarousel.next();
      customCarousel.style.transform = "translateX(-100%)";
      toggleBtn.textContent = "Back";
    } else {
      bsCarousel.prev();
      customCarousel.style.transform = "translateX(0)";
      toggleBtn.textContent = "View all Sales";
    }

    showingFirst = !showingFirst;
  });

  bsCarouselElement.addEventListener("mousedown", (e) => {
    isDragging = true;
    startX = e.pageX;
  });

  bsCarouselElement.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    if (e.pageX < startX - 50) {
      bsCarousel.next();
      isDragging = false;
    } else if (e.pageX > startX + 50) {
      bsCarousel.prev();
      isDragging = false;
    }
  });

  bsCarouselElement.addEventListener("mouseup", () => (isDragging = false));
  bsCarouselElement.addEventListener("mouseleave", () => (isDragging = false));

  customCarousel.addEventListener("mousedown", (e) => {
    isDragging = true;
    startX = e.pageX;
  });

  customCarousel.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    const diff = e.pageX - startX;

    if (diff < -50 && showingFirst) {
      customCarousel.style.transform = "translateX(-100%)";
      bsCarousel.next();
      toggleBtn.textContent = "Back";
      showingFirst = false;
      isDragging = false;
    } else if (diff > 50 && !showingFirst) {
      customCarousel.style.transform = "translateX(0)";
      bsCarousel.prev();
      toggleBtn.textContent = "View all Sales";
      showingFirst = true;
      isDragging = false;
    }
  });

  customCarousel.addEventListener("mouseup", () => (isDragging = false));
  customCarousel.addEventListener("mouseleave", () => (isDragging = false));
});


// ======================================================
//  FEATURED CAROUSEL PREV/NEXT BUTTONS
// ======================================================
document.addEventListener("DOMContentLoaded", () => {
  const prevButton = document.querySelector(".prev");
  const nextButton = document.querySelector(".next");
  const slider = document.querySelector(".featured-carousel");
  const slides = document.querySelectorAll(".featured-slide");

  if (!prevButton || !nextButton || !slider || slides.length === 0) return;

  let currentSlide = 0;
  const totalSlides = slides.length;

  function updateSliderPosition() {
    const slideWidth = slides[0].offsetWidth;
    slider.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
  }

  function goToNextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSliderPosition();
  }

  function goToPrevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSliderPosition();
  }

  nextButton.addEventListener("click", goToNextSlide);
  prevButton.addEventListener("click", goToPrevSlide);
});


// ======================================================
//  BRAND SELECTOR (ADD TO MAIN)
// ======================================================
document.addEventListener("DOMContentLoaded", () => {
  const mainContainer = document.getElementById("main-brands");
  const allBrandBoxes = document.querySelectorAll("#all-brands .brand-select");

  if (!mainContainer || allBrandBoxes.length === 0) return;

  allBrandBoxes.forEach((box) => {
    box.addEventListener("click", () => {
      const imgSrc = box.querySelector("img")?.src;
      if (!imgSrc) return;

      const alreadyExists = Array.from(
        mainContainer.querySelectorAll("img")
      ).some((img) => img.src === imgSrc);

      if (!alreadyExists) {
        const newBox = box.cloneNode(true);
        newBox.classList.remove("brand-select");
        mainContainer.appendChild(newBox);
      }
    });
  });
});


// ======================================================
//  PRODUCT THUMBNAILS + ZOOM + COLOR SWITCHER (PRODUCT PAGE)
// ======================================================
document.addEventListener("DOMContentLoaded", () => {
  // Thumbnail click
  document.querySelectorAll(".product-thumbs img").forEach((img) => {
    img.addEventListener("click", () => {
      document
        .querySelectorAll(".product-thumbs img")
        .forEach((i) => i.classList.remove("active"));
      img.classList.add("active");
      const mainImage = document.getElementById("main-image");
      if (mainImage) mainImage.src = img.src;
    });
  });

  // Quantity
  window.updateQty = function (change) {
    const qtyInput = document.getElementById("quantity");
    if (!qtyInput) return;
    let qty = parseInt(qtyInput.value || "1", 10);
    qty += change;
    if (qty < 1) qty = 1;
    qtyInput.value = qty;
  };

  // Zoom
  const container = document.querySelector(".zoom-container");
  const image = container?.querySelector(".zoom-image");
  if (container && image) {
    container.addEventListener("mousemove", (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const xPercent = (x / container.offsetWidth) * 100;
      const yPercent = (y / container.offsetHeight) * 100;
      image.style.transformOrigin = `${xPercent}% ${yPercent}%`;
      image.style.transform = "scale(2)";
    });

    container.addEventListener("mouseleave", () => {
      image.style.transformOrigin = "center center";
      image.style.transform = "scale(1)";
    });
  }

  // Color swatches
  document.querySelectorAll(".color-swatch").forEach((swatch) => {
    swatch.addEventListener("click", function () {
      document
        .querySelectorAll(".color-swatch")
        .forEach((s) => s.classList.remove("active"));
      this.classList.add("active");

      const mainImageSrc = this.getAttribute("data-main");
      const thumbImageSrcs = this.getAttribute("data-thumbs");
      const mainImageEl = document.getElementById("main-image");
      const thumbsContainer = document.querySelector(".product-thumbs");

      if (mainImageEl && mainImageSrc) {
        mainImageEl.src = mainImageSrc;
      }

      if (thumbsContainer && thumbImageSrcs) {
        thumbsContainer.innerHTML = "";
        const newThumbs = thumbImageSrcs.split(",");
        newThumbs.forEach((src, index) => {
          const img = document.createElement("img");
          img.src = src.trim();
          img.alt = "thumb";
          if (index === 0) img.classList.add("active");
          thumbsContainer.appendChild(img);
        });

        // Re-bind thumbnail clicks
        thumbsContainer.querySelectorAll("img").forEach((img) => {
          img.addEventListener("click", () => {
            thumbsContainer
              .querySelectorAll("img")
              .forEach((i) => i.classList.remove("active"));
            img.classList.add("active");
            if (mainImageEl) mainImageEl.src = img.src;
          });
        });
      }
    });
  });
});


// ======================================================
//  LOGIN / SIGNUP (FRONTEND ONLY - NO BACKEND)
// ======================================================
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("loginModal");
  const accountLink = document.querySelector(".my-account");
  const accountPopup = document.getElementById("accountPopup");
  const displayUsername = document.getElementById("displayUsername");
  const loginBtn = document.getElementById("loginBtn");
  const closeModal = document.getElementById("closeModal");
  const signupForm = document.getElementById("signupForm");
  const loginForm = document.getElementById("loginForm");

  if (!modal || !loginBtn || !closeModal || !signupForm || !loginForm) return;

  // Open modal
  loginBtn.addEventListener("click", () => {
    modal.style.display = "block";
  });

  // Close modal
  closeModal.addEventListener("click", () => {
    modal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });

  // Signup (store locally)
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("signupUsername").value;
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;

    localStorage.setItem("user_username", username);
    localStorage.setItem("user_email", email);
    localStorage.setItem("user_password", password);

    if (displayUsername) displayUsername.textContent = username;
    alert("Signup successful!");
    modal.style.display = "none";
  });

  // Login (simple check)
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const savedEmail = localStorage.getItem("user_email");
    const savedPass = localStorage.getItem("user_password");
    const savedName = localStorage.getItem("user_username");

    if (email === savedEmail && password === savedPass) {
      if (displayUsername) displayUsername.textContent = savedName || "";
      alert("Login successful!");
      modal.style.display = "none";
    } else {
      alert("Invalid email or password (demo check).");
    }
  });

  // Account popup
  if (accountLink && accountPopup && displayUsername) {
    accountLink.addEventListener("click", (e) => {
      e.preventDefault();
      const username = localStorage.getItem("user_username");
      if (username) {
        displayUsername.textContent = username;
        accountPopup.style.display =
          accountPopup.style.display === "block" ? "none" : "block";
      } else {
        alert("Please login first!");
      }
    });
  }

  // Restore username
  const savedName = localStorage.getItem("user_username");
  if (savedName && displayUsername) displayUsername.textContent = savedName;
});


// ======================================================
//  NEWSLETTER BUTTON
// ======================================================
document.addEventListener("DOMContentLoaded", () => {
  const subscribeBtn = document.querySelector(".subscribe-btn");
  const subscribeStatus = document.getElementById("subscribe-status");

  if (!subscribeBtn || !subscribeStatus) return;

  subscribeBtn.addEventListener("click", () => {
    subscribeBtn.disabled = true;
    subscribeBtn.innerHTML = "Joined ✅";
    subscribeStatus.style.display = "inline";
    localStorage.setItem("joinedNewsletter", "true");
  });
});


// ======================================================
//  NAVBAR FADE + SMOOTH SCROLL
// ======================================================
document.addEventListener("DOMContentLoaded", () => {
  const navMenu = document.getElementById("navMenu");
  const toggler = document.querySelector(".navbar-toggler");

  if (navMenu && toggler) {
    navMenu.classList.add("fade-enabled");
    const bsCollapse = new bootstrap.Collapse(navMenu, { toggle: false });

    // Use Bootstrap's collapse toggle and hook into its events so the mobile
    // menu opens/closes reliably and we can run a fade animation on hide.
    toggler.addEventListener("click", (e) => {
      e.preventDefault();
      bsCollapse.toggle();
    });

    // Update toggler aria-expanded when Bootstrap shows/hides the collapse
    navMenu.addEventListener('show.bs.collapse', () => {
      toggler.setAttribute('aria-expanded', 'true');
    });
    navMenu.addEventListener('shown.bs.collapse', () => {
      // cleanup any fade class
      navMenu.classList.remove('is-fading');
    });
    navMenu.addEventListener('hide.bs.collapse', () => {
      navMenu.classList.add('is-fading');
    });
    navMenu.addEventListener('hidden.bs.collapse', () => {
      toggler.setAttribute('aria-expanded', 'false');
      navMenu.classList.remove('is-fading');
    });
  }

  const navLinks = document.querySelectorAll('.navbar-nav .nav-link[href^="#"]');
  const navbarCollapse = document.querySelector(".navbar-collapse");
  const offset = 100;

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href").substring(1);
      const target = document.getElementById(targetId);

      if (target) {
        const topPos =
          target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: topPos, behavior: "smooth" });
      }

      if (navbarCollapse && navbarCollapse.classList.contains("show")) {
        const bsCollapse2 = new bootstrap.Collapse(navbarCollapse, {
          toggle: false
        });
        bsCollapse2.hide();
      }
    });
  });
});


// ======================================================
//  ABOUT SECTION READ MORE / CLOSE
// ======================================================
document.addEventListener("DOMContentLoaded", () => {
  const readMoreBtn = document.getElementById("readMoreBtn");
  const closeMoreBtn = document.getElementById("closeMore");
  const moreInfo = document.getElementById("moreInfo");

  if (!readMoreBtn || !closeMoreBtn || !moreInfo) return;

  readMoreBtn.addEventListener("click", () => {
    moreInfo.classList.add("show");
    readMoreBtn.style.display = "none";
  });

  closeMoreBtn.addEventListener("click", () => {
    moreInfo.classList.remove("show");
    readMoreBtn.style.display = "inline-block";
  });
});
