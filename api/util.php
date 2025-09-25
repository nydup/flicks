<?php
// util.php — shared helpers
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

function pdo() {
    static $pdo;
    if (!$pdo) {
        $pdo = new PDO("mysql:host=localhost;dbname=flicks;charset=utf8mb4", "root", "");
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    }
    return $pdo;
}

function ok($data = null, $status = 200) {
    http_response_code($status);
    header('Content-Type: application/json');
    echo json_encode(['ok' => true, 'data' => $data]);
    exit;
}

function fail($msg, $status = 400) {
    http_response_code($status);
    header('Content-Type: application/json');
    echo json_encode(['ok' => false, 'error' => $msg]);
    exit;
}

function json_input() {
    $raw = file_get_contents('php://input');
    $data = json_decode($raw, true);

    // ✅ If decode fails, show proper error instead of empty array
    if (json_last_error() !== JSON_ERROR_NONE) {
        fail('Invalid JSON: ' . json_last_error_msg(), 400);
    }

    return $data ?: [];
}

function require_login() {
    if (!isset($_SESSION['user'])) {
        fail('Not logged in', 401);
    }
    return $_SESSION['user'];
}

function require_admin() {
    $u = require_login();
    if ($u['role'] !== 'Admin') fail('Admins only', 403);
    return $u;
}
