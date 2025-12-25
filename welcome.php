<?php
session_start();
if (!isset($_SESSION['username'])) {
    header("Location: login.html");
    exit();
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Welcome</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="login-section">
    <div class="login-box">
      <h2>Welcome, <?php echo $_SESSION['username']; ?> 🎉</h2>
      <p>You are successfully logged in!</p>
      <a href="logout.php" class="register-link">Logout</a>
    </div>
  </div>
</body>
</html>
