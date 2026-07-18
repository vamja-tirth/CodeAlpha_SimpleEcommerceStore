// Register Function
window.modalRegister = async function() {
    const name = document.getElementById("modalRegName").value;
    const email = document.getElementById("modalRegEmail").value;
    const password = document.getElementById("modalRegPassword").value;

    if (!name || !email || !password) {
        alert("Please fill all fields");
        return;
    }

    try {
        const response = await fetch("http://localhost:5000/api/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, password })
        });

        const data = await response.json();

        if (response.ok) {
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data));
            localStorage.setItem("isLoggedIn", "true");
            
            // Close modal and update UI
            closeAuthModal();
            updateAuthUI();
        } else {
            alert(data.message || "Registration failed.");
        }
    } catch (error) {
        alert("Error connecting to server. Is the backend running?");
    }
};

// Login Function
window.modalLogin = async function() {
    const email = document.getElementById("modalLoginEmail").value;
    const password = document.getElementById("modalLoginPassword").value;

    if (!email || !password) {
        alert("Please fill all fields");
        return;
    }

    try {
        const response = await fetch("http://localhost:5000/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok) {
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data));
            localStorage.setItem("isLoggedIn", "true");
            
            // Close modal and update UI
            closeAuthModal();
            updateAuthUI();
        } else {
            alert(data.message || "Login failed");
            // If user not found, automatically switch to register tab
            if (data.message && data.message.includes('register')) {
                toggleAuthModal('register');
                document.getElementById("modalRegEmail").value = email;
            }
        }
    } catch (error) {
        alert("Error connecting to server. Is the backend running?");
    }
};

// Logout Function
function logout() {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    
    alert("Logged Out Successfully!");
    window.location.href = "login.html";
}