document.addEventListener("DOMContentLoaded", function () {
  const tabs = document.querySelectorAll(".tabs button");
  const itemsContainer = document.getElementById("items");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const category = tab.dataset.category;
      loadItems(category);
    });
  });

  function loadItems(category) {
    let itemsHTML = "";

    const products = {
      "raw-materials": [
        { name: "Sand", image: "Sand_Block.png", price: "10 silver" },
        { name: "Stone", image: "ston.png", price: "15 silver" },
        { name: "Wood", image: "wod.png", price: "7 silver" }
      ],
      "processed-materials": [
        { name: "Iron Bars", image: "iron.png", price: "50 silver" },
        { name: "Gold Bars", image: "gold.png", price: "2 gold" },
        { name: "Hallowed Bars", image: "hal.png", price: "50 gold" }
      ],
      "tools": [
        { name: "Pickaxe", image: "piks.png", price: "3 gold" },
        { name: "Axe", image: "aks.png", price: "3 gold" },
        { name: "Hammer", image: "mer.png", price: "3 gold" }
      ],
      "weapons": [
        { name: "Sword", image: "word.png", price: "10 gold" },
        { name: "Spear", image: "perr.png", price: "20 gold" },
        { name: "Bow", image: "bo.png", price: "8 gold" }
      ],
      "armor": [
        { name: "Demonic Armor", image: "demonamahal.png", price: "65 gold" },
        { name: "Golden Armor", image: "golk.png", price: "40 gold" },
        { name: "Iron Armor", image: "iro.png", price: "15 gold" }
      ]
    };

    const productsInCategory = products[category] || [];
    productsInCategory.forEach((product) => {
      itemsHTML += `
        <div class="product">
          <img src="${product.image}" alt="${product.name}" style="width: 100px; height: 100px;">
          <h3>${product.name}</h3>
          <p>${product.price}</p>
          <input type="number" min="1" placeholder="Quantity" id="${product.name.toLowerCase().replace(/\s/g, "-")}-quantity">
          <button onclick="placeOrder('${product.name}')">Place Order</button>
        </div>
      `;
    });

    itemsContainer.innerHTML = itemsHTML;
  }

  // Initially load items for the active tab
  const activeTab = document.querySelector(".tabs button.active");
  const activeCategory = activeTab.dataset.category;
  loadItems(activeCategory);
});

function placeOrder(productName) {
  const quantityInput = document.getElementById(`${productName.toLowerCase().replace(/\s/g, "-")}-quantity`);
  const quantity = parseInt(quantityInput.value);

  // Perform your order placement logic here
  console.log(`Placing order for ${quantity} ${productName}(s)`);
}