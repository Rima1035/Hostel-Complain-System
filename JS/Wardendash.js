   // Sidebar toggle
    function toggleSidebar() {
      document.getElementById("sidebar").classList.toggle("active");
    }

    // Profile dropdown toggle
    function toggleDropdown() {
      document.getElementById("profileDropdown").classList.toggle("show");
    }

    // Close dropdown when clicking outside
    document.addEventListener("click", function(event) {
      const profile = document.querySelector(".warden-profile");
      const dropdown = document.getElementById("profileDropdown");
      if (!profile.contains(event.target)) {
        dropdown.classList.remove("show");
      }
    });

    // Mark complaint as resolved
    function markResolved(button) {
      const row = button.closest("tr");
      row.querySelector(".status").textContent = "resolved";
      row.querySelector(".status").className = "status resolved";
      button.textContent = "Resolved";
      button.disabled = true;
      alert("Complaint marked as resolved!");
    }