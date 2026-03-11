// ============================================================
// APP.JS  —  Shared utilities loaded on every page
// ============================================================

// ============================================================
// TOAST NOTIFICATIONS
// ============================================================
window.showToast = function (msg, type = 'success') {
  const icons   = { success: '✓', error: '✕', info: 'ℹ' };
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type] || 'ℹ'}</span><span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
};

// ============================================================
// STAR RENDERER  (returns HTML string)
// ============================================================
window.renderStars = function (rating, total = 5) {
  let html = '<div class="stars">';
  for (let i = 1; i <= total; i++) {
    html += `<span class="${i <= Math.round(rating) ? 'filled' : 'empty'}">★</span>`;
  }
  html += '</div>';
  return html;
};

// ============================================================
// PRICE FORMATTER
// ============================================================
window.formatPrice = function (price) {
  const symbol = (window.i18n && window.i18n.t('common.currency')) || '$';
  return `${symbol}${parseFloat(price || 0).toFixed(2)}`;
};

// ============================================================
// RELATIVE TIME
// ============================================================
window.timeAgo = function (ts) {
  if (!ts) return '';
  const d    = ts.toDate ? ts.toDate() : new Date(ts);
  const diff = (Date.now() - d.getTime()) / 1000;
  if (diff < 60)    return 'just now';
  if (diff < 3600)  return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return d.toLocaleDateString();
};

// ============================================================
// NAVBAR SCROLL EFFECT
// ============================================================
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 10);
});

// ============================================================
// HAMBURGER MENU TOGGLE
// ============================================================
document.addEventListener('click', (e) => {
  const hamburger  = document.getElementById('hamburger');
  const navLinks   = document.querySelector('.nav-links');
  if (!hamburger || !navLinks) return;

  if (e.target.closest('#hamburger')) {
    navLinks.classList.toggle('open');
  } else if (!e.target.closest('.navbar')) {
    navLinks.classList.remove('open');
  }
});

// ============================================================
// FAVORITES TOGGLE
// ============================================================
window.toggleFavorite = async function (mealId, mealData, btn) {
  if (!window.AppState.currentUser) {
    window.location.href = '/pages/login.html';
    return;
  }
  const uid = window.AppState.currentUser.uid;
  const ref = db.collection('users').doc(uid);

  try {
    const snap = await ref.get();
    let favs   = snap.exists ? (snap.data().favorites || []) : [];

    if (favs.includes(mealId)) {
      favs = favs.filter((id) => id !== mealId);
      if (btn) { btn.classList.remove('active'); btn.innerHTML = '♡'; }
      showToast('Removed from favorites', 'info');
    } else {
      favs.push(mealId);
      if (btn) { btn.classList.add('active'); btn.innerHTML = '♥'; }
      showToast('Added to favorites ❤️', 'success');
    }

    await ref.set({ favorites: favs }, { merge: true });
  } catch (e) {
    showToast('Could not update favorites', 'error');
    console.error(e);
  }
};

// ============================================================
// ADD TO CART
// ============================================================
window.addToCart = function (meal) {
  const cart = window.AppState.cart;
  const idx  = cart.findIndex((i) => i.id === meal.id);

  if (idx > -1) {
    cart[idx].qty += 1;
  } else {
    cart.push({
      id:    meal.id,
      name:  meal.name,
      price: parseFloat(meal.price),
      image: meal.image || null,
      qty:   1,
    });
  }

  window.saveCart();
  showToast(`${meal.name} added to cart! 🛒`, 'success');
};

// ============================================================
// MEAL RATING SUBMIT
// ============================================================
window.submitRating = async function (mealId, stars, userId) {
  if (!userId) {
    showToast('Please login to rate meals', 'error');
    return;
  }
  try {
    const ref  = db.collection('meals').doc(mealId);
    const snap = await ref.get();
    if (!snap.exists) return;

    const data    = snap.data();
    const ratings = data.ratings || {};
    ratings[userId] = stars;

    const vals = Object.values(ratings);
    const avg  = vals.reduce((a, b) => a + b, 0) / vals.length;

    await ref.update({
      ratings,
      rating:      parseFloat(avg.toFixed(1)),
      ratingCount: vals.length,
    });

    showToast('Your rating was saved! ⭐', 'success');
  } catch (e) {
    showToast('Could not save rating', 'error');
    console.error(e);
  }
};

// ============================================================
// MODAL HELPERS
// ============================================================
window.openModal = function (id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('open');
};

window.closeModal = function (id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('open');
};

// Close modal when clicking the dark overlay (not the inner box)
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('open');
  }
});

// ============================================================
// NAVBAR AUTH STATE  (update login / profile links)
// ============================================================
window.updateNavAuth = function () {
  const loginLink   = document.getElementById('nav-login');
  const profileLink = document.getElementById('nav-profile');
  const adminLink   = document.getElementById('nav-admin');
  const logoutItem  = document.getElementById('nav-logout');

  const user = window.AppState.currentUser;

  if (loginLink)   loginLink.style.display   = user ? 'none'  : 'block';
  if (profileLink) profileLink.style.display = user ? 'block' : 'none';
  if (logoutItem)  logoutItem.style.display  = user ? 'block' : 'none';
  if (adminLink)   adminLink.style.display   = window.AppState.isAdmin ? 'block' : 'none';
};

auth.onAuthStateChanged((user) => {
  window.AppState.currentUser = user;
  // Small delay so isAdmin flag is resolved first
  setTimeout(updateNavAuth, 300);
});

// ============================================================
// LAZY IMAGE LOADING  (IntersectionObserver on data-src imgs)
// ============================================================
window.initLazyImages = function () {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            img.style.opacity = '1';
          }
          observer.unobserve(img);
        }
      });
    },
    { rootMargin: '200px' }
  );

  document.querySelectorAll('img[data-src]').forEach((img) => {
    img.style.opacity  = '0';
    img.style.transition = 'opacity 0.4s ease';
    observer.observe(img);
  });
};

// Auto-init after DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.initLazyImages();
});
