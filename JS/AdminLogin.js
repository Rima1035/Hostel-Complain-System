 const validAdmin = {
      username: "admin123",
      password: "adminpass",
      email: "admin@example.com",
      adminid: "A001",
      phone: "9876543210"
    };

    // Form submit event listener
    document.getElementById("adminLoginForm").addEventListener("submit", function(event) {
      event.preventDefault(); // prevent page reload

      // Get input values
      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;
      const email = document.getElementById("email").value;
      const adminid = document.getElementById("adminid").value;
      const phone = document.getElementById("phone").value;

      // Check credentials
      if (
        username === validAdmin.username &&
        password === validAdmin.password &&
        email === validAdmin.email &&
        adminid === validAdmin.adminid &&
        phone === validAdmin.phone
      ) {
        alert("Login Successful!");
        window.location.href = "admin-dashboard.html"; // Redirect to Admin Dashboard
      } else {
        alert("Invalid credentials. Please check your inputs.");
      }
    });