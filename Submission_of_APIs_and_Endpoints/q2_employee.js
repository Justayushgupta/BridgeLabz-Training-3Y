/**
 * Question 2: Employee Status Dashboard
 * Demonstrates XMLHttpRequest GET, optimistic UI updates, and XMLHttpRequest PATCH with failure reversal.
 */

const localFallbackEmployees = [
  { id: 1, name: "Sarah Jenkins", department: "Engineering", role: "Lead Architect", status: "active" },
  { id: 2, name: "Alex Chen", department: "DevOps", role: "Cloud Infrastructure Engineer", status: "active" },
  { id: 3, name: "Maria Rodriguez", department: "Design", role: "Senior UI/UX Designer", status: "inactive" },
  { id: 4, name: "David Kim", department: "Product", role: "Product Manager", status: "active" },
  { id: 5, name: "Priya Sharma", department: "Quality Assurance", role: "Automation Engineer", status: "inactive" },
  { id: 6, name: "James Wilson", department: "Security", role: "Cybersecurity Analyst", status: "active" }
];

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    initEmployeeDashboard();
  });
}

function initEmployeeDashboard() {
  const API_URL = 'http://localhost:3002/employees';
  const tableBody = document.getElementById('employeeTableBody');
  const btnReload = document.getElementById('btnReloadRoster');
  const toastBanner = document.getElementById('toastBanner');

  // Load roster on page initialization
  loadEmployeesViaXHR();

  if (btnReload) {
    btnReload.addEventListener('click', loadEmployeesViaXHR);
  }

  // 1. Fetch all employees using XMLHttpRequest (GET)
  function loadEmployeesViaXHR() {
    tableBody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:30px; color:#64748b;">Loading roster via XMLHttpRequest...</td></tr>`;

    const xhr = new XMLHttpRequest();
    xhr.open('GET', API_URL, true);
    xhr.timeout = 2000;

    xhr.onload = function () {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const employees = JSON.parse(xhr.responseText);
          renderTable(employees);
        } catch (e) {
          renderTable(localFallbackEmployees);
        }
      } else {
        renderTable(localFallbackEmployees);
      }
    };

    xhr.onerror = function () {
      // Fallback if local json-server port 3002 is not running
      renderTable(localFallbackEmployees);
      showToast('Loaded local fallback data (JSON server on :3002 offline).', 'toast-success');
    };

    xhr.ontimeout = function () {
      renderTable(localFallbackEmployees);
    };

    xhr.send();
  }

  // 2. Render Employee table rows
  function renderTable(employees) {
    tableBody.innerHTML = '';

    employees.forEach(emp => {
      const tr = document.createElement('tr');
      tr.id = `emp-row-${emp.id}`;

      const isActive = emp.status === 'active';
      const badgeClass = isActive ? 'badge-active' : 'badge-inactive';
      const btnClass = isActive ? 'btn-deactivate' : 'btn-activate';
      const btnText = isActive ? 'Deactivate' : 'Activate';

      tr.innerHTML = `
        <td><strong>#${emp.id}</strong></td>
        <td>${emp.name}</td>
        <td>${emp.department || 'General'}</td>
        <td>${emp.role || 'Staff'}</td>
        <td>
          <span class="status-badge ${badgeClass}" id="badge-${emp.id}">
            ● ${emp.status}
          </span>
        </td>
        <td>
          <button class="btn-toggle ${btnClass}" id="btn-toggle-${emp.id}" data-id="${emp.id}" data-current="${emp.status}">
            ${btnText}
          </button>
        </td>
      `;

      tableBody.appendChild(tr);

      // Attach click handler for status toggle
      const toggleBtn = tr.querySelector('.btn-toggle');
      toggleBtn.addEventListener('click', () => {
        handleToggleStatus(emp.id);
      });
    });
  }

  // 3. Optimistic update and XMLHttpRequest PATCH
  function handleToggleStatus(employeeId) {
    const badge = document.getElementById(`badge-${employeeId}`);
    const btn = document.getElementById(`btn-toggle-${employeeId}`);

    const previousStatus = btn.getAttribute('data-current');
    const newStatus = previousStatus === 'active' ? 'inactive' : 'active';

    // --- OPTIMISTIC UPDATE: Update UI instantly before server response ---
    applyUIStatus(employeeId, newStatus);
    showToast(`Optimistic update: Employee #${employeeId} set to "${newStatus}"`, 'toast-success');

    // --- XMLHttpRequest PATCH ---
    const xhr = new XMLHttpRequest();
    xhr.open('PATCH', `${API_URL}/${employeeId}`, true);
    xhr.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
    xhr.timeout = 2500;

    xhr.onload = function () {
      if (xhr.status >= 200 && xhr.status < 300) {
        showToast(`Server confirmed: Employee #${employeeId} status saved.`, 'toast-success');
      } else {
        // Revert UI on failure
        revertUI(employeeId, previousStatus, `Server error HTTP ${xhr.status}`);
      }
    };

    xhr.onerror = function () {
      // Revert UI on network failure
      revertUI(employeeId, previousStatus, 'Network connection failed.');
    };

    xhr.ontimeout = function () {
      revertUI(employeeId, previousStatus, 'Request timed out.');
    };

    xhr.send(JSON.stringify({ status: newStatus }));
  }

  function applyUIStatus(employeeId, status) {
    const badge = document.getElementById(`badge-${employeeId}`);
    const btn = document.getElementById(`btn-toggle-${employeeId}`);
    if (!badge || !btn) return;

    const isActive = status === 'active';
    badge.className = `status-badge ${isActive ? 'badge-active' : 'badge-inactive'}`;
    badge.textContent = `● ${status}`;

    btn.className = `btn-toggle ${isActive ? 'btn-deactivate' : 'btn-activate'}`;
    btn.textContent = isActive ? 'Deactivate' : 'Activate';
    btn.setAttribute('data-current', status);
  }

  function revertUI(employeeId, originalStatus, errorReason) {
    applyUIStatus(employeeId, originalStatus);
    showToast(`⚠️ Update failed (${errorReason})! Reverted to "${originalStatus}".`, 'toast-error');
  }

  function showToast(message, typeClass) {
    if (!toastBanner) return;
    toastBanner.className = `toast-banner ${typeClass}`;
    toastBanner.textContent = message;
    toastBanner.style.display = 'block';

    clearTimeout(toastBanner._timer);
    toastBanner._timer = setTimeout(() => {
      toastBanner.style.display = 'none';
    }, 3500);
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { initEmployeeDashboard, localFallbackEmployees };
}
