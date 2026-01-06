<?php
// Establishing connection to MySQL database
$servername = "localhost";
$username = "root";
$password = "";
$database = "baricuatro_prefinal";

// Create connection
$conn = new mysqli($servername, $username, $password, $database);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Check if form is submitted
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Retrieve form data
    $name = $_POST['name'];
    $last_name = $_POST['lastName'];
    $username = $_POST['username'];
    $password = $_POST['password'];
    $gender = $_POST['gender'];
    $country = $_POST['country'];
    $religion = $_POST['religion'];

    // SQL query to insert data into customer table
    $sql = "INSERT INTO ustomer (Username, Name, `Last Name`, Gender, Country, Religion) VALUES ('$username', '$name', '$last_name', '$gender', '$country', '$religion')";

    if ($conn->query($sql) === TRUE) {
        echo "New record created successfully";
    } else {
        echo "Error: " . $sql . "<br>" . $conn->error;
    }
}

// Close connection
$conn->close();
?>
