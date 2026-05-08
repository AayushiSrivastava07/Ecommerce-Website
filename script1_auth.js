let users = JSON.parse(localStorage.getItem("se_users") || "[]");
let currentUser = JSON.parse(localStorage.getItem("se_currentUser") || "null");
let products = [];
let orders = JSON.parse(localStorage.getItem("se_orders") || "[]");
let cart = [];

function saveUsers() {
  localStorage.setItem("se_users", JSON.stringify(users));
}
function saveCurrentUser() {
  localStorage.setItem("se_currentUser", JSON.stringify(currentUser));
}
function saveProducts() {
  localStorage.setItem("se_products", JSON.stringify(products));
}
function saveOrders() {
  localStorage.setItem("se_orders", JSON.stringify(orders));
}

function seedAdmin() {
  if (!users.find(u => u.role === "admin")) {
    users.push({ name: "Admin", email: "admin@shop.com", password: "admin123", role: "admin" });
    saveUsers();
  }
}

function normalizeProduct(p) {
  if (typeof p.ratings === "undefined") p.ratings = [];
  if (typeof p.sold === "undefined") p.sold = 0;
  if (typeof p.rating === "undefined") p.rating = 4;
  if (typeof p.brand === "undefined") p.brand = "ShopEase";
  return p;
}

function initAuth() {
  const loginTab = document.getElementById("loginTab");
  const signupTab = document.getElementById("signupTab");
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  const authTitle = document.getElementById("authTitle");
  const authSub = document.getElementById("authSub");

  document.getElementById("fakeForgot").onclick = e => {
    e.preventDefault();
    alert("Demo only. In real app, reset link would be emailed.");
  };

  document.getElementById("goSignupLink").onclick = e => {
    e.preventDefault();
    showSignup();
  };

  document.getElementById("goLoginLink").onclick = e => {
    e.preventDefault();
    showLogin();
  };

  function showLogin() {
    loginTab.classList.add("active");
    signupTab.classList.remove("active");
    loginForm.classList.remove("d-none");
    signupForm.classList.add("d-none");
    authTitle.textContent = "Welcome back";
    authSub.textContent = "Login to continue shopping";
  }

  function showSignup() {
    signupTab.classList.add("active");
    loginTab.classList.remove("active");
    signupForm.classList.remove("d-none");
    loginForm.classList.add("d-none");
    authTitle.textContent = "Create account";
    authSub.textContent = "Join and start shopping";
  }

  loginTab.onclick = showLogin;
  signupTab.onclick = showSignup;

  loginForm.onsubmit = e => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const pass = document.getElementById("loginPassword").value.trim();
    const user = users.find(u => u.email === email && u.password === pass);
    if (!user) {
      alert("Invalid email or password");
      return;
    }
    currentUser = { name: user.name, email: user.email, role: user.role };
    saveCurrentUser();
    showApp();
  };

  signupForm.onsubmit = e => {
    e.preventDefault();
    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim().toLowerCase();
    const p1 = document.getElementById("signupPassword").value.trim();
    const p2 = document.getElementById("signupPassword2").value.trim();
    if (p1 !== p2) {
      alert("Passwords do not match");
      return;
    }
    if (users.find(u => u.email === email)) {
      alert("Email already registered");
      return;
    }
    const user = { name, email, password: p1, role: "user" };
    users.push(user);
    saveUsers();
    currentUser = { name, email, role: "user" };
    saveCurrentUser();
    showApp();
  };
}

let appInitialized = false;

function showApp() {
  document.getElementById("authScreen").classList.add("d-none");
  document.getElementById("appRoot").classList.remove("d-none");
  setupAppUI();
}

function setupAppUI() {
  const nameLabel = document.getElementById("userNameLabel");
  const avatar = document.getElementById("userInitial");

  nameLabel.textContent = currentUser.name;
  avatar.textContent = currentUser.name.charAt(0).toUpperCase();

  const adminBtn = document.getElementById("openAdminDashboard");
  if (currentUser.role === "admin") adminBtn.classList.remove("d-none");
  else adminBtn.classList.add("d-none");

  if (appInitialized) return;
  appInitialized = true;

  document.getElementById("logoutBtn").onclick = logout;
  document.getElementById("cartBtn").onclick = openCart;
  document.getElementById("closeCart").onclick = closeCart;
  document.getElementById("cartBackdrop").onclick = closeCart;
  document.getElementById("checkoutBtn").onclick = placeOrder;
  document.getElementById("clearCartBtn").onclick = clearCart;

  document.getElementById("filterPrice").oninput = e => {
    document.getElementById("priceLabel").textContent = "$" + e.target.value;
    renderProducts();
  };

  document.getElementById("filterCategory").onchange = renderProducts;
  document.getElementById("sortSelect").onchange = renderProducts;
  document.getElementById("searchInput").oninput = renderProducts;
  document.getElementById("openUserDashboard").onclick = openUserDashboard;
  document.getElementById("openAdminDashboard").onclick = openAdminDashboard;
  document.getElementById("addProductBtn").onclick = adminAddProduct;

  renderProducts();
  renderCart();
  updateQuickStats();
}

function logout() {
  currentUser = null;
  saveCurrentUser();
  location.reload();
}

window.addEventListener("load", () => {
  seedAdmin();
  seedProducts();
  initAuth();
  if (currentUser) showApp();
});
