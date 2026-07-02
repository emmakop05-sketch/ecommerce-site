let defaultProducts = [

{
  id:1,
  name:"iPhone 15",
  price:1200,
  image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
},

{
  id:2,
  name:"Laptop",
  price:900,
  image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
},

{
  id:3,
  name:"Headphones",
  price:100,
  image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
}

];

if(!localStorage.getItem("products")){
  localStorage.setItem("products",JSON.stringify(defaultProducts));
}

let products = JSON.parse(localStorage.getItem("products"));

let productContainer = document.getElementById("products");

products.forEach(product => {

  productContainer.innerHTML += `

  <div class="card">

    <img src="${product.image}">

    <h3>${product.name}</h3>

    <p>$${product.price}</p>

    <button onclick="addToCart(${product.id})">
      Add To Cart
    </button>

  </div>

  `;
});

function addToCart(id){

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let product = products.find(p => p.id === id);

  cart.push(product);

  localStorage.setItem("cart",JSON.stringify(cart));

  alert("Product Added To Cart");
}