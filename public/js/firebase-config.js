const firebaseConfig = {
  apiKey: "AIzaSyDrLruErjmzthi4RJoNmF8RdZ1YVwCVH0k",
  authDomain: "my-resturant2026.firebaseapp.com",
  projectId: "my-resturant2026",
  storageBucket: "my-resturant2026.firebasestorage.app",
  messagingSenderId: "159923795542",
  appId: "1:159923795542:web:11256352f5257b362aedf7"
};

firebase.initializeApp(firebaseConfig);

const db      = firebase.firestore();
const auth    = firebase.auth();
const storage = firebase.storage();

db.settings({ cacheSizeBytes: firebase.firestore.CACHE_SIZE_UNLIMITED, merge: true });
db.enableNetwork();

window.AppState = {
  cart:         JSON.parse(localStorage.getItem('bb_cart') || '[]'),
  currentUser:  null,
  currentLang:  localStorage.getItem('bb_lang') || 'en',
  translations: {},
  isAdmin:      false
};

window.saveCart = function() {
  localStorage.setItem('bb_cart', JSON.stringify(window.AppState.cart));
  updateCartBadge();
};

function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  if (!badge) return;
  const count = window.AppState.cart.reduce((sum, item) => sum + item.qty, 0);
  badge.textContent = count;
  badge.style.display = count > 0 ? 'flex' : 'none';
}

window.updateCartBadge = updateCartBadge;

auth.onAuthStateChanged(async (user) => {
  window.AppState.currentUser = user;
  if (user) {
    try {
      const snap = await db.collection('users').doc(user.uid).get();
      window.AppState.isAdmin = snap.exists && snap.data().role === 'admin';
    } catch(e) {
      window.AppState.isAdmin = false;
    }
  } else {
    window.AppState.isAdmin = false;
  }
  updateCartBadge();
});