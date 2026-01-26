// ======================================================
//  FRONTEND PRODUCT DATA (NO BACKEND)
// ======================================================
const allProducts = [
  { id: 1, category: "tvs", name: "Samsung 55'' 4K TV", price: 799, image: "https://i5.walmartimages.com/seo/SAMSUNG-55-Class-CU7000B-Crystal-UHD-4K-Smart-Television-UN55CU7000BXZA_76061f73-bf65-4f71-934a-c42e5ffa8338.9fd15e6bb578750ebdde8027bfdd3bdc.jpeg", description: "Crystal UHD 4K Smart TV" },
  { id: 2, category: "tvs", name: "LG 65'' OLED", price: 1299, image: "https://pcshop.ge/wp-content/uploads/I33360-300x300.jpg", description: "OLED 4K, perfect blacks, 120Hz" },
  { id: 3, category: "tvs", name: "Sony Bravia 3 50” K-50S30 Smart Android 4K", price: 7327.00, image: "https://pcshop.ge/wp-content/uploads/2025/10/I35803-300x300.jpg", description: "4K Smart TV, 4K Processor X1." },
  { id: 4, category: "tvs", name: "Hisense 58” 58E7Q Smart 4K", price: 7424.00, image: "https://pcshop.ge/wp-content/uploads/2025/11/I35911.jpg", description: "4K QLED Smart TV." },
  
  

  { id: 5, category: "speakers", name: "JBL Flip 6", price: 129, image: "images/jbl-6.webp", description: "Portable Bluetooth speaker" },
  { id: 6, category: "speakers", name: "Sony SRS-XB33", price: 149, image: "https://www.sony.co.uk/image/c4bb4756719a61ce95de58c38039f842?fmt=png-alpha&wid=1578&hei=1050&bgcolor=F6F9FF", description: "Extra Bass wireless speaker"},
  { id: 7, category: "speakers", name: "Amazon Echo Dot (5th Gen)", price: 836.00, image: "https://pcshop.ge/wp-content/uploads/I27816-300x300.jpg", description: "it enhances entertainment."},
  { id: 8, category: "speakers", name: "Panasonic SC TMAX 20", price: 7432.00, image: "https://pcshop.ge/wp-content/uploads/I30767-300x300.jpg", description: "300W/Bluetooth/LED."},

  { id: 9, category: "headphones", name: "Sony WH-1000XM4", price: 349, image: "https://imgstore.alta.ge/images/400/120/120131_1607_3.webp", description: "Noise cancelling headphones" },
  { id: 10, category: "headphones", name: "AirPods Pro 2", price: 249, image: "https://cdn0.it4profit.com/s3size/el:t/rt:fill/w:900/plain/s3://cms/product/32/b8/32b8b73b2b5874026aadfb4c4a4f403f/250408160013834684.webp", description: "ANC wireless earbuds" },
  { id: 11, category: "headphones", name: "HyperX Cloud Alpha Black/Red", price: 2432.00, image: "https://pcshop.ge/wp-content/uploads/I31830-300x300.jpg", description: "HyperX Cloud Alpha Pro."},
  { id: 12, category: "headphones", name: "Sony WH-CH520 Bluetooth", price: 354.00, image: "https://pcshop.ge/wp-content/uploads/I33410-300x300.jpg", description: "Sony WH-CH520." },
];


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
          <p class="fw-bold price" data-base-price="${product.price}"></p>
          <button class="btn btn-info purchase-btn text-white">კალათაში დამატება</button>
        </div>
      </div>
    `;
  });
  // Render prices after products are inserted
  renderPrices();
}


// ======================================================
//  CART COUNTER + PAYMENT CHECKOUT
// ======================================================
let cartItems = parseInt(localStorage.getItem("cartItems") || "0", 10);
let selectedPaymentMethod = null;

document.addEventListener("DOMContentLoaded", () => {
  const cartCount = document.getElementById("cart-count");
  const clearBtn = document.getElementById("clear-cart");
  const cartWrapper = document.querySelector(".cart-wrapper");
  const paymentModal = document.getElementById("paymentModal");
  const successModal = document.getElementById("successModal");
  const paymentMethodBtns = document.querySelectorAll(".payment-method-btn");
  const creditCardForm = document.getElementById("creditCardForm");
  const paymentForm = document.getElementById("paymentForm");
  const cartItemsInfo = document.getElementById("cartItemsInfo");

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

  // Make cart clickable to open payment modal
  if (cartWrapper && paymentModal) {
    cartWrapper.style.cursor = "pointer";
    cartWrapper.addEventListener("click", () => {
      if (cartItems > 0) {
        // Update cart info
        if (cartItemsInfo) {
          cartItemsInfo.textContent = `${cartItems} ნივთი კალათაში`;
        }
        // Reset form and show payment modal
        selectedPaymentMethod = null;
        if (paymentForm) paymentForm.style.display = "none";
        if (creditCardForm) creditCardForm.reset();
        // Remove active state from all buttons
        paymentMethodBtns.forEach(btn => btn.classList.remove("active"));
        // Show payment modal
        const modal = new bootstrap.Modal(paymentModal);
        modal.show();
      } else {
        alert("თქვენი კალათა ცარიელია. ჯერ ნივთი დაამატეთ!");
      }
    });
  }

  // Payment method selection
  paymentMethodBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      paymentMethodBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      selectedPaymentMethod = btn.dataset.method;
      if (paymentForm) paymentForm.style.display = "block";
    });
  });

  // Handle credit card form submission
  if (creditCardForm) {
    creditCardForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      if (!selectedPaymentMethod) {
        alert("გთხოვთ აირჩიოთ გადახდის მეთოდი");
        return;
      }

      const cardName = document.getElementById("cardName").value.trim();
      const cardNumber = document.getElementById("cardNumber").value.trim();
      const expiryDate = document.getElementById("expiryDate").value.trim();
      const cvv = document.getElementById("cvv").value.trim();

      // Simple validation
      if (!cardName || !cardNumber || !expiryDate || !cvv) {
        alert("გთხოვთ შეავსოთ ყველა ველი");
        return;
      }

      if (cardNumber.replace(/\s/g, "").length < 13) {
        alert("გთხოვთ შეიყვანეთ სწორი ბარათის ნომერი");
        return;
      }

      if (cvv.length < 3) {
        alert("გთხოვთ შეიყვანეთ სწორი CVV");
        return;
      }

      // Simulate payment processing
      const paymentBtn = creditCardForm.querySelector('button[type="submit"]');
      paymentBtn.disabled = true;
      paymentBtn.innerHTML = "Processing...";

      setTimeout(() => {
        // Payment successful
        cartItems = 0;
        localStorage.setItem("cartItems", "0");
        if (cartCount) cartCount.textContent = "0";
        if (clearBtn) clearBtn.style.display = "none";

        // Close payment modal
        const paymentModalInstance = bootstrap.Modal.getInstance(paymentModal);
        paymentModalInstance.hide();

        // Show success modal
        const successModalInstance = new bootstrap.Modal(successModal);
        successModalInstance.show();

        // Reset button
        paymentBtn.disabled = false;
        paymentBtn.innerHTML = "Complete Purchase";
        creditCardForm.reset();
      }, 1500);
    });
  }

  // Clear Cart
  if (clearBtn && cartCount) {
    clearBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      cartItems = 0;
      localStorage.setItem("cartItems", "0");
      cartCount.textContent = "0";
      clearBtn.style.display = "none";
      clearBtn.innerHTML = "Cleared ✓";
      setTimeout(() => (clearBtn.innerHTML = "წაშლა"), 1000);
    });
  }
});

// Initialize currency display and render prices on page load
document.addEventListener('DOMContentLoaded', () => {
  const code = getSelectedCurrency();
  const symbol = currencySymbols[code] || '';
  const btn = document.getElementById('country-btn');
  if (btn) {
    const txt = btn.textContent || '';
    const country = txt.split('(')[0].trim();
    btn.innerHTML = `<strong>${country} (${code} ${symbol})</strong>`;
  }
  renderPrices();
  initCountryDropdown();
});

// Simple dropdown shim to ensure country dropdown works on all pages
function initCountryDropdown() {
  const btn = document.getElementById('country-btn');
  if (!btn) return;
  const menu = btn.nextElementSibling; // should be the .dropdown-menu
  if (!menu || !menu.classList.contains('dropdown-menu')) return;
  // If Bootstrap's dropdown is available, let it manage behaviour to avoid conflicts
  if (typeof bootstrap !== 'undefined' && bootstrap.Dropdown) return;

  // Toggle handler (shim when Bootstrap JS isn't ready)
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const isOpen = btn.getAttribute('aria-expanded') === 'true';
    if (isOpen) {
      menu.classList.remove('show');
      btn.setAttribute('aria-expanded', 'false');
    } else {
      menu.classList.add('show');
      btn.setAttribute('aria-expanded', 'true');
    }
  });

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    if (!btn.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove('show');
      btn.setAttribute('aria-expanded', 'false');
    }
  });
}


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

  function simpleSearchReply(query) {
    const q = query.toLowerCase();
    const matches = productList.filter(p => {
      return (p.name && p.name.toLowerCase().includes(q)) ||
             (p.category && p.category.toLowerCase().includes(q)) ||
             (p.description && p.description.toLowerCase().includes(q));
    });

    if (matches.length === 0) return "შესაბამისი პროდუქტი არ მოიძებნა — სცადეთ სხვა საკვანძო სიტყვები (მაგ: 'ყურსასმენები', '4K TV').";

    const lines = matches.slice(0,5).map(m => {
      const searchUrl = `products.html?search=${encodeURIComponent(m.name)}`;
      return `<strong>${m.name}</strong> — ${formatPrice(m.price)} <a href="${searchUrl}" onclick="event.stopPropagation()">ნახვა</a>`;
    });
    return `${matches.length} შედეგი:<br>` + lines.join("<br>");
  }

  function findCategoryFromText(t) {
    // Georgian keywords - exact category detection
    if (t.includes('ყურსასმენებზე') || t.includes('ყურსასმენები')) return 'headphones';
    if (t.includes('ტელევიზორებზე') || t.includes('ტელევიზორი')) return 'tvs';
    if (t.includes('დინამიკებზე') || t.includes('დინამიკი')) return 'speakers';
    
    // English keywords (fallback)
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

  function generateReply(text) {
    const t = text.toLowerCase();
    
    // Georgian: Handle "რეკომენდაცია X-ზე"
    if (/რეკომენდაცია/.test(t)) {
      const cat = findCategoryFromText(t);
      let picks = [];
      if (cat) {
        picks = productList.filter(p => p.category && p.category.toLowerCase() === cat).slice(0,5);
        const catName = {headphones: 'ყურსასმენები', speakers: 'დინამიკები', tvs: 'ტელევიზორები'}[cat] || cat;
        if (picks.length === 0) return `ამ მომენტში ${catName} კატეგორიის პროდუქტი არ გვაქვს.`;
        const pageMap = {headphones: 'headphones.html', speakers: 'speakers.html', tvs: 'tvs.html'};
        const pageLink = pageMap[cat] || 'products.html';
        return `რეკომენდირებული ${catName}:<br>` + picks.map(p => `<strong>${p.name}</strong> — ${formatPrice(p.price)} <a href="${pageLink}?search=${encodeURIComponent(p.name)}">ნახვა</a>`).join("<br>");
      }
      // no category specified -> global picks
      picks = productList.slice(0,3);
      if (picks.length === 0) return "ამ მომენტში პროდუქტის მონაცემი არ გვაქვს, მაგრამ ძებნაში შემიძლია დაგეხმარო.";
      return "რეკომენდირებული:<br>" + picks.map(p => `<strong>${p.name}</strong> — ${formatPrice(p.price)} <a href=\"products.html?search=${encodeURIComponent(p.name)}\">ნახვა</a>`).join("<br>");
    }
    
    // Georgian: Handle "მოძებნე..."
    if (/მოძებნე/.test(t)) {
      // Extract product name after "მოძებნე"
      const searchQuery = text.replace(/მოძებნე/gi, '').trim();
      if (!searchQuery) {
        return "გთხოვთ, შეიყვანეთ პროდუქტის სახელი. მაგალითი: მოძებნე Sony";
      }
      return simpleSearchReply(searchQuery);
    }
    
    // Treat "find me <category>" as a recommendation request
    if (/find me/.test(t)) {
      const cat = findCategoryFromText(t);
      if (cat) {
        const picks = productList.filter(p => p.category && p.category.toLowerCase() === cat).slice(0,5);
        if (picks.length === 0) return `ამ მომენტში ${cat} კატეგორიის პროდუქტი არ გვაქვს.`;
        const pageMap = {headphones: 'headphones.html', speakers: 'speakers.html', tvs: 'tvs.html'};
        const pageLink = pageMap[cat] || 'products.html';
        return `რეკომენდირებული ${cat}:<br>` + picks.map(p => `<strong>${p.name}</strong> — ${formatPrice(p.price)} <a href="${pageLink}?search=${encodeURIComponent(p.name)}">ნახვა</a>`).join("<br>");
      }
      // if no category found, fall back to search
      return simpleSearchReply(text);
    }

    if (/(find|search|do you have|looking for|show me)/.test(t)) {
      return simpleSearchReply(text);
    }
    
    // Georgian: Handle cart check
    if (/კალათი|კალათ|კალა/.test(t)) {
      const count = localStorage.getItem("cartItems") || "0";
      return `კალათაში ${count} ნივთი გაქვთ. ეწვიეთ <a href=\"products.html\">პროდუქტებს</a> მეტის დასამატებლად.`;
    }

    if (/(recommend|suggest|recommendation)/.test(t)) {
      const cat = findCategoryFromText(t);
      let picks = [];
      if (cat) {
        picks = productList.filter(p => p.category && p.category.toLowerCase() === cat).slice(0,5);
        if (picks.length === 0) return `ამ მომენტში ${cat} კატეგორიის პროდუქტი არ გვაქვს.`;
        const pageMap = {headphones: 'headphones.html', speakers: 'speakers.html', tvs: 'tvs.html'};
        const pageLink = pageMap[cat] || 'products.html';
        return `რეკომენდირებული ${cat}:<br>` + picks.map(p => `<strong>${p.name}</strong> — ${formatPrice(p.price)} <a href="${pageLink}?search=${encodeURIComponent(p.name)}">ნახვა</a>`).join("<br>");
      }

      // no category specified -> global picks
      picks = productList.slice(0,3);
      if (picks.length === 0) return "ამ მომენტში პროდუქტის მონაცემი არ გვაქვს, მაგრამ ძებნაში შემიძლია დაგეხმაროთর.";
      return "რეკომენდირებული:<br>" + picks.map(p => `<strong>${p.name}</strong> — ${formatPrice(p.price)} <a href=\"products.html?search=${encodeURIComponent(p.name)}\">ნახვა</a>`).join("<br>");
    }

    if (/(cart|basket|how many items)/.test(t)) {
      const count = localStorage.getItem("cartItems") || "0";
      return `კალათაში ${count} ნივთი გაქვთ. ეწვიეთ <a href=\"products.html\">პროდუქტებს</a> მეტის დასამატებლად.`;
    }

    return "გამარჯობა — შემიძლია დაგეხმარო პროდუქტების ძებნაში (სცადეთ 'ძებნა ყურსასმენების'), რეკომენდაციებისათვის (სცადეთ 'რეკომენდაცია დინამიკებზე') ან კალათის ჩვენება. რა გნებავთ?";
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

  setTimeout(() => {
    appendMessage("მოგესალმებით! მე შემიძლია პროდუქტების ძებნა (სცადეთ 'მოძებნე Sony'), რეკომენდაციის მიცემა (სცადეთ 'რეკომენდაცია ყურსასმენებზე') ან კალათის ჩვენება. რით დაგეხმაროთ?", "bot");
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

  // determine currency code from passed currency string (e.g. "USD $" or "GEL ლ")
  const code = (currency || '').split(' ')[0] || 'USD';
  setCurrency(code);
}

// Currency conversion utilities
const currencyRates = {
  USD: 1,    // base
  EUR: 0.92,
  GBP: 0.78,
  GEL: 2.9
};

const currencySymbols = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  GEL: 'ლ'
};

function getSelectedCurrency() {
  return localStorage.getItem('site_currency') || 'USD';
}

function setCurrency(code) {
  if (!currencyRates[code]) code = 'USD';
  localStorage.setItem('site_currency', code);
  renderPrices();
}

function formatPrice(amount) {
  const code = getSelectedCurrency();
  const rate = currencyRates[code] || 1;
  const symbol = currencySymbols[code] || '';
  const converted = (Number(amount) * rate) || 0;
  // Place symbol before value for most, after for GEL
  if (code === 'GEL') return `${converted.toFixed(2)} ${symbol}`;
  return `${symbol}${converted.toFixed(2)}`;
}

function renderPrices() {
  const code = getSelectedCurrency();
  // Ensure static $... occurrences are wrapped with spans that carry a base price
  ensureSpansForStaticPrices();

  // Update elements that have data-base-price
  document.querySelectorAll('[data-base-price]').forEach(el => {
    const base = Number(el.getAttribute('data-base-price')) || 0;
    el.textContent = formatPrice(base);
  });
}

function ensureSpansForStaticPrices() {
  const moneyRegex = /\$\s?([0-9]{1,3}(?:,[0-9]{3})*(?:\.[0-9]+)?|[0-9]+(?:\.[0-9]+)?)/g;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  nodes.forEach(node => {
    if (!node.nodeValue || !node.nodeValue.match(moneyRegex)) return;
    const parent = node.parentNode;
    if (!parent) return;
    const parentTag = parent.nodeName;
    if (['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(parentTag)) return;
    if (parent.closest && parent.closest('[data-base-price]')) return;

    let match;
    moneyRegex.lastIndex = 0;
    let lastIndex = 0;
    const frag = document.createDocumentFragment();
    while ((match = moneyRegex.exec(node.nodeValue)) !== null) {
      const idx = match.index;
      const before = node.nodeValue.slice(lastIndex, idx);
      if (before) frag.appendChild(document.createTextNode(before));
      const num = Number(match[1].replace(/,/g, ''));
      const span = document.createElement('span');
      span.setAttribute('data-base-price', isNaN(num) ? 0 : num);
      span.classList.add('converted-price');
      span.textContent = formatPrice(num);
      frag.appendChild(span);
      lastIndex = idx + match[0].length;
    }
    const after = node.nodeValue.slice(lastIndex);
    if (after) frag.appendChild(document.createTextNode(after));
    parent.replaceChild(frag, node);
  });
}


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

    toggler.addEventListener("click", () => {
      if (navMenu.classList.contains("show")) {
        navMenu.classList.add("is-fading");
        const onEnd = (ev) => {
          if (ev.propertyName !== "opacity") return;
          navMenu.removeEventListener("transitionend", onEnd);
          navMenu.classList.remove("is-fading");
          bsCollapse.hide();
        };
        navMenu.addEventListener("transitionend", onEnd);
      } else {
        bsCollapse.show();
      }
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
