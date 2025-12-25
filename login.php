<?php
// Database connection
$servername = "localhost";
$username = "root";  // your MySQL username
$password = "";      // your MySQL password
$dbname = "aura_lounge";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Database connection failed: " . $conn->connect_error);
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $user = $_POST['username'];
    $pass = $_POST['password']; // no md5

    $sql = "SELECT * FROM customers WHERE name='$user' AND password_hash='$pass'";
    $result = $conn->query($sql);

    if ($result->num_rows > 0) {
        session_start();
        $_SESSION['username'] = $user;
        header("Location: welcome.php");
        exit();
    } else {
        echo "<script>alert('Invalid username or password'); window.history.back();</script>";
    }
}


$conn->close();
?>
