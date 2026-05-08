function addToCart(id) {
  const ex = cart.find(i => i.id === id);
  if (ex) ex.qty += 1;
  else cart.push({ id, qty: 1 });
  renderCart();
}

function buyNow(id) {
  cart = [{ id, qty: 1 }];
  renderCart();
  openCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  renderCart();
}

function clearCart() {
  cart = [];
  renderCart();
}

function renderCart() {
  const list = document.getElementById("cartItems");
  let total = 0;
  list.innerHTML = "";
  cart.forEach(item => {
    const p = products.find(x => x.id === item.id);
    if (!p) return;
    const line = p.price * item.qty;
    total += line;
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML =
      '<div><div class="cart-item-title">' +
      p.name +
      '</div><div class="small text-muted">Qty ' +
      item.qty +
      " • $" +
      p.price.toFixed(2) +
      '</div></div><div class="text-end"><div class="small mb-1">$' +
      line.toFixed(2) +
      '</div><button class="btn btn-sm btn-outline-danger" data-id="' +
      item.id +
      '">Remove</button></div>';
    list.appendChild(row);
  });

  document.getElementById("cartTotal").textContent = total.toFixed(2);
  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById("cartCount").textContent = totalQty;
  document.getElementById("quickCartCount").textContent = totalQty;

  list.querySelectorAll("button").forEach(b => {
    b.onclick = () => removeFromCart(parseInt(b.getAttribute("data-id")));
  });
}

function openCart() {
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("cartBackdrop").classList.add("show");
}

function closeCart() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("cartBackdrop").classList.remove("show");
}

function showProductStats(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  normalizeProduct(p);
  const rating = getProductRating(id).toFixed(1);
  const reviews = p.ratings.length;
  const sold = p.sold || 0;

  let pending = 0;
  orders.forEach(o => {
    if (!o.items) return;
    const has = o.items.some(it => it.productId === id);
    if (!has) return;
    if (o.status === "Pending" || o.status === "Processing" || o.status === "Shipped") pending++;
  });

  alert(
    "Product: " +
      p.name +
      "\nBrand: " +
      p.brand +
      "\nCategory: " +
      p.category +
      "\nRating: " +
      rating +
      " (" +
      reviews +
      " ratings)" +
      "\nSold: " +
      sold +
      "\nPending/Processing/Shipped orders: " +
      pending
  );
}
