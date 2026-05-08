function placeOrder() {
  if (cart.length === 0) {
    alert("Cart is empty");
    return;
  }
  let total = 0;
  const items = [];

  cart.forEach(i => {
    const p = products.find(x => x.id === i.id);
    if (p) {
      total += p.price * i.qty;
      items.push({ productId: p.id, name: p.name, price: p.price, qty: i.qty });
      normalizeProduct(p);
      p.sold += i.qty;
    }
  });

  saveProducts();

  const order = {
    id: Date.now(),
    userEmail: currentUser.email,
    total: total,
    status: "Pending",
    createdAt: new Date().toLocaleString(),
    items: items,
    rated: false,
    ratings: []
  };

  orders.push(order);
  saveOrders();
  cart = [];
  renderCart();
  updateQuickStats();
  alert("Order placed");
  closeCart();
}

function updateQuickStats() {
  const my = orders.filter(o => o.userEmail === currentUser.email);
  document.getElementById("quickOrderCount").textContent = my.length;
}

function openUserDashboard() {
  const my = orders.filter(o => o.userEmail === currentUser.email);
  const total = my.length;
  const pending = my.filter(
    o => o.status === "Pending" || o.status === "Processing" || o.status === "Shipped"
  ).length;
  const delivered = my.filter(o => o.status === "Delivered").length;

  document.getElementById("udTotalOrders").textContent = total;
  document.getElementById("udPendingOrders").textContent = pending;
  document.getElementById("udDeliveredOrders").textContent = delivered;

  const tbody = document.getElementById("userOrdersTable");
  tbody.innerHTML = "";

  my.forEach(o => {
    const tr = document.createElement("tr");
    tr.innerHTML =
      "<td>" +
      o.id +
      "</td><td>$" +
      o.total.toFixed(2) +
      "</td><td>" +
      o.status +
      "</td><td>" +
      o.createdAt +
      "</td><td><button class='btn btn-sm btn-outline-primary' data-id='" +
      o.id +
      "'>Track / Rate</button></td>";
    tbody.appendChild(tr);
  });

  tbody.querySelectorAll("button").forEach(b => {
    b.onclick = () => openTracking(parseInt(b.getAttribute("data-id")));
  });

  const modal = new bootstrap.Modal(document.getElementById("userDashboardModal"));
  modal.show();
}

function openTracking(id) {
  const ord = orders.find(o => o.id === id);
  if (!ord) return;

  document.getElementById("trackingOrderId").textContent = "Order #" + ord.id + " • Status: " + ord.status;

  document.querySelectorAll(".tracking-step").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".circle").forEach(c => c.classList.remove("active"));

  const map = ["Placed", "Processing", "Shipped", "Delivered"];
  let idx = 0;
  if (ord.status === "Pending") idx = 1;
  if (ord.status === "Processing") idx = 1;
  if (ord.status === "Shipped") idx = 2;
  if (ord.status === "Delivered") idx = 3;

  for (let i = 0; i <= idx; i++) {
    const stepName = map[i];
    const circle = document.querySelector('.circle[data-step="' + stepName + '"]');
    if (!circle) continue;
    const parent = circle.parentElement;
    circle.classList.add("active");
    parent.classList.add("active");
  }

  const modal = new bootstrap.Modal(document.getElementById("trackingModal"));
  modal.show();

  if (ord.status === "Delivered" && !ord.rated) {
    const val = prompt("Rate your order from 1 to 5 stars (number):");
    if (!val) return;
    const r = parseInt(val, 10);
    if (isNaN(r) || r < 1 || r > 5) return;

    ord.rated = true;
    ord.ratings = [];

    if (ord.items && ord.items.length) {
      ord.items.forEach(it => {
        ord.ratings.push({ productId: it.productId, rating: r });
        const p = products.find(p => p.id === it.productId);
        if (p) {
          normalizeProduct(p);
          p.ratings.push(r);
        }
      });
    }
    saveOrders();
    saveProducts();
    updateQuickStats();
    alert("Thanks for rating!");
  }
}
