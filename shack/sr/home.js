function validateForm() {
  var username = document.getElementById("username").value;
  var password = document.getElementById("password").value;

  if (username === "" || password === "") {
    alert('Please fill in both username and password fields.');
    return false; // Prevent form submission
  }

  // Continue with form submission if both fields are filled
  return true;
}

function checkLogin() {
  // Check if user is logged in
  var loggedIn = false; // Set to true if user is logged in, otherwise false

  if (!loggedIn) {
    alert('You must log in first before seeing the contents of the equipment.');
  } else {
    // Redirect user to equipment page
    window.location.href = "equipment.html";
  }
}