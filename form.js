const form = document.getElementById("form");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const fname = document.getElementById("fname").value;
  const lname = document.getElementById("lname").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  if(fname === "") {
    alert("Please enter your first name");
    return;
  }
  if(lname === "") {
    alert("Please enter your last name");
    return;
  }
  if(email === "") {
    alert("Please enter your email");
    return;
  }
  if(phone === "") {
    alert("Please enter your phone number");
    return;
  }

  if(phone.length !== 10) {
    alert("Phone number must be 10 digits long");
    return;
  }


  if(!/^\d+$/.test(phone)) {
    alert("Phone number must contain only numbers");
    return;
  }

  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirm-password").value;
  if(password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }
  if(password.length < 6) {
    alert("Password must be at least 6 characters long");
    return;
  }

  if(password === "") {
    alert("Please enter your password");
    return;
  }
});
