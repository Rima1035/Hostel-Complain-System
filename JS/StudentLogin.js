  const form = document.getElementById('studentLoginForm');
    const errorMsg = document.getElementById('errorMsg');

    function showError(message) {
      errorMsg.textContent = message;
      errorMsg.classList.remove('hidden');
    }

    function hideError() {
      errorMsg.classList.add('hidden');
    }

    function validateEmail(email) {
      return /^[\w.-]+@[\w.-]+\.(edu|ac\.in)$/i.test(email);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const username = document.getElementById('username').value.trim();
      const password = document.getElementById('password').value.trim();
      const email = document.getElementById('email').value.trim();
      const hostelId = document.getElementById('hostelId').value.trim();
      const block = document.getElementById('block').value.trim();
      const phone = document.getElementById('phone').value.trim();

      // Validation
      if (!username || !password || !email || !hostelId || !block || !phone) {
        showError('All fields are required!');
        return;
      }

      if (password.length < 6) {
        showError('Password must be at least 6 characters!');
        return;
      }

      if (!validateEmail(email)) {
        showError('Enter a valid educational email (e.g., user@college.edu or .ac.in)');
        return;
      }

      if (!/^\d{10}$/.test(phone)) {
        showError('Phone number must be 10 digits!');
        return;
      }

      // ✅ All validations passed
      hideError();
      alert('Login successful! Redirecting to Student Dashboard...');
      window.location.href = "Studentdash.html"; // Redirect to dashboard
    });