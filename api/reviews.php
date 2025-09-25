<?php
// reviews.php
require_once __DIR__ . '/util.php';
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
  $movieId = (int)($_GET['movie_id'] ?? 0);
  if (!$movieId) fail('movie_id required');
  $stmt = pdo()->prepare("
    SELECT r.*, u.first_name, u.last_name,
           (SELECT COUNT(*) FROM review_likes rl WHERE rl.review_id = r.id) AS like_count
    FROM reviews r
    JOIN users u ON u.id = r.user_id
    WHERE r.movie_id=?
    ORDER BY r.created_at DESC
  ");
  $stmt->execute([$movieId]);
  $rows = $stmt->fetchAll();
  $uid = $_SESSION['user']['id'] ?? 0;
  // mark whether current user liked each review
  if ($uid) {
    $ids = array_column($rows, 'id');
    if ($ids) {
      $in = implode(',', array_fill(0, count($ids), '?'));
      $q = pdo()->prepare("SELECT review_id FROM review_likes WHERE user_id=? AND review_id IN ($in)");
      $q->execute(array_merge([$uid], $ids));
      $liked = array_flip(array_column($q->fetchAll(), 'review_id'));
      foreach ($rows as &$r) $r['liked_by_me'] = isset($liked[$r['id']]);
    }
  }
  ok($rows);
}

if ($method === 'POST') { // create (user)
  $u = require_login();
  $in = json_input();
  $movieId = (int)($in['movie_id'] ?? 0);
  $rating  = (int)($in['rating'] ?? 0);
  $text    = trim($in['text'] ?? '');
  if (!$movieId || !$rating || !$text) fail('movie_id, rating, text required');
  $stmt = pdo()->prepare("INSERT INTO reviews(movie_id,user_id,rating,text) VALUES(?,?,?,?)");
  $stmt->execute([$movieId,$u['id'],$rating,$text]);
  ok(['id'=>pdo()->lastInsertId()], 201);
}

if ($method === 'PUT' || $method === 'PATCH') { // update own or admin
  $u = require_login();
  parse_str($_SERVER['QUERY_STRING'] ?? '', $q);
  $id = (int)($q['id'] ?? 0); if (!$id) fail('id required');
  $in = json_input();
  // check ownership or admin
  $r = pdo()->prepare("SELECT user_id FROM reviews WHERE id=?"); $r->execute([$id]);
  $row = $r->fetch(); if (!$row) fail('Not found', 404);
  if ($u['role'] !== 'Admin' && (int)$row['user_id'] !== (int)$u['id']) fail('Forbidden',403);

  $fields=[]; $args=[];
  foreach (['rating','text'] as $c) if (isset($in[$c])) { $fields[]="$c=?"; $args[]=$in[$c]; }
  if (!$fields) fail('Nothing to update');
  $args[] = $id;
  $sql = "UPDATE reviews SET ".implode(',', $fields)." WHERE id=?";
  pdo()->prepare($sql)->execute($args);
  ok(['id'=>$id]);
}

if ($method === 'DELETE') { // delete own or admin
  $u = require_login();
  parse_str($_SERVER['QUERY_STRING'] ?? '', $q);
  $id = (int)($q['id'] ?? 0); if (!$id) fail('id required');
  $r = pdo()->prepare("SELECT user_id FROM reviews WHERE id=?"); $r->execute([$id]);
  $row = $r->fetch(); if (!$row) fail('Not found', 404);
  if ($u['role'] !== 'Admin' && (int)$row['user_id'] !== (int)$u['id']) fail('Forbidden',403);
  pdo()->prepare("DELETE FROM reviews WHERE id=?")->execute([$id]);
  ok(['id'=>$id]);
}

fail('Method Not Allowed', 405);
