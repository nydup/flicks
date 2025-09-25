<?php
// profile.php — endpoint for users to update their own profile
require_once __DIR__ . '/util.php';

$me = require_login(); // must be logged in
$method = $_SERVER['REQUEST_METHOD'];

if ($method !== 'GET' && $method !== 'PUT' && $method !== 'PATCH') {
  fail('Method Not Allowed', 405);
}

/* ===== VIEW PROFILE ===== */
if ($method === 'GET') {
  // Return current user’s data (excluding password hash)
  $stmt = pdo()->prepare("SELECT id, first_name, last_name, email, role, status, created_at 
                          FROM users WHERE id=?");
  $stmt->execute([$me['id']]);
  $user = $stmt->fetch(PDO::FETCH_ASSOC);
  if (!$user) fail('User not found', 404);
  ok($user);
}

/* ===== UPDATE PROFILE ===== */
if ($method === 'PUT' || $method === 'PATCH') {
  $in = json_input();
  $fields = [];
  $args = [];

  // Allow only basic info + password update
  foreach (['first_name','last_name','email'] as $k) {
    if (isset($in[$k]) && $in[$k] !== '') {
      $fields[] = "$k=?";
      $args[] = $k === 'email' ? strtolower($in[$k]) : $in[$k];
    }
  }

  if (isset($in['password']) && $in['password'] !== '') {
    $fields[] = "password_hash=?";
    $args[] = password_hash($in['password'], PASSWORD_DEFAULT);
  }

  if (!$fields) fail('Nothing to update');

  $args[] = $me['id'];
  $sql = "UPDATE users SET ".implode(',', $fields)." WHERE id=?";
  pdo()->prepare($sql)->execute($args);

  // Return updated profile
  $stmt = pdo()->prepare("SELECT id, first_name, last_name, email, role, status, created_at 
                          FROM users WHERE id=?");
  $stmt->execute([$me['id']]);
  $user = $stmt->fetch(PDO::FETCH_ASSOC);
  ok($user);
}
