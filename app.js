// REGISTER SERVICE WORKER

if ('serviceWorker' in navigator) {

navigator.serviceWorker.register('service-worker.js');

}

// LOAD CART

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// SAVE CART

function saveCart() {

localStorage.setItem("cart", JSON.stringify(cart));

}


// ADD TO CART (CREATE)

function addToCart(name, price) {

let existingItem = cart.find(item => item.name === name);

if (existingItem) {

existingItem.quantity++;

}

else {

cart.push({

name: name,
price: price,
quantity: 1

});

}

updateCart();

}


// UPDATE CART (READ)

function updateCart() {

let cartItems = document.getElementById("cart-items");

let total = 0;

cartItems.innerHTML = "";

cart.forEach((item, index) => {

let li = document.createElement("li");

li.innerHTML = `

${item.name} - ₹${item.price}

<br>

Qty:

<button onclick="decreaseQty(${index})">-</button>

${item.quantity}

<button onclick="increaseQty(${index})">+</button>

<button onclick="removeItem(${index})">
Delete
</button>

`;

cartItems.appendChild(li);

total += item.price * item.quantity;

});

document.getElementById("cart-count").innerText = cart.length;

document.getElementById("total-price").innerText = total;

saveCart();

}


// UPDATE (INCREASE)

function increaseQty(index) {

cart[index].quantity++;

updateCart();

}


// UPDATE (DECREASE)

function decreaseQty(index) {

if (cart[index].quantity > 1) {

cart[index].quantity--;

}

else {

removeItem(index);

}

updateCart();

}


// DELETE

function removeItem(index) {

cart.splice(index, 1);

updateCart();

}


// OPEN CART

function openCart() {

document.getElementById("cartModal").style.display = "block";

}


// CLOSE CART

function closeCart() {

document.getElementById("cartModal").style.display = "none";

}


// PRINT BILL

function printBill() {

let printContent = document.getElementById("cartModal").innerHTML;

let originalContent = document.body.innerHTML;

document.body.innerHTML = printContent;

window.print();

document.body.innerHTML = originalContent;

location.reload();

}


// CHECKOUT

function checkout() {

if (cart.length === 0) {

alert("Cart is empty!");

return;

}

alert("Order Placed Successfully!");

cart = [];

saveCart();

updateCart();

closeCart();

}


// DARK MODE

function toggleDarkMode() {

document.body.classList.toggle("dark");

}


// LOAD CART

window.onload = function () {

updateCart();

};


// INSTALL BUTTON

let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {

e.preventDefault();

deferredPrompt = e;

document.getElementById("installBtn").style.display = "block";

});

document.getElementById("installBtn").addEventListener('click', () => {

deferredPrompt.prompt();

});