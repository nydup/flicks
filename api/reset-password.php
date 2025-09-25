<?php
require_once __DIR__ . '/util.php';

$data = json_decode(file_get_contents("php://input"), true);
$token = trim($data['token'] ?? '');
$password = trim($data['password'] ?? '');

if (!$token || !$password) fail('Token and password required');

$pdo = pdo();
$stmt = $pdo->prepare("SELECT email, expires_at FROM password_resets WHERE token=?");
$stmt->execute([$token]);
$row = $stmt->fetch();

if(!$row || strtotime($row['expires_at']) < time()){
  fail('Invalid or expired reset token');
}

$hash = password_hash($password, PASSWORD_DEFAULT);
$stmt = $pdo->prepare("UPDATE users SET password=? WHERE email=?");
$stmt->execute([$hash, $row['email']]);

// cleanup
$stmt = $pdo->prepare("DELETE FROM password_resets WHERE token=?");
$stmt->execute([$token]);

echo json_encode(['ok'=>true]);
