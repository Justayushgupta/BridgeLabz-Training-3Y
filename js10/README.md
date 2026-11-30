# Assignment 10: Submission of APIs and Endpoints

Comprehensive, production-grade solutions for **Assignment 10: APIs and Endpoints**, utilizing separate JSON Server database files (`db1.json` through `db6.json`), distinct ports (3001 through 3006), and standard HTTP client technologies (jQuery AJAX, XMLHttpRequest, Fetch, Promise.all, and Axios).

---

## 📋 Table of Contents & Question Directory

| Question | Topic | Endpoint & Port | HTTP Client | Implementation Files | Key Features |
|---|---|---|---|---|---|
| **Q1** | Real-Time Live Search | `http://localhost:3001/products?q=val` | jQuery AJAX | [`q1_search.html`](q1_search.html), [`q1_search.js`](q1_search.js), [`db1.json`](db1.json) | Instant keystroke search, debounce, loading spinner, "No products found" empty state |
| **Q2** | Employee Status Dashboard | `http://localhost:3002/employees/{id}` | XMLHttpRequest | [`q2_employee.html`](q2_employee.html), [`q2_employee.js`](q2_employee.js), [`db2.json`](db2.json) | XHR GET roster, optimistic UI updates, XHR PATCH status toggle, automatic rollback on failure |
| **Q3** | Task Manager With Filters | `http://localhost:3003/tasks?priority=...` | jQuery AJAX | [`q3_tasks.html`](q3_tasks.html), [`q3_tasks.js`](q3_tasks.js), [`db3.json`](db3.json) | Query parameters filtering (Low, Medium, High, Completed), checkbox PATCH completion toggle |
| **Q4** | Multi-API Dashboard | `http://localhost:3004/users`, `/orders`, `/products` | Fetch + `Promise.all` | [`q4_dashboard.html`](q4_dashboard.html), [`q4_dashboard.js`](q4_dashboard.js), [`db4.json`](db4.json) | Concurrent API fetching, animated placeholder skeletons, partial failure warning banner |
| **Q5** | College Timetable Viewer | `http://localhost:3005/timetable?day=...` | Fetch API | [`q5_timetable.html`](q5_timetable.html), [`q5_timetable.js`](q5_timetable.js), [`db5.json`](db5.json) | Weekday schedule selector, dynamic timetable cards (Subject, Faculty, Time), "No classes today" state |
| **Q6** | User Registration With Duplicate Check | `http://localhost:3006/users?email=...` | Axios (GET + POST) | [`q6_register.html`](q6_register.html), [`q6_register.js`](q6_register.js), [`db6.json`](db6.json) | Pre-flight duplicate email check with Axios GET, conditional rejection, Axios POST creation |

---

## 🛠️ How to Run JSON Server Instances

Each question uses its dedicated JSON Server database on a dedicated port:

```bash
# Question 1: Products search (Port 3001)
npx json-server --watch db1.json --port 3001

# Question 2: Employee status (Port 3002)
npx json-server --watch db2.json --port 3002

# Question 3: Task manager (Port 3003)
npx json-server --watch db3.json --port 3003

# Question 4: Multi-API dashboard (Port 3004)
npx json-server --watch db4.json --port 3004

# Question 5: Timetable viewer (Port 3005)
npx json-server --watch db5.json --port 3005

# Question 6: User registration (Port 3006)
npx json-server --watch db6.json --port 3006
```

Or run all 6 simultaneously using the included runner:
```bash
node server.js
```

### Standalone Browser Execution
Each solution includes a built-in fallback simulation mode. If the web pages are opened directly via `file:///` or Live Server without running `json-server`, the interfaces automatically load mock data with full interactive functionality.
