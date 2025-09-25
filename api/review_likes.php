<?php
// review_likes.php (POST toggle like)
require_once __DIR__ . '/util.php';
if ($_SERVER['REQUEST_METHOD'] !== 'POST') fail('Method Not Allowed', 405);
$u = require_login();
$in = json_input();
$reviewId = (int)($in['review_id'] ?? 0);
if (!$reviewId) fail('review_id required');

$pdo = pdo();
$pdo->beginTransaction();
try {
  $q = $pdo->prepare("SELECT 1 FROM review_likes WHERE review_id=? AND user_id=?");
  $q->execute([$reviewId, $u['id']]);
  if ($q->fetch()) {
    $pdo->prepare("DELETE FROM review_likes WHERE review_id=? AND user_id=?")->execute([$reviewId,$u['id']]);
    $action = 'unliked';
  } else {
    $pdo->prepare("INSERT INTO review_likes(review_id,user_id) VALUES(?,?)")->execute([$reviewId,$u['id']]);
    $action = 'liked';
  }
  $pdo->commit();
  ok(['action'=>$action]);
} catch(Exception $e) {
  $pdo->rollBack();
  fail('Error toggling like', 500);
}
