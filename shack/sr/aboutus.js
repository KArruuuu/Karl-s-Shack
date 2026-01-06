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