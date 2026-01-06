<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Landing Page</title>
  <link rel="stylesheet" type="text/css" href="login.css">
  <script src="login.js" defer></script>
</head>
<body>
  

  <header>
    <div class="logo">
      <img src="klo.png" alt="Logo">
    </div>
    <h1>Karl's Shack</h1>
    <nav>
      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#"  onclick="checkLogin()">Equipment</a></li>
        <li><a href="sr/aboutus.html">About Us</a></li>
      </ul>
    </nav>
  </header>

  <div class="container">
    <h2>Login</h2>
    <form id="loginForm" onsubmit="return validateForm()" action="sr/store.html">
      <div>
        <label for="username">Username</label><br>
        <input type="text" id="username" name="username" placeholder="Enter your username" required>
      </div>
      <div>
        <label for="password">Password</label><br>
        <input type="password" id="password" name="password" placeholder="Enter your password" required>
      </div>
      <div>
        <input type="submit" value="Login">
      </div>
    </form>
    <p>Not yet registered? <a href="sr/sign%20up.html">Click here</a>.</p>
  </div>

</body>
</html>

<?php
	$username ="user1";
	$password ="qwerty098";
	if(isset($_POST['btnLogin'])){
		if($username == $_POST['txtUsername'] and $password==$_POST['txtPassword'])
			header("location: another.html");
		else
			echo "<script>
					alert('Invalid credentials');
					</script>";
	}
?>