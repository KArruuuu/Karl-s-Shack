function validateForm() {
  var name = document.getElementById('name').value;
  var lastName = document.getElementById('lastName').value;
  var username = document.getElementById('username').value;
  var password = document.getElementById('password').value;
  var rePassword = document.getElementById('rePassword').value;
  var agree = document.getElementById('agree').checked;

  if (name === '' || lastName === '' || username === '' || password === '' || rePassword === '' || !agree) {
    alert('Please fill in all fields and agree to the terms and conditions.');
    return false;
  }

  if (password !== rePassword) {
    alert('Passwords do not match.');
    return false;
  }

  return true;
}

function openModal() {
  document.getElementById('modal').style.display = 'block';
}

function closeModal() {
  document.getElementById('modal').style.display = 'none';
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