 <script>
        // Future Backend Integration:
        // You can later use fetch('/api/login') to handle real login requests.

        document.querySelectorAll(".panel").forEach(panel = {
            panel.addEventListener("click", function (event) {
                // Redirect to the login page based on panel type
                const type = panel.dataset.panel;

                switch (type) {
                    case "student":
                        window.location.href = "StudentLogin.html";
                        break;
                    case "warden":
                        window.location.href = "WardenLogin.html";
                        break;
                    case "admin":
                        window.location.href = "AdminLogin.html";
                        break;
                }
            })
        });
    </script>