function updateCartBadge() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let badge = document.getElementById("cart-badge");
    
    if (badge) {
        if (cart.length > 0) {
            badge.textContent = cart.length;
            badge.style.display = "inline-flex";
        } else {
            badge.style.display = "none";
        }
    }
}

// Inject Auth Modal into body
function injectAuthModal() {
    if (document.getElementById("auth-modal")) return;

    const modalHTML = `
        <div id="auth-modal" class="modal-overlay">
            <div class="modal-content">
                <button class="modal-close" onclick="closeAuthModal()">&times;</button>
                
                <!-- Login Form -->
                <div id="modal-login-section">
                    <h2 class="modal-title">Login</h2>
                    <div class="modal-form">
                        <input type="email" id="modalLoginEmail" placeholder="Email Address" required>
                        <input type="password" id="modalLoginPassword" placeholder="Password" required>
                        <button onclick="modalLogin()">Login</button>
                    </div>
                    <div class="modal-toggle-text">
                        Don't have an account? <a href="#" onclick="toggleAuthModal('register'); return false;">Register</a>
                    </div>
                </div>

                <!-- Register Form -->
                <div id="modal-register-section" style="display: none;">
                    <h2 class="modal-title">Register</h2>
                    <div class="modal-form">
                        <input type="text" id="modalRegName" placeholder="Full Name" required>
                        <input type="email" id="modalRegEmail" placeholder="Email Address" required>
                        <input type="password" id="modalRegPassword" placeholder="Password" required>
                        <button onclick="modalRegister()">Register</button>
                    </div>
                    <div class="modal-toggle-text">
                        Already have an account? <a href="#" onclick="toggleAuthModal('login'); return false;">Login</a>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Close when clicking outside modal content
    document.getElementById("auth-modal").addEventListener("click", function(e) {
        if (e.target === this) {
            closeAuthModal();
        }
    });
}

window.openAuthModal = function(type = 'login') {
    document.getElementById("auth-modal").classList.add("show");
    toggleAuthModal(type);
    // Close the dropdown menu if it's open
    const dropdown = document.querySelector(".dropdown-content");
    if (dropdown) dropdown.classList.remove("show");
};

window.closeAuthModal = function() {
    document.getElementById("auth-modal").classList.remove("show");
};

window.toggleAuthModal = function(type) {
    if (type === 'login') {
        document.getElementById("modal-login-section").style.display = "block";
        document.getElementById("modal-register-section").style.display = "none";
    } else {
        document.getElementById("modal-login-section").style.display = "none";
        document.getElementById("modal-register-section").style.display = "block";
    }
};

function updateAuthUI() {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    const userStr = localStorage.getItem("user");
    
    const userIconBtn = document.querySelector(".user-icon");
    const dropdownContent = document.querySelector(".dropdown-content");

    if (userIconBtn && dropdownContent) {
        if (isLoggedIn && userStr) {
            const user = JSON.parse(userStr);
            const firstLetter = user.name ? user.name.charAt(0).toUpperCase() : "U";
            
            userIconBtn.innerHTML = `<span class="user-avatar">${firstLetter}</span>`;
            
            dropdownContent.innerHTML = `
                <a href="#" style="font-weight: bold; pointer-events: none; color: var(--primary);">${user.name}</a>
                <hr style="border: 0; border-top: 1px solid var(--border-color); margin: 0.25rem 0;">
                <a href="orders.html">My Orders</a>
                <a href="#" onclick="logout(); return false;">Logout</a>
            `;
        } else {
            userIconBtn.innerHTML = `<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`;
            
            dropdownContent.innerHTML = `
                <a href="#" onclick="openAuthModal('login'); return false;">Login</a>
                <a href="#" onclick="openAuthModal('register'); return false;">Register</a>
            `;
        }

        // Toggle dropdown on click
        userIconBtn.onclick = function(e) {
            e.stopPropagation();
            dropdownContent.classList.toggle("show");
        };

        // Close dropdown when clicking outside
        document.addEventListener("click", function(e) {
            if (!userIconBtn.contains(e.target) && !dropdownContent.contains(e.target)) {
                dropdownContent.classList.remove("show");
            }
        });
    }
}

// Run on page load
document.addEventListener("DOMContentLoaded", () => {
    injectAuthModal();
    updateCartBadge();
    updateAuthUI();
});

// Logout Function
window.logout = function() {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    
    window.location.href = "index.html";
};
