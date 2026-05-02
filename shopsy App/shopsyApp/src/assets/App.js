function showPage(page){

const content = document.getElementById("content");

if(page === "home"){
content.innerHTML = `
<h2>Welcome to ShopEasy</h2>
<p>Best ecommerce store</p>
`;
}

else if(page === "products"){
content.innerHTML = `
<h2>Products</h2>

<div class="card">
<h3>Shoes</h3>
<p>₹999</p>
</div>

<div class="card">
<h3>Watch</h3>
<p>₹1499</p>
</div>
`;
}

else if(page === "cart"){
content.innerHTML = `
<h2>Your Cart</h2>
<p>No items added</p>
`;
}

else if(page === "login"){
content.innerHTML = `
<h2>Login</h2>
<input type="text" placeholder="Username"><br><br>
<input type="password" placeholder="Password"><br><br>
<button>Login</button>
`;
}

}

showPage('home');