/**
 * Question 4: Multi-API Dashboard
 * Demonstrates Fetch + Promise.all concurrency, placeholder skeleton loaders, and error state handling.
 */

const localFallbackDashboard = {
  users: [
    { id: 1, name: "Alice Johnson" },
    { id: 2, name: "Bob Builder" },
    { id: 3, name: "Carol Martinez" },
    { id: 4, name: "Daniel White" },
    { id: 5, name: "Eva Green" }
  ],
  orders: [
    { id: 101, total: 1250.00 },
    { id: 102, total: 349.99 },
    { id: 103, total: 89.50 },
    { id: 104, total: 2400.00 },
    { id: 105, total: 512.25 },
    { id: 106, total: 199.00 }
  ],
  products: [
    { id: 201, name: "Cloud Storage 1TB" },
    { id: 202, name: "Developer License Pro" },
    { id: 203, name: "Security Audit Package" },
    { id: 204, name: "Database Replication Node" },
    { id: 205, name: "Continuous Monitoring Agent" }
  ]
};

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    initDashboard();
  });
}

function initDashboard() {
  const BASE_URL = 'http://localhost:3004';
  const usersEl = document.getElementById('usersValue');
  const ordersEl = document.getElementById('ordersValue');
  const productsEl = document.getElementById('productsValue');
  const warningBanner = document.getElementById('warningBanner');

  const btnReload = document.getElementById('btnReloadAll');
  const btnFailure = document.getElementById('btnSimulateFailure');

  // Load all 3 endpoints simultaneously on startup
  fetchDashboardMetrics(false);

  if (btnReload) {
    btnReload.addEventListener('click', () => fetchDashboardMetrics(false));
  }

  if (btnFailure) {
    btnFailure.addEventListener('click', () => fetchDashboardMetrics(true));
  }

  // 1. Fetch using Promise.all to load /users, /orders, /products simultaneously
  function fetchDashboardMetrics(simulateFailure = false) {
    showSkeletons();
    warningBanner.style.display = 'none';

    // If simulating failure, point one endpoint to an invalid URL
    const usersUrl = `${BASE_URL}/users`;
    const ordersUrl = simulateFailure ? `${BASE_URL}/invalid_endpoint_failure` : `${BASE_URL}/orders`;
    const productsUrl = `${BASE_URL}/products`;

    const fetchUsers = fetch(usersUrl).then(res => {
      if (!res.ok) throw new Error(`Users API error: ${res.status}`);
      return res.json();
    });

    const fetchOrders = fetch(ordersUrl).then(res => {
      if (!res.ok) throw new Error(`Orders API error: ${res.status}`);
      return res.json();
    });

    const fetchProducts = fetch(productsUrl).then(res => {
      if (!res.ok) throw new Error(`Products API error: ${res.status}`);
      return res.json();
    });

    // Use Promise.all to load all 3 simultaneously
    Promise.all([fetchUsers, fetchOrders, fetchProducts])
      .then(([users, orders, products]) => {
        // Successful response for all 3 endpoints
        setTimeout(() => {
          renderMetrics(users.length, orders.length, products.length);
        }, 300); // Brief delay to show transition
      })
      .catch(err => {
        // If ANY API fails, show warning banner: "Some data could not be loaded."
        setTimeout(() => {
          warningBanner.style.display = 'flex';
          // Fallback to local data so the dashboard still displays metrics
          renderMetrics(
            localFallbackDashboard.users.length,
            localFallbackDashboard.orders.length,
            localFallbackDashboard.products.length
          );
        }, 300);
      });
  }

  function showSkeletons() {
    [usersEl, ordersEl, productsEl].forEach(el => {
      el.classList.add('skeleton', 'skeleton-value');
      el.textContent = '';
    });
  }

  function renderMetrics(userCount, orderCount, productCount) {
    [usersEl, ordersEl, productsEl].forEach(el => {
      el.classList.remove('skeleton', 'skeleton-value');
    });

    usersEl.textContent = userCount;
    ordersEl.textContent = orderCount;
    productsEl.textContent = productCount;
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { initDashboard, localFallbackDashboard };
}
