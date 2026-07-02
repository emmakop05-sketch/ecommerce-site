function loadProducts(){

  let products =
  JSON.parse(localStorage.getItem("products")) || [];

  let adminProducts =
  document.getElementById("adminProducts");

  adminProducts.innerHTML = "";

  products.forEach((product,index)=>{

    adminProducts.innerHTML += `

    <div class="card">

      <img src="${product.image}">

      <h3>${product.name}</h3>

      <p>$${product.price}</p>

      <button onclick="deleteProduct(${index})">
        Delete
      </button>

    </div>

    `;
  });

}

function addProduct(){

  let name =
  document.getElementById("name").value;

  let price =
  document.getElementById("price").value;

  let image =
  document.getElementById("image").value;

  let products =
  JSON.parse(localStorage.getItem("products")) || [];

  products.push({

    id:Date.now(),

    name:name,

    price:price,

    image:image

  });

  localStorage.setItem(
    "products",
    JSON.stringify(products)
  );

  loadProducts();

  alert("Product Added");

}

function deleteProduct(index){

  let products =
  JSON.parse(localStorage.getItem("products")) || [];

  products.splice(index,1);

  localStorage.setItem(
    "products",
    JSON.stringify(products)
  );

  loadProducts();

}

loadProducts();