// ============================================================
// COMPONENTS.JS  —  Navbar & Footer injected into every page
// ============================================================

// ============================================================
// NAVBAR
// ============================================================
window.renderNavbar = function (activePage = '') {
  const placeholder = document.getElementById('navbar-placeholder');
  if (!placeholder) return;

  placeholder.innerHTML = `
  <nav class="navbar" id="main-navbar">

    <!-- Logo -->
    <a href="/index.html" class="nav-logo">
      <div class="logo-icon">🍔</div>
      C-KEBDA SANDWICH
    </a>

    <!-- Main links -->
    <ul class="nav-links" id="nav-links">
      <li>
        <a href="/index.html"
           class="${activePage === 'home' ? 'active' : ''}"
           data-i18n="nav.home">Home</a>
      </li>
      <li>
        <a href="/pages/menu.html"
           class="${activePage === 'menu' ? 'active' : ''}"
           data-i18n="nav.menu">Menu</a>
      </li>
      <li>
        <a href="/pages/branches.html"
           class="${activePage === 'branches' ? 'active' : ''}"
           data-i18n="nav.branches">Branches</a>
      </li>
      <li>
        <a href="/pages/track.html"
           class="${activePage === 'track' ? 'active' : ''}"
           data-i18n="nav.track">Track Order</a>
      </li>
      <!-- shown when logged OUT -->
      <li id="nav-login">
        <a href="/pages/login.html"
           class="${activePage === 'login' ? 'active' : ''}"
           data-i18n="nav.login">Login</a>
      </li>
      <!-- shown when logged IN -->
      <li id="nav-profile" style="display:none">
        <a href="/pages/profile.html"
           class="${activePage === 'profile' ? 'active' : ''}"
           data-i18n="nav.profile">My Profile</a>
      </li>
      <!-- shown when ADMIN -->
      <li id="nav-admin" style="display:none">
        <a href="/pages/admin.html"
           class="${activePage === 'admin' ? 'active' : ''}"
           data-i18n="nav.admin">Admin</a>
      </li>
      <!-- shown when logged IN -->
      <li id="nav-logout" style="display:none">
        <a href="#" onclick="handleLogout(event)" data-i18n="nav.logout">Logout</a>
      </li>
    </ul>

    <!-- Right-side controls -->
    <div class="nav-right">

      <!-- Language switcher -->
      <select id="lang-switcher" class="lang-select"
              onchange="i18n.load(this.value)"
              title="Change language">
        <option value="en">🇬🇧 EN</option>
        <option value="ar">🇸🇦 AR</option>
        <option value="fr">🇫🇷 FR</option>
        <option value="es">🇪🇸 ES</option>
        <option value="de">🇩🇪 DE</option>
      </select>

      <!-- Cart button -->
      <a href="/pages/cart.html" style="text-decoration:none">
        <button class="cart-btn" aria-label="Open cart">
          🛒
          <span data-i18n="nav.cart">Cart</span>
          <span id="cart-badge" aria-live="polite">0</span>
        </button>
      </a>

      <!-- Hamburger (mobile) -->
      <button class="hamburger" id="hamburger" aria-label="Toggle menu">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </nav>
  `;

  // Set language switcher to current language
  const switcher = document.getElementById('lang-switcher');
  if (switcher) switcher.value = window.AppState.currentLang;

  // Update cart badge immediately
  updateCartBadge();

  // Update auth-dependent links after a short tick
  setTimeout(updateNavAuth, 200);
};

// ---- Logout handler ----
window.handleLogout = async function (e) {
  if (e) e.preventDefault();
  try {
    await auth.signOut();
    window.AppState.currentUser = null;
    window.AppState.isAdmin     = false;
    showToast('Logged out. See you soon! 👋', 'info');
    setTimeout(() => { window.location.href = '/index.html'; }, 600);
  } catch (err) {
    showToast('Logout failed', 'error');
  }
};

// ============================================================
// FOOTER
// ============================================================
window.renderFooter = function () {
  const placeholder = document.getElementById('footer-placeholder');
  if (!placeholder) return;

  placeholder.innerHTML = `
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">

        <!-- Brand column -->
        <div class="footer-brand">
          <div class="logo">🍔 C-KEBDA SANDWICH 🍔</div>
          <p>
            Handcrafted burgers made with 100% premium beef.
            Experience the taste that makes every bite unforgettable.
            Fresh ingredients, bold flavours — every single time.
          </p>
          <!-- Social links -->
          <div style="display:flex;gap:12px;margin-top:16px">
            <a href="#" aria-label="Instagram"
               style="width:36px;height:36px;border-radius:50%;background:var(--dark3);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:1rem;transition:var(--transition)"
               onmouseover="this.style.background='var(--brand)'" onmouseout="this.style.background='var(--dark3)'">📸</a>
            <a href="#" aria-label="Facebook"
               style="width:36px;height:36px;border-radius:50%;background:var(--dark3);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:1rem;transition:var(--transition)"
               onmouseover="this.style.background='var(--brand)'" onmouseout="this.style.background='var(--dark3)'">👥</a>
            <a href="#" aria-label="TikTok"
               style="width:36px;height:36px;border-radius:50%;background:var(--dark3);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:1rem;transition:var(--transition)"
               onmouseover="this.style.background='var(--brand)'" onmouseout="this.style.background='var(--dark3)'">🎵</a>
          </div>
        </div>

        <!-- Quick links -->
        <div class="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/index.html">Home</a></li>
            <li><a href="/pages/menu.html">Menu</a></li>
            <li><a href="/pages/branches.html">Branches</a></li>
            <li><a href="/pages/track.html">Track Order</a></li>
          </ul>
        </div>

        <!-- Account links -->
        <div class="footer-col">
          <h4>Account</h4>
          <ul>
            <li><a href="/pages/login.html">Login</a></li>
            <li><a href="/pages/login.html">Register</a></li>
            <li><a href="/pages/profile.html">My Profile</a></li>
            <li><a href="/pages/cart.html">My Cart</a></li>
          </ul>
        </div>

        <!-- Contact -->
        <div class="footer-col">
          <h4>Contact Us</h4>
          <ul>
            <li><a href="tel:+11234567890">+1 (123) 456-7890</a></li>
            <li><a href="mailto:Lagham2024@gmail.com">Lagham2024@gmail.com</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
          </ul>
        </div>

      </div><!-- /footer-grid -->

      <!-- Bottom bar -->
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} C-KEBDA SANDWICH. All rights reserved.</span>
        <span style="display:flex;align-items:center;gap:6px">
          Made with ❤️ &amp; 🍔
        </span>
      </div>

    </div><!-- /container -->
  </footer>
  `;
};

// ============================================================
// SHARED MEAL CARD RENDERER
// Used by home page featured section and any page that needs
// a standard meal card HTML string.
// ============================================================
window.buildMealCard = function (m, isFav = false) {
  const imgEl = m.image
    ? `<img data-src="${m.image}"
            src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="
            alt="${m.name}"
            loading="lazy"
            style="width:100%;height:200px;object-fit:cover"/>`
    : `<div style="height:200px;display:flex;align-items:center;justify-content:center;
                   font-size:4rem;background:var(--dark3)">${getCatEmoji(m.category)}</div>`;

  const cartPayload = JSON.stringify({
    id:    m.id,
    name:  m.name,
    price: m.price,
    image: m.image || null,
  }).replace(/"/g, '&quot;');

  const mealJson = JSON.stringify(m).replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  return `
  <div class="meal-card">
    <div class="meal-card-img">
      ${imgEl}
      <span class="meal-badge">${m.category || ''}</span>
      <button class="fav-btn ${isFav ? 'active' : ''}"
              onclick="toggleFavorite('${m.id}', {}, this)"
              title="Toggle Favourite"
              aria-label="Favourite">
        ${isFav ? '♥' : '♡'}
      </button>
    </div>
    <div class="meal-card-body">
      <div class="meal-category">${m.category || ''}</div>
      <div class="meal-name">${m.name}</div>
      <div class="meal-desc">${m.description || ''}</div>
      <div style="display:flex;align-items:center;gap:4px;margin-bottom:12px">
        ${renderStars(m.rating || 0)}
        <span class="rating-count">(${m.ratingCount || 0})</span>
      </div>
      <div class="meal-footer">
        <div class="meal-price">${formatPrice(m.price)}</div>
        <button class="btn btn-primary btn-sm"
                onclick='addToCart(JSON.parse(this.dataset.meal))'
                data-meal="${cartPayload}">
          + Add
        </button>
      </div>
    </div>
  </div>`;
};

// Helper: category → emoji
window.getCatEmoji = function (cat) {
  const map = {
    Burgers: '🍔', Chicken: '🍗', Sides: '🍟',
    Drinks:  '🥤', Veggie:  '🥗', Combos: '🎉',
  };
  return map[cat] || '🍽️';
};
