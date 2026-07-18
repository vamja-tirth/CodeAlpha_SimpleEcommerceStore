document.addEventListener("DOMContentLoaded", async () => {
    const ordersContainer = document.getElementById("orders-container");
    const token = localStorage.getItem("token");

    if (!token) {
        ordersContainer.innerHTML = `
            <h2>My Orders</h2>
            <p>Please login to view your orders.</p>
            <button onclick="window.location.href='index.html'" style="margin-top: 1rem;">Go to Home</button>
        `;
        return;
    }

    try {
        const response = await fetch("http://localhost:5000/api/orders/myorders", {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error("Failed to fetch orders");
        }

        const orders = await response.json();

        if (orders.length === 0) {
            ordersContainer.innerHTML = `
                <h2>My Orders</h2>
                <p>You haven't placed any orders yet.</p>
                <button onclick="window.location.href='product.html'" style="margin-top: 1rem;">Start Shopping</button>
            `;
            return;
        }

        let html = `<h2>My Orders</h2>`;

        // Reverse to show newest orders first
        orders.reverse().forEach((order, index) => {
            const date = new Date(order.createdAt).toLocaleDateString('en-IN', {
                year: 'numeric', month: 'long', day: 'numeric',
                hour: '2-digit', minute:'2-digit'
            });

            let itemsHtml = order.orderItems.map(item => `
                <div style="display: flex; gap: 1rem; align-items: center; margin-bottom: 1rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                    <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: contain; background: white; border-radius: 8px;">
                    <div style="flex: 1;">
                        <h4 style="margin: 0; font-size: 1rem;">${item.name}</h4>
                        <p style="margin: 0; color: var(--text-muted); font-size: 0.9rem;">Qty: ${item.qty} × ₹${item.price}</p>
                    </div>
                    <div style="font-weight: 600; color: var(--primary);">
                        ₹${item.qty * item.price}
                    </div>
                </div>
            `).join('');

            html += `
                <div style="background: var(--bg-color); border: 1px solid var(--border-color); border-radius: var(--radius); padding: 1.5rem; margin-top: 2rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 2px solid var(--border-color);">
                        <div>
                            <span style="background: var(--primary); color: white; padding: 0.25rem 0.75rem; border-radius: 50px; font-size: 0.85rem; font-weight: bold; margin-right: 0.5rem;">Order #${orders.length - index}</span>
                            <span style="color: var(--text-muted); font-size: 0.9rem;">${date}</span>
                        </div>
                        <div style="font-size: 1.25rem; font-weight: bold;">
                            Total: <span style="color: var(--primary);">₹${order.totalPrice}</span>
                        </div>
                    </div>
                    ${itemsHtml}
                    <div style="text-align: right; margin-top: 1rem;">
                        <span style="display: inline-block; padding: 0.5rem 1rem; background: #dcfce7; color: #166534; font-weight: 600; border-radius: 8px; font-size: 0.9rem;">
                            ✓ Successfully Processed
                        </span>
                    </div>
                </div>
            `;
        });

        ordersContainer.innerHTML = html;

    } catch (error) {
        console.error(error);
        ordersContainer.innerHTML = `
            <h2>My Orders</h2>
            <p style="color: #ef4444;">Failed to load orders. Please make sure the server is running.</p>
        `;
    }
});
