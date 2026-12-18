const form = document.getElementById("login-form");
const msg = document.getElementById("form-message");
const submitBtn = document.getElementById("submit-btn");
const btnLabel = submitBtn.querySelector(".btn-label");
const btnSpinner = submitBtn.querySelector(".btn-spinner");
const passwordInput = document.getElementById("password");
const usernameInput = document.getElementById("username");

function syncSubmitState() {
  const ready = usernameInput.value.trim().length > 0 && passwordInput.value.length > 0;
  submitBtn.disabled = !ready;
  submitBtn.classList.toggle("is-ready", ready);
}

usernameInput.addEventListener("input", syncSubmitState);
passwordInput.addEventListener("input", syncSubmitState);
syncSubmitState();

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  msg.textContent = "";
  msg.className = "form-message";

  const email = usernameInput.value.trim();
  const password = passwordInput.value;

  if (!email || !password) {
    msg.textContent = "Enter username and password.";
    msg.classList.add("err");
    return;
  }

  submitBtn.disabled = true;
  btnLabel.hidden = true;
  btnSpinner.hidden = false;

  try {
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json().catch(() => ({}));

    if (!res.ok || !data.ok) {
      msg.textContent = data.message || "Something went wrong. Please try again.";
      msg.classList.add("err");
      return;
    }

    window.location.assign("/tack.html");
  } catch {
    msg.textContent = "Connection error. Check your network.";
    msg.classList.add("err");
  } finally {
    submitBtn.disabled = false;
    btnLabel.hidden = false;
    btnSpinner.hidden = true;
    syncSubmitState();
  }
});