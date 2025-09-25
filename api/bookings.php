<?php
require_once __DIR__ . '/util.php';

function seat_category_from_label($label) {
  $label = strtoupper(trim($label));
  if (!preg_match('/^([A-L])(\d{1,2})$/', $label, $m)) return null;
  $row = $m[1]; $num = (int)$m[2];
  if ($num < 1 || $num > 12) return null;
  if (strpos('ABCD', $row) !== false) return 'Gold';
  if (strpos('EFGH', $row) !== false) return 'Platinum';
  if (strpos('IJKL', $row) !== false) return 'Box';
  return null;
}

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
  $u = require_login();

  // GET /bookings.php?id=123
  if (isset($_GET['id'])) {
    $id = (int)$_GET['id'];
    $stmt = pdo()->prepare("
      SELECT b.*, s.starts_at, s.auditorium, m.title, m.poster_url
      FROM bookings b
      JOIN showtimes s ON s.id = b.showtime_id
      JOIN movies m ON m.id = s.movie_id
      WHERE b.id = ?
    ");
    $stmt->execute([$id]);
    $row = $stmt->fetch();
    if (!$row) fail('Not found', 404);
    if ($u['role'] !== 'Admin' && (int)$row['user_id'] !== (int)$u['id']) fail('Forbidden', 403);

    // Add seats
    $seats = pdo()->prepare("SELECT seat_label, category, price FROM booking_seats WHERE booking_id = ?");
    $seats->execute([$id]);
    $row['seats'] = $seats->fetchAll();
    $row['poster'] = $row['poster_url']; // add poster alias

    ok($row);
  }

  // GET /bookings.php?all=1
  if (!empty($_GET['all']) && $u['role'] === 'Admin') {
    $rows = pdo()->query("
      SELECT b.*, u.first_name, u.last_name, s.starts_at, m.title
      FROM bookings b
      JOIN users u ON u.id = b.user_id
      JOIN showtimes s ON s.id = b.showtime_id
      JOIN movies m ON m.id = s.movie_id
      ORDER BY b.id DESC
    ")->fetchAll();
    ok($rows);
  }

  // GET /bookings.php → my bookings
  $stmt = pdo()->prepare("
    SELECT b.*, s.starts_at, s.auditorium, m.title, m.poster_url
    FROM bookings b
    JOIN showtimes s ON s.id = b.showtime_id
    JOIN movies m ON m.id = s.movie_id
    WHERE b.user_id = ?
    ORDER BY b.id DESC
  ");
  $stmt->execute([$u['id']]);
  $rows = $stmt->fetchAll();
  foreach ($rows as &$r) $r['poster'] = $r['poster_url'];
  ok($rows);
}

if ($method === 'POST') {
  $u = require_login();
  $in = json_input();
  $sid = (int)($in['showtime_id'] ?? 0);
  $seats = $in['seats'] ?? [];

  if (!$sid || !is_array($seats) || !count($seats)) fail('showtime_id and seats required');

  $st = pdo()->prepare("SELECT * FROM showtimes WHERE id = ?");
  $st->execute([$sid]);
  $show = $st->fetch();
  if (!$show) fail('Showtime not found', 404);

  // Compute prices
  $items = [];
  foreach ($seats as $raw) {
    $label = strtoupper(trim($raw));
    $cat = seat_category_from_label($label);
    if (!$cat) fail("Invalid seat: $raw");
    $price = ($cat === 'Gold') ? $show['price_gold'] :
             (($cat === 'Platinum') ? $show['price_platinum'] : $show['price_box']);
    $items[] = ['label' => $label, 'cat' => $cat, 'price' => $price];
  }

  $pdo = pdo();
  $pdo->beginTransaction();
  try {
    $total = array_reduce($items, fn($a,$b)=>$a + (float)$b['price'], 0.0);
    $pdo->prepare("INSERT INTO bookings(user_id, showtime_id, status, total_amount) VALUES(?,?,?,?)")
        ->execute([$u['id'], $sid, 'pending', $total]);
    $bid = (int)$pdo->lastInsertId();

    $ins = $pdo->prepare("INSERT INTO booking_seats(booking_id, showtime_id, seat_label, category, price) VALUES(?,?,?,?,?)");
    foreach ($items as $it) {
      $ins->execute([$bid, $sid, $it['label'], $it['cat'], $it['price']]);
    }

    $pdo->commit();
    ok(['booking_id' => $bid, 'status' => 'pending', 'total' => $total], 201);
  } catch (Exception $e) {
    $pdo->rollBack();
    if (stripos($e->getMessage(), 'uq_seat_per_show') !== false) {
      fail('One or more seats already taken', 409);
    }
    fail('Could not create booking', 500);
  }
}

if ($method === 'DELETE') {
  $u = require_login();
  parse_str($_SERVER['QUERY_STRING'] ?? '', $q);
  $id = (int)($q['id'] ?? 0);
  if (!$id) fail('id required', 400);

  $stmt = pdo()->prepare("SELECT user_id FROM bookings WHERE id = ?");
  $stmt->execute([$id]);
  $r = $stmt->fetch();
  if (!$r) fail('Not found', 404);
  if ($u['role'] !== 'Admin' && (int)$r['user_id'] !== (int)$u['id']) fail('Forbidden', 403);

  pdo()->prepare("UPDATE bookings SET status='cancelled' WHERE id = ?")->execute([$id]);
  pdo()->prepare("DELETE FROM booking_seats WHERE booking_id = ?")->execute([$id]);

  ok(['id' => $id, 'status' => 'cancelled']);
}

fail('Method Not Allowed', 405);
