var mode = "signin"; // "signin" or "signup"
var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function $(id) {
  return document.getElementById(id);
}

function setMode(next) {
  mode = next;
  var up = mode === "signup";

  $("title").textContent = up ? "Make an account" : "Sign in";
  $("lead").textContent = up
    ? "Save your details so checkout is quicker next time."
    : "Use the email you gave us at checkout.";
  $("submit").textContent = up ? "Create account" : "Sign in";
  $("swap").firstChild.textContent = up
    ? "Already have an account? "
    : "No account yet? ";
  $("swap-btn").textContent = up ? "Sign in" : "Make one";
  document.title = (up ? "Make an account" : "Sign in") + " – Kiln";

  $("f-name").hidden = !up;
  $("f-confirm").hidden = !up;
  $("h-password").hidden = !up;
  $("forgot").hidden = up;
  $("password").autocomplete = up ? "new-password" : "current-password";

  clearErrors();
  $("result").textContent = "";
  $(up ? "name" : "email").focus();
}

function showError(field, text) {
  $("e-" + field).textContent = text;
  $(field).classList.toggle("bad", text !== "");
  return text === "";
}

function clearErrors() {
  ["name", "email", "password", "confirm"].forEach(function (f) {
    showError(f, "");
  });
}

// Show/hide the password fields together
$("show").addEventListener("change", function () {
  var type = this.checked ? "text" : "password";
  $("password").type = type;
  $("confirm").type = type;
});

$("swap-btn").addEventListener("click", function () {
  setMode(mode === "signin" ? "signup" : "signin");
});

$("forgot").addEventListener("click", function (e) {
  e.preventDefault();
  var email = $("email").value.trim();
  if (!emailPattern.test(email)) {
    showError("email", "Type your email above first, then try again.");
    $("email").focus();
    return;
  }
  showError("email", "");
  $("result").className = "result ok";
  $("result").textContent =
    "If " + email + " has an account, we’ve sent a reset link.";
});

// Clear a field’s error once the person starts typing in it
["name", "email", "password", "confirm"].forEach(function (f) {
  $(f).addEventListener("input", function () {
    showError(f, "");
  });
});

$("form").addEventListener("submit", function (e) {
  e.preventDefault();

  var name = $("name").value.trim();
  var email = $("email").value.trim();
  var pass = $("password").value;
  var confirm = $("confirm").value;
  var ok = true;

  if (mode === "signup" && name.length < 2) {
    ok = showError("name", "Tell us your name.") && ok;
  }
  if (!emailPattern.test(email)) {
    ok =
      showError(
        "email",
        email ? "That email looks incomplete." : "Enter your email.",
      ) && ok;
  }
  if (mode === "signin" && !pass) {
    ok = showError("password", "Enter your password.") && ok;
  }
  if (mode === "signup") {
    if (pass.length < 8)
      ok = showError("password", "Use at least 8 characters.") && ok;
    if (confirm !== pass)
      ok = showError("confirm", "The two passwords don’t match.") && ok;
  }

  var result = $("result");
  if (!ok) {
    result.className = "result fail";
    result.textContent = "Some fields need another look.";
    return;
  }

  // Stand-in for a real request. Swap this for fetch("/api/...") to your backend.
  var btn = $("submit");
  var label = btn.textContent;
  btn.disabled = true;
  btn.textContent = "One moment…";
  result.textContent = "";

  setTimeout(function () {
    btn.disabled = false;
    btn.textContent = label;
    result.className = "result ok";
    result.textContent =
      mode === "signup"
        ? "Account made for " + name + ". (Demo only, nothing was saved.)"
        : "You’re signed in. (Demo only, nothing was checked.)";
  }, 800);
});

setMode("signin");
