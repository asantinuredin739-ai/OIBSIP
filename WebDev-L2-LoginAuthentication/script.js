const USERS_KEY = "oibsip-users";
const SESSION_KEY = "oibsip-session";

const page = document.body.dataset.page;
const errorBox = document.getElementById("error");
const successBox = document.getElementById("success");

/* ---------- Helpers ---------- */
function showError(text) {
  if (successBox) successBox.hidden = true;
  errorBox.textContent = text;
  errorBox.hidden = false;
}

function showSuccess(text) {
  errorBox.hidden = true;
  successBox.textContent = text;
  successBox.hidden = false;
}

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch (error) {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function makeSalt() {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, function (b) {
    return b.toString(16).padStart(2, "0");
  }).join("");
}

// SHA-256 hash of salt + password (passwords are never stored in plain text)
async function hashPassword(password, salt) {
  const data = new TextEncoder().encode(salt + password);
  const buffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buffer), function (b) {
    return b.toString(16).padStart(2, "0");
  }).join("");
}

function hashingAvailable() {
  return window.crypto && window.crypto.subtle;
}

/* ---------- Register page ---------- */
if (page === "register") {
  document.getElementById("register-form").addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    // Basic validation: no empty submissions
    if (email === "" || password === "") {
      showError("Please fill in both fields.");
      return;
    }

    // Password rules: at least 8 characters and 1 number
    if (password.length < 8) {
      showError("Password must be at least 8 characters long.");
      return;
    }
    if (!/\d/.test(password)) {
      showError("Password must contain at least 1 number.");
      return;
    }

    if (!hashingAvailable()) {
      showError("Your browser cannot hash passwords here. Please use Chrome, Edge or Firefox.");
      return;
    }

    // Duplicate check (not case sensitive)
    const users = getUsers();
    const exists = users.some(function (u) {
      return u.email.toLowerCase() === email.toLowerCase();
    });
    if (exists) {
      showError("This username or email is already registered.");
      return;
    }

    const salt = makeSalt();
    const hash = await hashPassword(password, salt);
    users.push({ email: email, salt: salt, hash: hash });
    saveUsers(users);

    document.getElementById("register-form").reset();
    showSuccess("Account created! Redirecting to login...");
    setTimeout(function () {
      window.location.href = "login.html";
    }, 1500);
  });
}

/* ---------- Login page ---------- */
if (page === "login") {
  // Already logged in? Go straight to the dashboard
  if (sessionStorage.getItem(SESSION_KEY)) {
    window.location.replace("dashboard.html");
  }

  document.getElementById("login-form").addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (email === "" || password === "") {
      showError("Please fill in both fields.");
      return;
    }

    if (!hashingAvailable()) {
      showError("Your browser cannot hash passwords here. Please use Chrome, Edge or Firefox.");
      return;
    }

    const user = getUsers().find(function (u) {
      return u.email.toLowerCase() === email.toLowerCase();
    });

    // Same message for a wrong email and a wrong password
    const failMessage = "Incorrect username/email or password.";

    if (!user) {
      showError(failMessage);
      return;
    }

    const hash = await hashPassword(password, user.salt);
    if (hash !== user.hash) {
      showError(failMessage);
      return;
    }

    sessionStorage.setItem(SESSION_KEY, user.email);
    window.location.href = "dashboard.html";
  });
}

/* ---------- Dashboard page (protected) ---------- */
if (page === "dashboard") {
  const currentUser = sessionStorage.getItem(SESSION_KEY);

  if (!currentUser) {
    // No session: redirect to login
    window.location.replace("login.html");
  } else {
    document.getElementById("user-name").textContent = currentUser;
    document.getElementById("dashboard").hidden = false;
  }

  document.getElementById("logout-btn").addEventListener("click", function () {
    sessionStorage.removeItem(SESSION_KEY);
    window.location.replace("login.html");
  });
}