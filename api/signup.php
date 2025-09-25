<?php
require_once __DIR__ . '/util.php';
if ($_SERVER['REQUEST_METHOD'] !== 'POST') fail('Method Not Allowed', 405);

$in = json_input();
$first = trim($in['first_name'] ?? '');
$last  = trim($in['last_name'] ?? '');
$email = strtolower(trim($in['email'] ?? ''));
$pass  = $in['password'] ?? '';

if (!$first || !$last || !$email || !$pass) fail('All fields required');
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) fail('Invalid email');

$pdo = pdo();
$stmt = $pdo->prepare("SELECT id FROM users WHERE email=?");
$stmt->execute([$email]);
if ($stmt->fetch()) fail('Email already registered', 409);

$hash = password_hash($pass, PASSWORD_DEFAULT);
$pdo->prepare("INSERT INTO users(first_name,last_name,email,role,status,password_hash) VALUES(?,?,?,?,?,?)")
    ->execute([$first,$last,$email,'User','Active',$hash]);

$id = (int)$pdo->lastInsertId();
$_SESSION['user'] = ['id'=>$id,'first_name'=>$first,'last_name'=>$last,'email'=>$email,'role'=>'User','status'=>'Active'];
ok($_SESSION['user'], 201);
