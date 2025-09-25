<?php
// movies.php
require_once __DIR__ . '/util.php';
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') { // list or single
  $q = $_GET;
  if (isset($q['id'])) {
    $stmt = pdo()->prepare("SELECT * FROM movies WHERE id=?");
    $stmt->execute([(int)$q['id']]);
    ok($stmt->fetch() ?: null);
  } else {
    $stmt = pdo()->query("SELECT * FROM movies ORDER BY featured DESC, id DESC");
    ok($stmt->fetchAll());
  }
}

if ($method === 'POST') { // create (admin)
  require_admin();
  $in = json_input();
  $stmt = pdo()->prepare("INSERT INTO movies(title,year,genre,duration,rating,poster_url,trailer_url,summary,featured,price_tier)
    VALUES(?,?,?,?,?,?,?,?,?,?)");
  $stmt->execute([
    $in['title'] ?? '', $in['year'] ?? null, $in['genre'] ?? null, $in['duration'] ?? null,
    $in['rating'] ?? null, $in['poster_url'] ?? null, $in['trailer_url'] ?? null,
    $in['summary'] ?? null, !empty($in['featured'])?1:0, $in['price_tier'] ?? 'Gold'
  ]);
  ok(['id'=>pdo()->lastInsertId()], 201);
}

if ($method === 'PUT' || $method === 'PATCH') { // update (admin)
  require_admin();
  parse_str($_SERVER['QUERY_STRING'] ?? '', $q);
  $id = (int)($q['id'] ?? 0); if (!$id) fail('id required', 400);
  $in = json_input();

  $cols = ['title','year','genre','duration','rating','poster_url','trailer_url','summary','featured','price_tier'];
  $fields=[]; $args=[];
  foreach ($cols as $c) if (isset($in[$c])) { $fields[]="$c=?"; $args[]=$in[$c]; }
  if (!$fields) fail('Nothing to update');
  $args[] = $id;
  $sql = "UPDATE movies SET ".implode(',', $fields)." WHERE id=?";
  pdo()->prepare($sql)->execute($args);
  ok(['id'=>$id]);
}

if ($method === 'DELETE') { // delete (admin)
  require_admin();
  parse_str($_SERVER['QUERY_STRING'] ?? '', $q);
  $id = (int)($q['id'] ?? 0); if (!$id) fail('id required', 400);
  pdo()->prepare("DELETE FROM movies WHERE id=?")->execute([$id]);
  ok(['id'=>$id]);
}

fail('Method Not Allowed', 405);
