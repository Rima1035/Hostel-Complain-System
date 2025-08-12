   // Example Warden credentials (replace with your actual authentication logic)
        const validWarden = {
            username: "warden123",
            password: "wardenpass",
            email: "warden@example.com",
            phone: "9876543210",
            wardenid: "W001",
            block: "A"
        };
s
        // Handle form submit
        document.getElementById("wardenLoginForm").addEventListener("submit", function (event) {
            event.preventDefault(); // prevent default form submission

            // Get input values
            const username = document.getElementById("username").value;
            const password = document.getElementById("password").value;
            const email = document.getElementById("email").value;
            const phone = document.getElementById("phone").value;
            const wardenid = document.getElementById("wardenid").value;
            const block = document.getElementById("block").value;

            // Simple authentication check
            if (
                username === validWarden.username &&
                password === validWarden.password &&
                email === validWarden.email &&
                phone === validWarden.phone &&
                wardenid === validWarden.wardenid &&
                block === validWarden.block
            ) {
                alert("Login Successful!");
                window.location.href = "Wardendash.html"; // Redirect to warden dashboard
            } else {
                alert("Invalid credentials. Please check your inputs.");
            }
        });