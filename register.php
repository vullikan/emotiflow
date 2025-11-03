<?php
// register.php - Registro con MySQL (XAMPP)
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);
header('Content-Type: application/json; charset=utf-8');

// Aceptar sólo POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST'){
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Método no permitido']);
    exit;
}

// Configuración DB (XAMPP)
$dbHost = '127.0.0.1';
$dbUser = 'root';
$dbPass = '';
$dbName = 'Emotiflow'; // asegúrate que la base exista (o cámbiala)

// Aceptar múltiples nombres de campo por compatibilidad
$usuario = '';
$contrasena = '';
if (isset($_POST['usuario'])) $usuario = trim($_POST['usuario']);
elseif (isset($_POST['username'])) $usuario = trim($_POST['username']);

if (isset($_POST['contraseña'])) $contrasena = $_POST['contraseña'];
elseif (isset($_POST['contrasena'])) $contrasena = $_POST['contrasena'];
elseif (isset($_POST['password'])) $contrasena = $_POST['password'];

$errors = [];
if ($usuario === '') $errors[] = 'El usuario es obligatorio.';
if ($contrasena === '') $errors[] = 'La contraseña es obligatoria.';
if (strlen($usuario) < 3) $errors[] = 'El usuario debe tener al menos 3 caracteres.';
if (preg_match('/\\s/', $usuario)) $errors[] = 'El usuario no puede contener espacios.';
if (strlen($contrasena) < 6) $errors[] = 'La contraseña debe tener al menos 6 caracteres.';

if (!empty($errors)){
    echo json_encode(['success' => false, 'message' => implode(' ', $errors)]);
    exit;
}

// Conectar a MySQL
$conn = new mysqli($dbHost, $dbUser, $dbPass, $dbName);
if ($conn->connect_error){
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Error de conexión: ' . $conn->connect_error]);
    exit;
}
$conn->set_charset('utf8mb4');

// Crear tabla si no existe
$createSql = "CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4";
if (!$conn->query($createSql)){
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'No se pudo crear la tabla users: ' . $conn->error]);
    $conn->close();
    exit;
}

// Verificar usuario duplicado
$stmt = $conn->prepare('SELECT id FROM users WHERE username = ? LIMIT 1');
$stmt->bind_param('s', $usuario);
$stmt->execute();
$stmt->store_result();
if ($stmt->num_rows > 0){
    echo json_encode(['success' => false, 'message' => 'El usuario ya existe.']);
    $stmt->close();
    $conn->close();
    exit;
}
$stmt->close();

// Insertar nuevo usuario
$hash = password_hash($contrasena, PASSWORD_DEFAULT);
$ins = $conn->prepare('INSERT INTO users (username, password) VALUES (?, ?)');
$ins->bind_param('ss', $usuario, $hash);
if ($ins->execute()){
    echo json_encode(['success' => true, 'message' => 'Registro exitoso']);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Error al guardar usuario: ' . $ins->error]);
}
$ins->close();
$conn->close();

exit;
?>