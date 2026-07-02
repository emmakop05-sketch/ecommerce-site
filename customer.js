let orders =
JSON.parse(localStorage.getItem("orders")) || [];

let orderList =
document.getElementById("orders");

orders.forEach(order => {

  orderList.innerHTML += `

  <li>
    ${order.name} - $${order.price}
  </li>

  `;
});