// Sample recent complaints
    const complaints = [
      { id: "C-101", type: "Water Leakage", status: "pending" },
      { id: "C-102", type: "Food Quality", status: "resolved" },
      { id: "C-103", type: "Electricity", status: "in-progress" }
    ];

    // Display complaints dynamically
    function displayComplaints() {
      const list = document.getElementById('complaint-list');
      list.innerHTML = "";
      complaints.forEach(c => {
        const li = document.createElement('li');
        li.textContent = `${c.id} - ${c.type} (${c.status})`;
        list.appendChild(li);
      });
    }

    // Show the complaint form
    function openForm() {
      document.getElementById("complaintForm").style.display = "block";
    }

    // Close the complaint form
    function closeForm() {
      document.getElementById("complaintForm").style.display = "none";
    }

    // Submit complaint
    function submitComplaint() {
      const text = document.getElementById("complaintText").value;
      if (text.trim() === "") {
        alert("Please enter a complaint!");
        return;
      }
      const newId = "C-" + (complaints.length + 101);
      complaints.push({ id: newId, type: text, status: "pending" });
      displayComplaints();
      closeForm();
      alert("Complaint submitted successfully!");
    }

    // Quick actions
    function viewMyComplaints() {
      alert("Redirecting to My Complaints page...");
    }

    function editProfile() {
      alert("Redirecting to Edit Profile...");
    }

    function logout() {
      alert("Logged out successfully!");
    }

    // Initialize page
    displayComplaints();