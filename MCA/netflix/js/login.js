// ====================================================
// login.js — Email/Password + Google OAuth + Forgot Password
// ====================================================

function showError(message) {
  const box = document.getElementById("error-msg");
  if (!box) return;
  box.textContent = message;
  box.hidden = false;
}
function hideError() {
  const box = document.getElementById("error-msg");
  if (box) box.hidden = true;
}
function goToProfiles() {
  window.location.href = "profile.html";
}

function seedProfilesIfNeeded(email, uid, fullname) {
  const users = JSON.parse(localStorage.getItem("netflix_users") || "{}");
  if (users[email] && users[email].profiles && users[email].profiles.length) return;
  const firstName = (fullname || email.split("@")[0] || "You").split(" ")[0];
  users[email] = {
    uid,
    fullname: fullname || firstName,
    plan: "Standard",
    profiles: [
      {
        id: "p" + Date.now(),
        name: firstName,
        icon: "🙂",
        avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=" + encodeURIComponent(firstName) + "&backgroundColor=b6e3f4",
        kids: false,
        color: "#7f0000",
        myList: []
      },
      {
        id: "kids" + Date.now(),
        name: "Kids",
        icon: "🦁",
        avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Kids&backgroundColor=ffd93d",
        kids: true,
        color: "#f5a623",
        myList: []
      }
    ]
  };
  localStorage.setItem("netflix_users", JSON.stringify(users));
}

// ---- Google Sign-In ----
async function signInWithGoogle() {
  hideError();
  try {
    const { auth, googleProvider } = window.NETFLIX_AUTH;
    const result = await auth.signInWithPopup(googleProvider);
    const user = result.user;
    const email = (user.email || "").toLowerCase();
    localStorage.setItem("netflix_current_user", email);
    localStorage.setItem("netflix_uid", user.uid);
    seedProfilesIfNeeded(email, user.uid, user.displayName);
    goToProfiles();
  } catch (err) {
    console.error(err);
    if (err.code === "auth/popup-closed-by-user") return;
    showError(err.message || "Google sign-in failed. Check Firebase Google provider is enabled.");
  }
}

// ---- Forgot Password ----
function openForgotModal() {
  let modal = document.getElementById("forgot-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "forgot-modal";
    modal.className = "forgot-modal";
    modal.innerHTML = `
      <div class="forgot-box">
        <button type="button" class="forgot-close" id="forgot-close">✕</button>
        <h2>Forgot Password?</h2>
        <p>Enter the email associated with your account and we'll send a reset link.</p>
        <p class="error-msg" id="forgot-error" hidden></p>
        <p class="success-msg" id="forgot-success" hidden></p>
        <div class="input-group">
          <input type="email" id="forgot-email" placeholder=" " required>
          <label for="forgot-email">Email address</label>
        </div>
        <button type="button" class="btn-signin-main" id="forgot-submit">Send Reset Link</button>
      </div>`;
    document.body.appendChild(modal);
    document.getElementById("forgot-close").onclick = () => { modal.hidden = true; };
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.hidden = true; });
    document.getElementById("forgot-submit").onclick = sendPasswordReset;
  }
  document.getElementById("forgot-error").hidden = true;
  document.getElementById("forgot-success").hidden = true;
  const loginEmail = document.getElementById("email");
  if (loginEmail && loginEmail.value) document.getElementById("forgot-email").value = loginEmail.value;
  modal.hidden = false;
}

async function sendPasswordReset() {
  const email = document.getElementById("forgot-email").value.trim().toLowerCase();
  const errBox = document.getElementById("forgot-error");
  const okBox = document.getElementById("forgot-success");
  errBox.hidden = true;
  okBox.hidden = true;
  if (!email || !email.includes("@")) {
    errBox.textContent = "Please enter a valid email address.";
    errBox.hidden = false;
    return;
  }
  try {
    const { auth } = window.NETFLIX_AUTH;
    await auth.sendPasswordResetEmail(email);
    okBox.textContent = "Reset link sent! Check your inbox (and spam folder).";
    okBox.hidden = false;
  } catch (err) {
    console.error(err);
    if (err.code === "auth/user-not-found") {
      errBox.textContent = "No account found with that email.";
    } else {
      errBox.textContent = err.message || "Could not send reset email.";
    }
    errBox.hidden = false;
  }
}

// ---- Login page ----
function initLoginPage() {
  const form = document.getElementById("login-form");
  if (!form) return;

  const showBox = document.getElementById("show-login-password");
  if (showBox) {
    showBox.addEventListener("change", () => {
      document.getElementById("password").type = showBox.checked ? "text" : "password";
    });
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    hideError();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    if (!email || !password) {
      showError("Please enter email and password.");
      return;
    }
    try {
      // Demo / local accounts first
      const users = getUsers();
      if (users[email] && users[email].password === password) {
        localStorage.setItem("netflix_current_user", email);
        localStorage.setItem("netflix_uid", users[email].uid || "local");
        goToProfiles();
        return;
      }
      const { auth } = window.NETFLIX_AUTH || {};
      if (auth && auth.signInWithEmailAndPassword) {
        await auth.signInWithEmailAndPassword(email, password);
        localStorage.setItem("netflix_current_user", email);
        localStorage.setItem("netflix_uid", auth.currentUser.uid);
        if (typeof seedProfilesIfNeeded === "function") {
          seedProfilesIfNeeded(email, auth.currentUser.uid, auth.currentUser.displayName);
        }
        goToProfiles();
        return;
      }
      showError("This email isn't associated with any account. Try signing up.");
    } catch (err) {
      console.error(err);
      const users = getUsers();
      if (users[email] && users[email].password === password) {
        localStorage.setItem("netflix_current_user", email);
        localStorage.setItem("netflix_uid", users[email].uid || "local");
        goToProfiles();
        return;
      }
      if (err.code === "auth/user-not-found") showError("This email isn't associated with any account. Try signing up.");
      else if (err.code === "auth/wrong-password" || err.code === "auth/invalid-credential") showError("Incorrect password. Please try again.");
      else if (err.code === "auth/invalid-email") showError("Please enter a valid email address.");
      else showError(err.message || "Login failed.");
    }
  });

  // Google button
  const googleBtn = document.querySelector(".google-btn");
  if (googleBtn) {
    googleBtn.addEventListener("click", (e) => {
      e.preventDefault();
      signInWithGoogle();
    });
  }

  // Forgot password link
  const helpLink = document.querySelector(".help-link");
  if (helpLink) {
    helpLink.addEventListener("click", (e) => {
      e.preventDefault();
      openForgotModal();
    });
  }
}

// ---- Signup page ----
function initSignupPage() {
  const step1 = document.getElementById("signup-step1");
  if (!step1) return;

  const step2 = document.getElementById("signup-step2");
  const stepNum = document.getElementById("step-num");
  const params = new URLSearchParams(window.location.search);
  const prefillEmail = params.get("email");
  if (prefillEmail) document.getElementById("email").value = prefillEmail;

  let pendingUser = null;
  const passwordInput = document.getElementById("password");
  const strengthBar = document.getElementById("strength-bar");
  const strengthText = document.getElementById("strength-text");

  passwordInput.addEventListener("input", () => {
    const length = passwordInput.value.length;
    strengthBar.style.width = Math.min(length * 12, 100) + "%";
    strengthBar.style.background = length < 6 ? "#e50914" : length < 10 ? "#f5b50a" : "#46d369";
    strengthText.textContent = length < 6 ? "Weak password" : length < 10 ? "Good password" : "Strong password";
  });

  document.getElementById("show-password").addEventListener("change", (event) => {
    const type = event.target.checked ? "text" : "password";
    passwordInput.type = type;
    document.getElementById("confirm-password").type = type;
  });

  step1.addEventListener("submit", (event) => {
    event.preventDefault();
    hideError();
    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm-password").value;
    if (password.length < 6 || password !== confirmPassword) {
      showError("Use a password of at least 6 characters and make sure both passwords match.");
      return;
    }
    pendingUser = { fullname, email, password };
    step1.hidden = true;
    step2.hidden = false;
    stepNum.textContent = "2";
    // Step 2 of 3 (payment is step 3)
  });


  // Primary: Start Free Trial → skip payment → profiles
  step2.addEventListener("submit", async (event) => {
    event.preventDefault();
    hideError();
    await completeSignup(false);
  });

  // Optional: go to payment page instead
  const payBtn = document.getElementById("go-payment-btn");
  if (payBtn) {
    payBtn.addEventListener("click", async () => {
      hideError();
      await completeSignup(true);
    });
  }

  async function completeSignup(goToPayment) {
    const planInput = step2.querySelector('input[name="plan"]:checked');
    if (!planInput || !pendingUser) {
      showError("Please complete the form.");
      return;
    }
    const plan = planInput.value;
    const price = planInput.getAttribute("data-price") || "499";
    const { auth } = window.NETFLIX_AUTH || {};

    try {
      let uid = "local-" + Date.now();
      if (auth && auth.createUserWithEmailAndPassword) {
        try {
          const cred = await auth.createUserWithEmailAndPassword(pendingUser.email, pendingUser.password);
          await cred.user.updateProfile({ displayName: pendingUser.fullname });
          uid = cred.user.uid;
        } catch (fbErr) {
          // If Firebase not configured, fall back to local demo account
          if (fbErr.code === "auth/email-already-in-use") {
            showError("An account already exists for this email. Try signing in.");
            return;
          }
          console.warn("Firebase signup fallback:", fbErr.message);
        }
      }

      const firstName = pendingUser.fullname.split(" ")[0] || "You";
      const users = JSON.parse(localStorage.getItem("netflix_users") || "{}");
      users[pendingUser.email] = {
        uid,
        fullname: pendingUser.fullname,
        password: pendingUser.password, // demo only
        plan,
        subscriptionStatus: goToPayment ? "pending_payment" : "trial",
        trialEnds: goToPayment ? null : Date.now() + 2 * 24 * 60 * 60 * 1000,
        profiles: [
          {
            id: "p" + Date.now(),
            name: firstName,
            icon: "🙂",
            avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=" + encodeURIComponent(firstName),
            kids: false,
            color: "#7f0000",
            myList: []
          },
          {
            id: "kids" + Date.now(),
            name: "Kids",
            icon: "🦁",
            avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Kids",
            kids: true,
            color: "#f5a623",
            myList: []
          }
        ]
      };
      localStorage.setItem("netflix_users", JSON.stringify(users));
      localStorage.setItem("netflix_current_user", pendingUser.email);
      localStorage.setItem("netflix_uid", uid);

      if (goToPayment) {
        sessionStorage.setItem("netflix_pending_signup", JSON.stringify({
          email: pendingUser.email,
          plan,
          price
        }));
        window.location.href = "membership-payment.html";
      } else {
        // Free trial → go straight to profiles
        window.location.href = "profile.html";
      }
    } catch (err) {
      console.error(err);
      showError(err.message || "Signup failed.");
      step1.hidden = false;
      step2.hidden = true;
      stepNum.textContent = "1";
    }
  }

}

document.addEventListener("DOMContentLoaded", () => {
  if (!window.NETFLIX_AUTH) console.warn("Firebase not loaded – add your keys in js/firebase.js");
  initLoginPage();
  initSignupPage();
});
