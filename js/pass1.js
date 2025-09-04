function togglePassword() {
  const passwordInput = document.getElementById("pass");
  const icon = document.querySelector(".toggle-password");

  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    icon.textContent = "🙈"; // Cambia a ocultar
  } else {
    passwordInput.type = "password";
    icon.textContent = "👁️"; // Cambia a mostrar
  }
}

function togglePassword2() {
  const passwordInput = document.getElementById("pass2");
  const icon = document.querySelector(".toggle-password2");

  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    icon.textContent = "🙈"; // Cambia a ocultar
  } else {
    passwordInput.type = "password";
    icon.textContent = "👁️"; // Cambia a mostrar
  }
}