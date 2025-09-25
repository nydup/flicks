<?php
// bootstrap.php
$config = require __DIR__ . '/config.php';

function pdo() {
  static $pdo;
  if ($pdo) return $pdo;
  $c = require __DIR__ . '/config.php';
  $dsn = "mysql:host={$c['db']['host']};dbname={$c['db']['name']};charset={$c['db']['charset']}";
  $pdo = new PDO($dsn, $c['db']['user'], $c['db']['pass'], [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
  ]);
  return $pdo;
}

function start_session() {
  if (session_status() === PHP_SESSION_ACTIVE) return;
  session_set_cookie_params([
    'lifetime' => 0,
    'path' => '/',
    'secure' => false,      // set true if HTTPS
    'httponly' => true,
    'samesite' => 'Lax'
  ]);
  session_start();
}

function cors() {
  $cfg = require __DIR__ . '/config.php';
  $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
  if (in_array($origin, $cfg['cors_allowed_origins'])) {
    header("Access-Control-Allow-Origin: $origin");
    header("Vary: Origin");
    header("Access-Control-Allow-Credentials: true");
  }
  header("Access-Control-Allow-Headers: Content-Type");
  header("Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS");
  if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }
}

cors();
start_session();
header('Content-Type: application/json; charset=utf-8');
