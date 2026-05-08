function seedProducts() {
  products = [
    {id:1,name:"AeroMax Runner",brand:"Nike",category:"Shoes",price:119.99,rating:4.5,ratings:[],sold:0,img:"images/AeroMax Runner.webp"},
    {id:2,name:"Urban Flex Sneaker",brand:"Adidas",category:"Shoes",price:89.99,rating:4.3,ratings:[],sold:0,img:"images/Urban Flex Sneaker.webp"},
    {id:3,name:"Street Grip Runner",brand:"Puma",category:"Shoes",price:79.5,rating:4.1,ratings:[],sold:0,img:"images/Street Grip Runner.jpg"},
    {id:4,name:"Thunder Pro Trainer",brand:"Reebok",category:"Shoes",price:139.0,rating:4.6,ratings:[],sold:0,img:"images/Thunder Pro Trainer.avif"},
    {id:5,name:"Velocity Sprint Sneaker",brand:"Under Armour",category:"Shoes",price:129.0,rating:4.4,ratings:[],sold:0,img:"images/Velocity Sprint Sneaker.avif"},
    {id:6,name:"CloudWalk Slip-On",brand:"Skechers",category:"Shoes",price:69.99,rating:4.2,ratings:[],sold:0,img:"images/CloudWalk Slip-On.jpg"},
    {id:7,name:"Retro Court Classic",brand:"Nike",category:"Shoes",price:109.99,rating:4.5,ratings:[],sold:0,img:"images/Retro Court Classic.jpg"},
    {id:8,name:"RoadRunner Trail Shoe",brand:"Decathlon",category:"Shoes",price:74.99,rating:4.0,ratings:[],sold:0,img:"images/RoadRunner Trail Shoe.jpg"},
    {id:9,name:"FlexStreet High Top",brand:"Vans",category:"Shoes",price:95.5,rating:4.3,ratings:[],sold:0,img:"images/FlexStreet High Top.webp"},
    {id:10,name:"AirFlow Sports Sneaker",brand:"ASICS",category:"Shoes",price:125.0,rating:4.7,ratings:[],sold:0,img:"images/AirFlow Sports Sneaker.webp"},
    {id:11,name:"SlimFit Blue Denim",brand:"Levi's",category:"Clothing",price:59.99,rating:4.4,ratings:[],sold:0,img:"images/SlimFit Blue Denim.png"},
    {id:12,name:"Urban Hoodie Grey",brand:"Zara",category:"Clothing",price:39.5,rating:4.2,ratings:[],sold:0,img:"images/Urban Hoodie Grey.jpg"},
    {id:13,name:"Classic White T-Shirt",brand:"H&M",category:"Clothing",price:19.99,rating:4.0,ratings:[],sold:0,img:"images/Classic White T-Shirt.jpg"},
    {id:14,name:"Checked Casual Shirt",brand:"U.S. Polo",category:"Clothing",price:34.99,rating:4.1,ratings:[],sold:0,img:"images/Checked Casual Shirt.jpg"},
    {id:15,name:"Office Formal Shirt",brand:"Arrow",category:"Clothing",price:44.99,rating:4.3,ratings:[],sold:0,img:"images/Office Formal Shirt.jpg"},
    {id:16,name:"Comfort Jogger Pants",brand:"Puma",category:"Clothing",price:29.99,rating:4.2,ratings:[],sold:0,img:"images/Comfort Jogger Pants.jpg"},
    {id:17,name:"Summer Linen Shirt",brand:"Uniqlo",category:"Clothing",price:39.99,rating:4.5,ratings:[],sold:0,img:"images/Summer Linen Shirt.jpg"},
    {id:18,name:"Oversized Graphic Tee",brand:"H&M",category:"Clothing",price:24.99,rating:4.0,ratings:[],sold:0,img:"images/Oversized Graphic Tee.webp"},
    {id:19,name:"Classic Black Blazer",brand:"Van Heusen",category:"Clothing",price:89.99,rating:4.6,ratings:[],sold:0,img:"images/Classic Black Blazer.webp"},
    {id:20,name:"Winter Puffer Jacket",brand:"Decathlon",category:"Clothing",price:99.99,rating:4.7,ratings:[],sold:0,img:"images/Winter Puffer Jacket.jpg"},
    {id:21,name:"Smartphone X Pro",brand:"Samsung",category:"Electronics",price:699.0,rating:4.6,ratings:[],sold:0,img:"images/Smartphone X Pro.jpg"},
    {id:22,name:"iVision 14 Phone",brand:"Apple",category:"Electronics",price:999.0,rating:4.8,ratings:[],sold:0,img:"images/iVision 14 Phone.jpg"},
    {id:23,name:"4K UHD Smart TV 50",brand:"Sony",category:"Electronics",price:649.0,rating:4.5,ratings:[],sold:0,img:"images/4K UHD Smart TV 50.webp"},
    {id:24,name:"NoiseCanceleadphones",brand:"Boat",category:"Electronics",price:129.0,rating:4.3,ratings:[],sold:0,img:"images/NoiseCancel Headphones.png"},
    {id:25,name:"Studio Wireless Earbuds",brand:"Realme",category:"Electronics",price:79.99,rating:4.1,ratings:[],sold:0,img:"images/Studio Wireless Earbuds.jpg"},
    {id:26,name:"Gaming Laptop GTX",brand:"Dell",category:"Electronics",price:1199.0,rating:4.7,ratings:[],sold:0,img:"images/Gaming Laptop GTX.jpg"},
    {id:27,name:"UltraThin Notebook 14",brand:"HP",category:"Electronics",price:849.0,rating:4.4,ratings:[],sold:0,img:"images/UltraThin Notebook 14.jpg"},
    {id:28,name:"ProTab 11 Tablet",brand:"Lenovo",category:"Electronics",price:399.0,rating:4.2,ratings:[],sold:0,img:"images/protab 11 ipad.jpg"},
    {id:29,name:"SmartWatch Active S",brand:"Samsung",category:"Electronics",price:199.0,rating:4.3,ratings:[],sold:0,img:"images/SmartWatch Active S.jpg"},
    {id:30,name:"DSLR Camera Mark II",brand:"Canon",category:"Electronics",price:899.0,rating:4.6,ratings:[],sold:0,img:"images/DSLR Camera Mark II.jpg"},
    {id:31,name:"GearFit Smartwatch",brand:"Noise",category:"Gadgets",price:129.0,rating:4.1,ratings:[],sold:0,img:"images/GearFit Smartwatch.jpg"},
    {id:32,name:"NeoLight Desk Lamp",brand:"Philips",category:"Gadgets",price:39.99,rating:4.0,ratings:[],sold:0,img:"images/NeoLight Desk Lamp.jpg"},
    {id:33,name:"AirCool Tower Fan",brand:"Usha",category:"Gadgets",price:89.99,rating:4.2,ratings:[],sold:0,img:"images/AirCool Tower Fan.jpg"},
    {id:34,name:"HeatMax Electric Kettle",brand:"Prestige",category:"Gadgets",price:29.99,rating:4.3,ratings:[],sold:0,img:"images/HeatMax Electric Kettle.jpg"},
    {id:35,name:"SmartBrew Coffee Maker",brand:"Morphy Richards",category:"Gadgets",price:119.0,rating:4.4,ratings:[],sold:0,img:"images/SmartBrew Coffee Make.jpg"},
    {id:36,name:"Bluetooth Party Speaker",brand:"JBL",category:"Gadgets",price:149.0,rating:4.5,ratings:[],sold:0,img:"images/Bluetooth Party Speaker.jpg"},
    {id:37,name:"BassBoost Soundbar",brand:"Boat",category:"Gadgets",price:129.0,rating:4.2,ratings:[],sold:0,img:"images/BassBoost Soundbar.jpg"},
    {id:38,name:"MiniDrone Explorer X",brand:"DJI",category:"Gadgets",price:299.0,rating:4.3,ratings:[],sold:0,img:"images/MiniDrone Explorer X.jpg"},
    {id:39,name:"ActionCam Pro 2",brand:"GoPro",category:"Gadgets",price:349.0,rating:4.6,ratings:[],sold:0,img:"images/ActionCam Pro 2.jpg"},
    {id:40,name:"NightVision Torch",brand:"Eveready",category:"Gadgets",price:24.99,rating:4.0,ratings:[],sold:0,img:"images/NightVision Torch.jpg"},
    {id:41,name:"Leather Travel Bag",brand:"Samsonite",category:"Accessories",price:139.0,rating:4.4,ratings:[],sold:0,img:"images/Leather Travel Bag.jpg"},
    {id:42,name:"Urban Laptop Backpack",brand:"Wildcraft",category:"Accessories",price:59.99,rating:4.3,ratings:[],sold:0,img:"images/Urban Laptop Backpack.webp"},
    {id:43,name:"SlimFold Wallet",brand:"Tommy Hilfiger",category:"Accessories",price:34.99,rating:4.2,ratings:[],sold:0,img:"images/SlimFold Wallet.jpg"},
    {id:44,name:"ProCase Laptop Sleeve",brand:"HP",category:"Accessories",price:24.99,rating:4.1,ratings:[],sold:0,img:"images/ProCase Laptop Sleeve.jpg"},
    {id:45,name:"DailyCarry Tote Bag",brand:"Lavie",category:"Accessories",price:44.99,rating:4.0,ratings:[],sold:0,img:"images/DailyCarry Tote Bag.jpg"},
    {id:46,name:"Steel Thermal Flask",brand:"Cello",category:"Accessories",price:19.99,rating:4.3,ratings:[],sold:0,img:"images/Steel Thermal Flask.jpg"},
    {id:47,name:"Sports Hydrate Bottle",brand:"Decathlon",category:"Accessories",price:14.99,rating:4.2,ratings:[],sold:0,img:"images/Sports Hydrate Bottle.jpg"},
    {id:48,name:"Travel Organizer Pouch",brand:"AmazonBasics",category:"Accessories",price:17.99,rating:4.1,ratings:[],sold:0,img:"images/Travel Organizer Pouch.jpg"},
    {id:49,name:"DeskMate Laptop Stand",brand:"Portronics",category:"Accessories",price:29.99,rating:4.2,ratings:[],sold:0,img:"images/DeskMate Laptop Stand.jpg"},
    {id:50,name:"CableHub Manager",brand:"Belkin",category:"Accessories",price:12.99,rating:4.0,ratings:[],sold:0,img:"images/CableHub Manager.jpg"}
  ];
  saveProducts();
}

function getProductRating(id) {
  const p = products.find(x => x.id === id);
  if (!p) return 0;
  normalizeProduct(p);
  if (!p.ratings || p.ratings.length === 0) return p.rating || 0;
  const sum = p.ratings.reduce((a, b) => a + b, 0);
  return sum / p.ratings.length;
}

function filteredSortedProducts() {
  const search = document.getElementById("searchInput").value.toLowerCase();
  const cat = document.getElementById("filterCategory").value;
  const maxPrice = parseFloat(document.getElementById("filterPrice").value);
  const sort = document.getElementById("sortSelect").value;

  let list = products.filter(p => {
    normalizeProduct(p);
    const nm = p.name.toLowerCase().includes(search) || p.brand.toLowerCase().includes(search);
    const ct = !cat || p.category === cat;
    const pr = p.price <= maxPrice;
    return nm && ct && pr;
  });

  if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
  if (sort === "rating-desc") list.sort((a, b) => getProductRating(b.id) - getProductRating(a.id));

  return list;
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const list = filteredSortedProducts();
  grid.innerHTML = "";

  list.forEach(p => {
    normalizeProduct(p);
    const avg = getProductRating(p.id);

    const adminMenu =
      currentUser && currentUser.role === "admin"
        ? '<div class="dropdown product-admin-menu"><button class="btn btn-sm btn-light border-0" data-bs-toggle="dropdown">⋮</button><ul class="dropdown-menu dropdown-menu-end"><li><button class="dropdown-item" data-act="admin-stats" data-id="' +
          p.id +
          '">View stats</button></li><li><button class="dropdown-item text-danger" data-act="admin-delete" data-id="' +
          p.id +
          '">Delete product</button></li></ul></div>'
        : "";

    const col = document.createElement("div");
    col.className = "col-6 col-md-4 col-xl-3";
    col.innerHTML =
      '<div class="product-card">' +
      adminMenu +
      '<img src="' +
      p.img +
      '" class="product-image">' +
      '<div class="d-flex justify-content-between align-items-center mb-1">' +
      '<div class="product-title">' +
      p.name +
      '</div>' +
      '<span class="rating-pill">★ ' +
      avg.toFixed(1) +
      "</span></div>" +
      '<div class="product-meta">' +
      p.category +
      " • " +
      p.brand +
      "</div>" +
      '<div class="d-flex justify-content-between align-items-center mb-2"><span class="product-price">$' +
      p.price.toFixed(2) +
      "</span></div>" +
      '<div class="product-actions d-grid gap-1">' +
      '<button class="btn btn-sm btn-primary" data-id="' +
      p.id +
      '" data-act="add">Add to cart</button>' +
      '<button class="btn btn-sm btn-outline-success" data-id="' +
      p.id +
      '" data-act="buy">Buy now</button>' +
      "</div></div>";

    grid.appendChild(col);
  });

  document.getElementById("productCountLabel").textContent = list.length + " items found";

  grid.querySelectorAll("button").forEach(btn => {
    const act = btn.getAttribute("data-act");
    if (!act) return;
    const id = parseInt(btn.getAttribute("data-id"));
    btn.onclick = () => {
      if (act === "add") addToCart(id);
      if (act === "buy") buyNow(id);
      if (act === "admin-delete") adminDeleteProduct(id);
      if (act === "admin-stats") showProductStats(id);
    };
  });
}
