document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const productId = parseInt(params.get("id"));
    const mainContainer = document.getElementById("product-detail-main");

    if (!productId) {
        mainContainer.innerHTML = `<h2 style="text-align: center; margin-top: 4rem; color: #ef4444;">Product not found!</h2>`;
        return;
    }

    // `products` array is loaded from products.js
    const product = products.find(p => p.id === productId);

    if (!product) {
        mainContainer.innerHTML = `<h2 style="text-align: center; margin-top: 4rem; color: #ef4444;">Product not found!</h2>`;
        return;
    }

    mainContainer.innerHTML = `
        <div class="product-detail-container">
            <div class="product-detail-img">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-detail-info">
                <h1>${product.name}</h1>
                <div class="price">₹${product.price}</div>
                <p>${product.description}</p>
                <p><strong>Highlights:</strong></p>
                <ul style="margin-bottom: 2rem; padding-left: 1.5rem; color: #475569; line-height: 1.6;">
                    <li>High quality guarantee</li>
                    <li>Fast and secure delivery</li>
                    <li>1-year warranty included</li>
                </ul>
                <button onclick="addToCart(${product.id}, this)">Add To Cart</button>
            </div>
        </div>
    `;
});
