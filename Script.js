const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
        description: "Clear sound and comfortable design."
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "Electronics",
        price: 2199,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
        description: "Track your day smartly."
    },
    {
        id: 3,
        name: "Casual Backpack",
        category: "Fashion",
        price: 999,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700",
        description: "Useful for everyday travel."
    },
    {
        id: 4,
        name: "Classic Sneakers",
        category: "Fashion",
        price: 1799,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
        description: "Comfortable daily wear."
    },
    {
        id: 5,
        name: "Desk Lamp",
        category: "Home",
        price: 699,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700",
        description: "Perfect for your study table."
    },
    {
        id: 6,
        name: "Coffee Mug Set",
        category: "Home",
        price: 499,
        image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=700",
        description: "Stylish kitchen mugs."
    }
];

let cart = [];

function renderProducts() {

    let search = document.getElementById("searchBox").value.toLowerCase();
    let category = document.getElementById("categoryFilter").value;

    let filtered = products.filter(p =>
        p.name.toLowerCase().includes(search) &&
        (category === "All" || p.category === category)
    );

    let list = document.getElementById("productList");

    if (filtered.length === 0) {
        list.innerHTML = "<p>No products found.</p>";
        return;
    }

    list.innerHTML = filtered.map(p => `
        <div class="col-md-4">
            <div class="product-card">
                <img src="${p.image}" class="product-img">

                <div class="product-info">
                    <p class="product-category">${p.category}</p>
                    <h5>${p.name}</h5>
                    <p>${p.description}</p>

                    <p class="product-price">₹${p.price}</p>

                    <button class="btn btn-dark"
                        onclick="addToCart(${p.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join("");
}

function addToCart(id) {

    let item = cart.find(p => p.id === id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            ...products.find(p => p.id === id),
            quantity: 1
        });
    }

    updateCartCount();
    alert("Product added to cart!");
}

function updateCartCount() {

    let count = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    document.getElementById("cartCount").innerText = count;
}

function showCart() {

    let items = document.getElementById("cartItems");

    let total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    if (cart.length === 0) {
        items.innerHTML = "Your cart is empty.";
    } else {
        items.innerHTML = cart.map(item => `
            <div class="cart-row">
                <span>${item.name} x ${item.quantity}</span>

                <button class="btn btn-danger btn-sm"
                    onclick="removeItem(${item.id})">
                    Remove
                </button>
            </div>
        `).join("");
    }

    document.getElementById("cartTotal").innerText =
        "Total: ₹" + total;

    new bootstrap.Modal(
        document.getElementById("cartModal")
    ).show();
}

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    updateCartCount();
    showCart();
}

function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Your order has been placed successfully!");

    cart = [];
    updateCartCount();

    bootstrap.Modal.getInstance(
        document.getElementById("cartModal")
    ).hide();
}

renderProducts();
