<?php
require_once __DIR__ . '/util.php';
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
  // /showtimes.php?movie_id=1   -> list
  // /showtimes.php?id=5         -> single
  // /showtimes.php?showtime_id=5&reserved=1 -> reserved seat labels
  if (isset($_GET['reserved']) && isset($_GET['showtime_id'])) {
    $sid = (int)$_GET['showtime_id'];
    $q = pdo()->prepare("SELECT seat_label FROM booking_seats WHERE showtime_id=?");
    $q->execute([$sid]);
    ok(array_column($q->fetchAll(), 'seat_label'));
  }
  if (isset($_GET['id'])) {
    $st = pdo()->prepare("SELECT * FROM showtimes WHERE id=?");
    $st->execute([(int)$_GET['id']]);
    ok($st->fetch() ?: null);
  }
  if (isset($_GET['movie_id'])) {
    $st = pdo()->prepare("SELECT * FROM showtimes WHERE movie_id=? ORDER BY starts_at ASC");
    $st->execute([(int)$_GET['movie_id']]);
    ok($st->fetchAll());
  }
  ok([]); // default
}

if ($method === 'POST') { // admin create
  require_admin();
  $in = json_input();
  $req = ['movie_id','starts_at','auditorium','price_gold','price_platinum','price_box'];
  foreach ($req as $k) if (!isset($in[$k]) || $in[$k]==='') fail("Missing $k");
  $sql="INSERT INTO showtimes(movie_id,starts_at,auditorium,price_gold,price_platinum,price_box) VALUES(?,?,?,?,?,?)";
  pdo()->prepare($sql)->execute([$in['movie_id'],$in['starts_at'],$in['auditorium'],$in['price_gold'],$in['price_platinum'],$in['price_box']]);
  ok(['id'=>pdo()->lastInsertId()],201);
}

if ($method === 'PUT' || $method === 'PATCH') { // admin update
  require_admin();
  parse_str($_SERVER['QUERY_STRING'] ?? '', $q);
  $id = (int)($q['id'] ?? 0); if(!$id) fail('id required',400);
  $in = json_input();
  $cols=['movie_id','starts_at','auditorium','price_gold','price_platinum','price_box'];
  $fields=[];$args=[];
  foreach($cols as $c) if(isset($in[$c])) { $fields[]="$c=?"; $args[]=$in[$c]; }
  if(!$fields) fail('Nothing to update');
  $args[]=$id;
  pdo()->prepare("UPDATE showtimes SET ".implode(',',$fields)." WHERE id=?")->execute($args);
  ok(['id'=>$id]);
}

if ($method === 'DELETE') { // admin delete
  require_admin();
  parse_str($_SERVER['QUERY_STRING'] ?? '', $q);
  $id = (int)($q['id'] ?? 0); if(!$id) fail('id required',400);
  pdo()->prepare("DELETE FROM showtimes WHERE id=?")->execute([$id]);
  ok(['id'=>$id]);
}

fail('Method Not Allowed',405);
