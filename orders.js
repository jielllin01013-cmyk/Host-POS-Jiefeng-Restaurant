function loadOrders() {
  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  const orderList = document.getElementById("orderList");
  const totalPrice = document.getElementById("totalPrice");

  orderList.innerHTML = "";
  let total = 0;

  orders.forEach((order, index) => {
    let li = document.createElement("li");
    li.textContent = `顧客 ${order.phone} - 訂單 ${index + 1}: ${order.items.join(", ")} | 總價: ${order.total} 元`;
    orderList.appendChild(li);
    total += order.total;
  });

  totalPrice.textContent = total + " 元";
}

document.getElementById("clearOrders").addEventListener("click", () => {
  localStorage.removeItem("orders");
  loadOrders();
});

window.addEventListener("storage", loadOrders);
window.addEventListener("load", loadOrders);
