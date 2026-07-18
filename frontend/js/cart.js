// Get Cart Data From Local Storage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartContainer = document.querySelector(".cart-container");

if (cart.length === 0) {
    cartContainer.innerHTML = `
        <h2>Shopping Cart</h2>
        <p>Your cart is empty.</p>
    `;
} else {
    // Group items by ID
    let groupedCart = {};
    cart.forEach(item => {
        if (!groupedCart[item.id]) {
            groupedCart[item.id] = { ...item, qty: 0 };
        }
        groupedCart[item.id].qty += 1;
    });

    let total = 0;
    let html = `<h2>Shopping Cart</h2>`;

    Object.values(groupedCart).forEach(product => {
        let itemTotal = product.price * product.qty;
        total += itemTotal;

        html += `
            <div class="cart-item">
                <div class="cart-item-details" style="display: flex; gap: 1.5rem; align-items: center; flex: 1;">
                    <img src="${product.image}" alt="${product.name}" class="cart-item-img">
                    <div class="cart-item-info">
                        <h3 style="margin-bottom: 0.25rem;">${product.name}</h3>
                        <p style="color: var(--primary); font-weight: 600; margin-bottom: 0.5rem;">Price: ₹${product.price}</p>
                        <div style="display: flex; align-items: center; gap: 1rem;">
                            <button onclick="updateQuantity(${product.id}, -1)" style="padding: 0.2rem 0.6rem; background: #e2e8f0; color: #0f172a; border-radius: 4px;">-</button>
                            <span style="font-weight: bold; min-width: 20px; text-align: center;">${product.qty}</span>
                            <button onclick="updateQuantity(${product.id}, 1)" style="padding: 0.2rem 0.6rem; background: #e2e8f0; color: #0f172a; border-radius: 4px;">+</button>
                        </div>
                    </div>
                </div>
                <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 1rem;">
                    <p style="font-weight: 700; font-size: 1.1rem;">₹${itemTotal}</p>
                    <button class="remove-btn" onclick="removeFromCart(${product.id})">
                        Remove
                    </button>
                </div>
            </div>
        `;
    });

    html += `
        <div style="border-top: 2px solid var(--border-color); margin-top: 1rem; padding-top: 1.5rem; display: flex; justify-content: space-between; align-items: center;">
            <h3 style="font-size: 1.5rem;">Total:</h3>
            <h3 style="font-size: 1.5rem; color: var(--primary);">₹${total}</h3>
        </div>
        <div style="text-align: right; margin-top: 2rem;">
            <button onclick="checkout()" style="padding: 1rem 3rem; font-size: 1.1rem; border-radius: 50px;">
                Checkout
            </button>
        </div>
    `;

    cartContainer.innerHTML = html;
}

// Update Quantity
function updateQuantity(id, change) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (change > 0) {
        const product = cart.find(item => item.id === id);
        if (product) cart.push(product);
    } else if (change < 0) {
        const index = cart.findIndex(item => item.id === id);
        if (index > -1) cart.splice(index, 1);
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
}

// Remove Product
function removeFromCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
}

// Checkout
async function checkout() {
    const token = localStorage.getItem("token");

    if (!token) {
        // Open modal instead of alert/redirect
        if (typeof openAuthModal === 'function') {
            openAuthModal('login');
        } else {
            window.location.href = "login.html";
        }
        return;
    }

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let groupedCart = {};
    cart.forEach(item => {
        if (!groupedCart[item.id]) {
            groupedCart[item.id] = { ...item, qty: 0 };
        }
        groupedCart[item.id].qty += 1;
    });

    const totalPrice = cart.reduce((acc, item) => acc + item.price, 0);

    const orderItems = Object.values(groupedCart).map(item => ({
        name: item.name,
        qty: item.qty,
        image: item.image,
        price: item.price,
        product: item._id || "6697de5c3d0b2848c7c91e4a"
    }));

    try {
        const response = await fetch("http://localhost:5000/api/orders", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                orderItems,
                totalPrice
            })
        });

        const data = await response.json();

        if (response.ok) {
            localStorage.removeItem("cart");
            location.reload();
        } else {
            alert(data.message || "Failed to place order.");
        }
    } catch (error) {
        alert("Error connecting to server. Is the backend running?");
    }
}