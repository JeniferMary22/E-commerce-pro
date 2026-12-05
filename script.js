
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 1500,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "Electronics",
        price: 2500,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 3,
        name: "Running Shoes",
        category: "Fashion",
        price: 1200,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 4,
        name: "Handbag",
        category: "Fashion",
        price: 1800,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
    },
    {
        id: 5,
        name: "Table Lamp",
        category: "Home",
        price: 900,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500"
    },
    {
        id: 6,
        name: "Coffee Maker",
        category: "Home",
        price: 2200,
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500"
    },
    {
        id: 7,
        name: "Camera",
        category: "Electronics",
        price: 4500,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
    },
    {
        id: 8,
        name: "Sunglasses",
        category: "Fashion",
        price: 799,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    }
];

let cart = [];
let activeCategory = "All";

const money = price =>
    new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(price);

function displayProducts() {

    const search = document
        .getElementById("search-input")
        .value.toLowerCase();

    const filtered = products.filter(product =>
        (activeCategory === "All" ||
         product.category === activeCategory) &&
        product.name.toLowerCase().includes(search)
    );

    const grid = document.getElementById("product-grid");

    if (filtered.length === 0) {
        grid.innerHTML = "<p>No products found.</p>";
        return;
    }

    grid.innerHTML = filtered.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${money(product.price)}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `).join("");
}

function addToCart(id) {

    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }

    displayCart();
}

function displayCart() {

    const cartItems = document.getElementById("cart-items");

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    } else {
        cartItems.innerHTML = cart.map(item => {

            total += item.price * item.quantity;
            count += item.quantity;

            return `
                <div class="cart-item">
                    <span>
                        ${item.name} - ${money(item.price)}
                    </span>

                    <div>
                        <button onclick="changeQuantity(${item.id}, -1)">−</button>

                        ${item.quantity}

                        <button onclick="changeQuantity(${item.id}, 1)">+</button>

                        <button onclick="removeItem(${item.id})">
                            Remove
                        </button>
                    </div>
                </div>
            `;
        }).join("");
    }

    document.getElementById("cart-total").textContent =
        money(total);

    document.getElementById("cart-count").textContent =
        count;
}

function changeQuantity(id, amount) {

    const item = cart.find(p => p.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        displayCart();
    }
}

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    displayCart();
}

document.getElementById("search-input")
    .addEventListener("input", displayProducts);

document.getElementById("category-filters")
    .addEventListener("click", event => {

        if (!event.target.dataset.category) return;

        activeCategory = event.target.dataset.category;

        document.querySelectorAll("#category-filters button")
            .forEach(button => {
                button.classList.toggle(
                    "active",
                    button === event.target
                );
            });

        displayProducts();
    });

document.getElementById("checkout-button")
    .addEventListener("click", () => {

        if (cart.length === 0) {
            alert("Your cart is empty!");
        } else {
            alert("Thank you for shopping with ShopEasy!");
            cart = [];
            displayCart();
        }
    });

displayProducts();
displayCart();
 