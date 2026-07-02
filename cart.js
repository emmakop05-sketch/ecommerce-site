let cart =
JSON.parse(localStorage.getItem("cart")) || [];

let cartItems =
document.getElementById("cartItems");

let total = 0;

cart.forEach(item => {

  total += Number(item.price);

  cartItems.innerHTML += `

  <div>

    <h3>${item.name}</h3>

    <p>$${item.price}</p>

  </div>

  `;
});

document.getElementById("total").innerText =
"Total: $" + total;

function checkout(){

  localStorage.setItem(
    "orders",
    JSON.stringify(cart)
  );

  localStorage.removeItem("cart");

  alert("Order Placed Successfully");

  location.reload();
}