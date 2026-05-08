function openAdminDashboard() {
  document.getElementById("adUsers").textContent = users.length;

  const totalOrders = orders.length;
  const pendingCount = orders.filter(o => o.status === "Pending").length;
  const processingCount = orders.filter(o => o.status === "Processing").length;
  const shippedCount = orders.filter(o => o.status === "Shipped").length;
  const deliveredCount = orders.filter(o => o.status === "Delivered").length;

  document.getElementById("adOrders").textContent = totalOrders;
  document.getElementById("adPending").textContent =
    pendingCount + " P / " + processingCount + " Pr / " + shippedCount + " S";
  document.getElementById("adDelivered").textContent = deliveredCount;

  const grid = document.getElementById("adminProductsGrid");
  grid.innerHTML = "";

  products.forEach(p => {
    normalizeProduct(p);
    const avg = getProductRating(p.id);
    const reviews = p.ratings.length;
    const sold = p.sold || 0;

    const col = document.createElement("div");
    col.className = "col-6 col-md-3";
    col.innerHTML =
      '<div class="product-card"><img src="' +
      p.img +
      '" class="product-image"><div class="product-title">' +
      p.name +
      '</div><div class="product-meta mb-1">' +
      p.category +
      " • " +
      p.brand +
      '</div><div class="d-flex justify-content-between align-items-center mb-1"><span class="small">★ ' +
      avg.toFixed(1) +
      "</span><span class='small'>" +
      reviews +
      " ratings</span></div><div class='d-flex justify-content-between align-items-center mb-2'><span class='product-price'>$" +
      p.price.toFixed(2) +
      "</span><span class='small'>" +
      sold +
      " sold</span></div><button class='btn btn-sm btn-outline-danger w-100' data-id='" +
      p.id +
      "'>Delete</button></div>";

    grid.appendChild(col);
  });

  grid.querySelectorAll("button").forEach(b => {
    b.onclick = () => adminDeleteProduct(parseInt(b.getAttribute("data-id")));
  });

  const tbody = document.getElementById("adminOrdersTable");
  tbody.innerHTML = "";

  orders.forEach(o => {
    const tr = document.createElement("tr");
    tr.innerHTML =
      "<td>" +
      o.id +
      "</td><td>" +
      o.userEmail +
      "</td><td>$" +
      o.total.toFixed(2) +
      "</td><td>" +
      o.status +
      "</td><td>" +
      o.createdAt +
      "</td><td><select class='form-select form-select-sm' data-id='" +
      o.id +
      "'><option value='Pending'" +
      (o.status === "Pending" ? " selected" : "") +
      ">Pending</option><option value='Processing'" +
      (o.status === "Processing" ? " selected" : "") +
      ">Processing</option><option value='Shipped'" +
      (o.status === "Shipped" ? " selected" : "") +
      ">Shipped</option><option value='Delivered'" +
      (o.status === "Delivered" ? " selected" : "") +
      ">Delivered</option></select></td>";
    tbody.appendChild(tr);
  });

  tbody.querySelectorAll("select").forEach(sel => {
    sel.onchange = () => {
      const id = parseInt(sel.getAttribute("data-id"));
      const ord = orders.find(o => o.id === id);
      if (ord) {
        ord.status = sel.value;
        saveOrders();
        updateQuickStats();
      }
    };
  });

  const modal = new bootstrap.Modal(document.getElementById("adminDashboardModal"));
  modal.show();
}

function adminAddProduct() {
  const name = document.getElementById("newProdName").value.trim();
  const price = parseFloat(document.getElementById("newProdPrice").value);
  const cat = document.getElementById("newProdCategory").value;

  if (!name || !price || price <= 0) {
    alert("Enter valid product details");
    return;
  }

  const id = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;
  const img = "images/custom" + id + ".jpg";

  products.push({
    id: id,
    name: name,
    brand: "Custom Brand",
    category: cat,
    price: price,
    rating: 4.1,
    ratings: [],
    sold: 0,
    img: img
  });

  saveProducts();

  document.getElementById("newProdName").value = "";
  document.getElementById("newProdPrice").value = "";

  openAdminDashboard();
  renderProducts();
}

function adminDeleteProduct(id) {
  products = products.filter(p => p.id !== id);
  saveProducts();
  openAdminDashboard();
  renderProducts();
}
