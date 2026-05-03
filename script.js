let items = JSON.parse(localStorage.getItem("items")) || [];

renderItems();

function saveItems() {
  localStorage.setItem("items", JSON.stringify(items));
}

function addItem() {
  const name = document.getElementById("name").value;
  const price = document.getElementById("price").value;
  const file = document.getElementById("image").files[0];
  const category = document.getElementById("category").value;

  if (!name || !price) {
    alert("请填写完整！");
    return;
  }

  if (!file) {
    alert("请选择图片！");
    return;
  }

  const reader = new FileReader();

  reader.onload = function(e) {
    const item = {
      id: Date.now(),
      name,
      price,
      image: e.target.result, // 关键：图片转成Base64
      category,
      status: "在售"
    };

    items.push(item);
    saveItems();
    renderItems();

    document.getElementById("name").value = "";
    document.getElementById("price").value = "";
    document.getElementById("image").value = "";
  };

  reader.readAsDataURL(file);
}

function renderItems() {
  const list = document.getElementById("list");
  const keyword = document.getElementById("search").value || "";
  const filter = document.getElementById("filter").value || "";

  list.innerHTML = "";

  items
    .filter(item =>
      item.name.includes(keyword) &&
      (filter === "" || item.category === filter)
    )
    .forEach(item => {
      const div = document.createElement("div");
      div.className = "item";

      div.innerHTML = `
        <img src="${item.image}">
        <strong>${item.name}</strong><br>
        💰 ${item.price} 元<br>
        📂 ${item.category}<br>
        状态：${item.status}<br><br>

        <button onclick="deleteItem(${item.id})">删除</button>
        <button onclick="editPrice(${item.id})">改价</button>
        <button onclick="toggleStatus(${item.id})">
          ${item.status === "在售" ? "下架" : "上架"}
        </button>
      `;

      list.appendChild(div);
    });
}

function deleteItem(id) {
  items = items.filter(item => item.id !== id);
  saveItems();
  renderItems();
}

function editPrice(id) {
  const newPrice = prompt("输入新价格：");
  if (!newPrice) return;

  items = items.map(item => {
    if (item.id === id) {
      item.price = newPrice;
    }
    return item;
  });

  saveItems();
  renderItems();
}

function toggleStatus(id) {
  items = items.map(item => {
    if (item.id === id) {
      item.status = item.status === "在售" ? "已下架" : "在售";
    }
    return item;
  });

  saveItems();
  renderItems();
}