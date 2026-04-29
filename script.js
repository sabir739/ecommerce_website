let products = [
    { id: 1, name: "Laptop", price: 50000, desc: "High performance laptop" },
    { id: 2, name: "Phone", price: 20000, desc: "Smartphone device" },
    { id: 3, name: "Headphones", price: 2000, desc: "Noise cancelling" }
];

let cart = [];

// Load products
function displayProducts() {
    let container = document.getElementById("product-list");
    container.innerHTML = "";

    products.forEach(p => {
        container.innerHTML += `
            <div class="product">
                <h3>${p.name}</h3>
                <p>${p.desc}</p>
                <p>₹${p.price}</p>
                <button onclick="addToCart(${p.id})">Add to Cart</button>
            </div>
        `;
    });
}

// Add to cart
function addToCart(id) {
    let product = products.find(p => p.id === id);

    let item = cart.find(c => c.id === id);

    if (item) {
        item.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    updateCart();
}

// Remove item
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// Update cart UI
function updateCart() {
    let cartDiv = document.getElementById("cart-items");
    cartDiv.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        let itemTotal = item.price * item.qty;
        total += itemTotal;

        cartDiv.innerHTML += `
            <p>
                ${item.name} (x${item.qty}) = ₹${itemTotal}
                <button onclick="removeItem(${item.id})">Remove</button>
            </p>
        `;
    });

    document.getElementById("total").innerText = total;
}

// Checkout
function checkout() {
    let name = document.getElementById("name").value;

    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    document.getElementById("message").innerText =
        "Thank you " + name + "! Your order has been placed.";

    cart = [];
    updateCart();
}

// Init
displayProducts();