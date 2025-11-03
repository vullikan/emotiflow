<?php
session_start();

$servername = "127.0.0.1";
$dbname = "Emotiflow";  
$dbuser = "root";       
$dbpass = "";            


$conn = new mysqli($servername, $dbuser, $dbpass, $dbname);


if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $input_user = '';
    $input_pass = '';
    if (isset($_POST['username'])) $input_user = $_POST['username'];
    elseif (isset($_POST['usuario'])) $input_user = $_POST['usuario'];

    if (isset($_POST['password'])) $input_pass = $_POST['password'];
    elseif (isset($_POST['contrasena'])) $input_pass = $_POST['contrasena'];
    elseif (isset($_POST['contraseña'])) $input_pass = $_POST['contraseña'];

   
    $input_user = trim($input_user);

 
    $sql = "SELECT * FROM users WHERE username = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("s", $input_user);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result && $result->num_rows === 1) {
        $user = $result->fetch_assoc();

      
        if (password_verify($input_pass, $user['password'])) {
            $_SESSION['username'] = $user['username'];

            
            header("Location: Emotiflow.html");
            exit();
        } else {
        
            header("Location: index.html?error=Incorrect+password");
            exit();
        }
    } else {

        header("Location: index.html?error=User+does+not+exist");
        exit();
    }
}
?>