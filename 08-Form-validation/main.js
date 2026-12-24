let form = document.querySelector("#form");
let userName = document.querySelector("#name");
let email = document.querySelector("#email");
let password = document.querySelector("#password");
let confirmPass = document.querySelector("#confirm");
let successMsg = document.querySelector("#success");

function validateName() {
  const pattern = /^[A-Za-z\u0600-\u06FF ]{2,}$/;
  return pattern.test(userName.value.trim());
}

function validateEmail() {
  const pattern = /^\S+@\S+\.\S+$/;
  return pattern.test(email.value.trim());
}
function validatePassword() {
  const pattern = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;
  return pattern.test(password.value);
}
function validateConfirm() {
  return (
    confirmPass.value === password.value &&
    confirmPass.value !== "" &&
    validatePassword()
  );
}

function invalid(inputName, message) {
  inputName.closest(".field").classList.add("invalid");
  inputName.closest(".field").classList.remove("valid");
  inputName.closest(".field").querySelector(".error").textContent = message;
}

function success(inputName) {
  inputName.closest(".field").classList.remove("invalid");
  inputName.closest(".field").classList.add("valid");
  inputName.closest(".field").querySelector(".error").textContent = "";
}

function clearForm() {
  let allFormInputs = form.querySelectorAll(".field");
  allFormInputs.forEach((element) => {
    element.classList.remove("valid", "invalid");
  });
  userName.value = "";
  email.value = "";
  password.value = "";
  confirmPass.value = "";
}

function checkUserName() {
  if (validateName()) {
    success(userName);
    return true;
  } else {
    invalid(userName, "user name should be at least 2 characters");
    return false;
  }
}

function checkEmail() {
  if (validateEmail()) {
    success(email);
    return true;
  } else {
    invalid(email, "invalid email");
    return false;
  }
}

function checkPassword() {
  if (validatePassword()) {
    success(password);
    return true;
  } else {
    invalid(
      password,
      "Password must be at least 8 characters, with a number, a capital and a small letter",
    );
    return false;
  }
}

function checkConfirm() {
  if (validateConfirm()) {
    success(confirmPass);
    return true;
  } else {
    invalid(confirmPass, "password doesn't match !");
    return false;
  }
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  let isValidName = checkUserName();
  let isValidEmail = checkEmail();
  let isValidPassword = checkPassword();
  let isValidConfirm = checkConfirm();

  if (isValidName && isValidEmail && isValidPassword && isValidConfirm) {
    successMsg.textContent = "Account created successfully! 🎉";
    clearForm();
  } else {
    successMsg.textContent = "";
  }
});

userName.addEventListener("blur", checkUserName);

email.addEventListener("blur" , checkEmail);

password.addEventListener("input", function () {
  checkPassword();
  if (confirmPass.value !== "") {
    checkConfirm();
  }
});

confirmPass.addEventListener("blur", checkConfirm);
