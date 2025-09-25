<?php
// api/login.php — handles user login
require_once __DIR__ . '/util.php';

// ✅ Force JSON output only
ini_set('display_errors', '0');
error_reporting(E_ALL);
set_error_handler(function($errno, $errstr, $errfile, $errline) {
    file_put_contents(__DIR__ . '/php_warnings.log',
        "[" . date('c') . "] $errstr in $errfile:$errline\n", FILE_APPEND);
    return true; // swallow notices/warnings
});

// ✅ Allow POST only
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    fail('Method Not Allowed', 405);
}

// ✅ Read request body (JSON first, fallback to form POST)
$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
    $data = [];
}

$email    = trim($data['email']    ?? ($_POST['email']    ?? ''));
$password =        $data['password'] ?? ($_POST['password'] ?? '');

// ✅ Validate required fields
if ($email === '' || $password === '') {
    fail('Email and password are required', 400);
}

try {
    // ✅ Prepared statement (safe from SQL injection)
    $stmt = pdo()->prepare("SELECT id, email, role, first_name, password_hash FROM users WHERE email = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    // ✅ Check user and password
    if (!$user || !password_verify($password, $user['password_hash'])) {
        fail('Invalid email or password', 401);
    }

    // ✅ Store user session (omit hash)
    $_SESSION['user'] = [
        'id'         => $user['id'],
        'email'      => $user['email'],
        'role'       => $user['role'],
        'first_name' => $user['first_name'] ?? ''
    ];

    ok($_SESSION['user']);
} catch (Throwable $e) {
    fail('Server error: ' . $e->getMessage(), 500);
}
