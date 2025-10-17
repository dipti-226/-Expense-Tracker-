const API_URL = "http://localhost:5000/api";

// Sign Up
document.getElementById("signupForm")?.addEventListener("submit", async e => {
  e.preventDefault();
  const username = username.value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  await fetch(`${API_URL}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password })
  });
  alert("Signup successful! Please login.");
  window.location.href = "index.html";
});

// Login
document.getElementById("loginForm")?.addEventListener("submit", async e => {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();
  if (data.token) {
    localStorage.setItem("token", data.token);
    window.location.href = "dashboard.html";
  } else alert("Invalid credentials");
});

// Fetch Expenses
async function loadExpenses() {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_URL}/expenses`, {
    headers: { Authorization: token }
  });
  const expenses = await res.json();
  const tbody = document.querySelector("#expenseTable tbody");
  tbody.innerHTML = "";
  expenses.forEach(exp => {
    const row = `<tr>
      <td>${exp.category}</td>
      <td>${exp.amount}</td>
      <td>${exp.comments || ""}</td>
      <td>${new Date(exp.createdAt).toLocaleString()}</td>
      <td>
        <button onclick="deleteExpense('${exp._id}')">Delete</button>
      </td>
    </tr>`;
    tbody.innerHTML += row;
  });
}

// Add Expense
document.getElementById("expenseForm")?.addEventListener("submit", async e => {
  e.preventDefault();
  const category = document.getElementById("category").value;
  const amount = document.getElementById("amount").value;
  const comments = document.getElementById("comments").value;
  const token = localStorage.getItem("token");

  await fetch(`${API_URL}/expenses`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: token },
    body: JSON.stringify({ category, amount, comments })
  });
  loadExpenses();
});

// Delete Expense
async function deleteExpense(id) {
  const token = localStorage.getItem("token");
  await fetch(`${API_URL}/expenses/${id}`, {
    method: "DELETE",
    headers: { Authorization: token }
  });
  loadExpenses();
}

// Logout
function logout() {
  localStorage.removeItem("token");
  window.location.href = "index.html";
}

// Auto load expenses
if (document.querySelector("#expenseTable")) loadExpenses();
