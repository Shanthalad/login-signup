console.log("auth.js loaded successfully");

document.addEventListener("DOMContentLoaded", function () {

  // ---------- SIGNUP ----------
  const signupBtn = document.getElementById("signupBtn");
  if (signupBtn) {
    signupBtn.addEventListener("click", function () {

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();
      const msg = document.getElementById("signupMsg");

      if (!name || !email || !password) {
        msg.innerText = "❌ All fields are required";
        msg.style.color = "red";
        return;
      }

      const user = { name, email, password };
      localStorage.setItem("user", JSON.stringify(user));

      msg.innerText = "✅ Signup successful! Redirecting to login...";
      msg.style.color = "green";

      setTimeout(() => {
        window.location.href = "login.html";
      }, 2000);
    });
  }

  // ---------- LOGIN ----------
  const loginBtn = document.getElementById("loginBtn");
  if (loginBtn) {
    loginBtn.addEventListener("click", function () {

      const email = document.getElementById("loginEmail").value.trim();
      const password = document.getElementById("loginPassword").value.trim();
      const msg = document.getElementById("loginMsg");

      const storedUser = localStorage.getItem("user");

      // 🔴 Case 1: No signup yet
      if (!storedUser) {
        alert("Please signup first!");
        return;
      }

      const user = JSON.parse(storedUser);

      // 🔴 Case 2: Wrong credentials
      if (email !== user.email || password !== user.password) {
        msg.innerText = "❌ Invalid credentials";
        msg.style.color = "red";
        return;
      }

      // ✅ Case 3: Successful login
      msg.innerText = "✅ Login successful!";
      msg.style.color = "green";
    });
  }

});
