const products = [
    {
        id: 1,
        name: "Laptop",
        price: 70000,
        image: "img/laptop.png",
        description: "Intel Core i5, 8GB RAM, 512GB SSD"
    },
    {
        id: 2,
        name: "Smart Phone",
        price: 25000,
        image: "img/smartphone.png",
        description: "6GB RAM, 128GB Storage"
    },
    {
        id: 3,
        name: "Headphones",
        price: 2000,
        image: "img/headphones.png",
        description: "Wireless Bluetooth Headphones"
    },
    {
        id: 4,
        name: "Smart Watch",
        price: 5000,
        image: "img/smartwatch.png",
        description: "Heart rate monitor, waterproof, 7-day battery"
    },
    {
        id: 5,
        name: "Wireless Mouse",
        price: 1500,
        image: "img/wireless_mouse.png",
        description: "Ergonomic design, adjustable DPI, 6 buttons"
    },
    {
        id: 6,
        name: "4K Monitor",
        price: 35000,
        image: "img/monitor.png",
        description: "27-inch IPS display, ultra-thin bezels, HDR support"
    }
];

const productsContainer = document.querySelector(".products");

if (productsContainer) {
    products.forEach(product => {
        productsContainer.innerHTML += `
            <div class="product-card">
                <a href="product-detail.html?id=${product.id}" style="text-decoration: none; color: inherit;">
                    <img src="${product.image}" alt="${product.name}">
                    <h3>${product.name}</h3>
                </a>
                <p><strong>₹${product.price}</strong></p>
                <p>${product.description}</p>
                <button onclick="addToCart(${product.id}, this)">
                    Add To Cart
                </button>
            </div>
        `;
    });
}

function addToCart(id, btn) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const product = products.find(item => item.id === id);

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));
    
    if (typeof updateCartBadge === 'function') {
        updateCartBadge();
    }
    
    if (btn) {
        const originalText = btn.innerHTML;
        btn.innerHTML = "Added! ✓";
        btn.style.backgroundColor = "#10b981"; // green color
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.backgroundColor = ""; // reset
        }, 1500);
    }
}