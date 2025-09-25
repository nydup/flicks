<?php
// me.php (GET)
require_once __DIR__ . '/util.php';

if (!isset($_SESSION['user'])) {
  ok(null);
}

$user = $_SESSION['user'];

// Normalize role to have consistent casing
if (isset($user['role'])) {
  $role = strtolower($user['role']);
  if ($role === 'admin') $user['role'] = 'Admin';
  elseif ($role === 'staff') $user['role'] = 'Staff';
  else $user['role'] = 'User';
}

ok($user);
