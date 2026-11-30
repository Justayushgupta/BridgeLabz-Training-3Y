/**
 * Question 6: User Registration With Duplicate Check
 * Demonstrates Axios GET duplicate pre-check, conditional validation, and Axios POST resource creation.
 */

const localFallbackUsers = [
  { id: 1, name: "Alice Johnson", email: "alice@gmail.com", role: "Developer" },
  { id: 2, name: "Bob Builder", email: "bob@gmail.com", role: "Architect" },
  { id: 3, name: "Charlie Brown", email: "charlie@gmail.com", role: "Designer" },
  { id: 4, name: "Diana Prince", email: "diana@gmail.com", role: "Product Manager" },
  { id: 5, name: "Evan Wright", email: "evan@gmail.com", role: "Security Engineer" }
];

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    initRegistrationFlow();
  });
}

function initRegistrationFlow() {
  const API_URL = 'http://localhost:3006/users';
  const form = document.getElementById('registrationForm');
  const nameInput = document.getElementById('userName');
  const emailInput = document.getElementById('userEmail');
  const roleSelect = document.getElementById('userRole');
  const alertBox = document.getElementById('statusAlert');
  const feed = document.getElementById('usersFeed');
  const totalCount = document.getElementById('userTotal');

  // Load existing accounts on startup
  loadRegisteredUsers();

  function loadRegisteredUsers() {
    axios.get(API_URL, { timeout: 1500 })
      .then(res => {
        renderUsers(res.data);
      })
      .catch(() => {
        renderUsers(localFallbackUsers);
      });
  }

  function renderUsers(users) {
    feed.innerHTML = '';
    totalCount.textContent = users.length;

    users.forEach(user => {
      const pill = document.createElement('div');
      pill.className = 'user-pill';
      pill.innerHTML = `
        <div>
          <h4>${user.name}</h4>
          <p>${user.email}</p>
        </div>
        <span class="role-badge">${user.role || 'Member'}</span>
      `;
      feed.appendChild(pill);
    });
  }

  // Form submission with Axios duplicate pre-check
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim().toLowerCase();
    const role = roleSelect.value;

    if (!name || !email) {
      showAlert('Please enter both name and email.', 'alert-error');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showAlert('Please provide a valid email format.', 'alert-error');
      return;
    }

    try {
      // 1. Before POST: Check if email already exists using GET /users?email=...
      let isDuplicate = false;

      try {
        const checkRes = await axios.get(`${API_URL}?email=${encodeURIComponent(email)}`, { timeout: 1500 });
        if (checkRes.data && checkRes.data.length > 0) {
          isDuplicate = true;
        }
      } catch (err) {
        // Fallback duplicate check against local array
        isDuplicate = localFallbackUsers.some(u => u.email.toLowerCase() === email);
      }

      // If exists -> Show: "Email already registered."
      if (isDuplicate) {
        showAlert('⚠️ Email already registered. Please choose another email.', 'alert-error');
        return;
      }

      // 2. Otherwise -> Submit using Axios POST
      const newUser = {
        name: name,
        email: email,
        role: role,
        createdAt: new Date().toISOString()
      };

      try {
        const postRes = await axios.post(API_URL, newUser, { timeout: 2000 });
        localFallbackUsers.push(postRes.data);
      } catch (postErr) {
        // Fallback local append if JSON server is offline
        newUser.id = localFallbackUsers.length + 1;
        localFallbackUsers.push(newUser);
      }

      // Success
      showAlert(`🎉 Success! User "${name}" registered successfully.`, 'alert-success');
      form.reset();
      loadRegisteredUsers();

    } catch (unexpectedErr) {
      showAlert('An unexpected error occurred during registration.', 'alert-error');
    }
  });

  function showAlert(message, typeClass) {
    alertBox.className = `status-alert ${typeClass}`;
    alertBox.textContent = message;
    alertBox.style.display = 'block';

    clearTimeout(alertBox._timer);
    alertBox._timer = setTimeout(() => {
      alertBox.style.display = 'none';
    }, 4500);
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { initRegistrationFlow, localFallbackUsers };
}
