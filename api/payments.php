<?php
// payments.php
require_once __DIR__ . '/util.php';

$method = $_SERVER['REQUEST_METHOD'];
$me = require_login(); // ensure user logged in

/* ===== GET (fetch payment by booking) ===== */
if ($method === 'GET') {
    $booking_id = (int)($_GET['booking_id'] ?? 0);
    if (!$booking_id) fail('booking_id required', 400);

    $stmt = pdo()->prepare("SELECT p.id, p.booking_id, p.amount, p.card_brand, p.card_last4, 
                                   p.exp_month, p.exp_year, p.created_at
                            FROM payments p
                            INNER JOIN bookings b ON p.booking_id = b.id
                            WHERE p.booking_id=? LIMIT 1");
    $stmt->execute([$booking_id]);
    $row = $stmt->fetch();
    if (!$row) ok(null); // no payment yet
    ok($row);
}

/* ===== POST (create payment) ===== */
if ($method === 'POST') {
    $in = json_input();
    $booking_id = (int)($in['booking_id'] ?? 0);
    $card_name  = trim($in['card_name'] ?? '');
    $card_brand = trim($in['card_brand'] ?? '');
    $card_last4 = trim($in['card_last4'] ?? '');
    $exp_month  = (int)($in['exp_month'] ?? 0);
    $exp_year   = (int)($in['exp_year'] ?? 0);
    $cvc        = trim($in['cvc'] ?? '');

    if (!$booking_id || !$card_name || !$card_brand || !$card_last4 || !$exp_month || !$exp_year || !$cvc) {
        fail('Missing required fields', 400);
    }

    // Ensure booking exists and belongs to current user
    $stmt = pdo()->prepare("SELECT * FROM bookings WHERE id=? LIMIT 1");
    $stmt->execute([$booking_id]);
    $booking = $stmt->fetch();
    if (!$booking) fail('Booking not found', 404);
    if ($booking['status'] === 'confirmed') fail('Booking already confirmed', 400);

    // Insert payment record
    $stmt = pdo()->prepare("INSERT INTO payments 
        (booking_id, amount, card_name, card_brand, card_last4, exp_month, exp_year, created_at) 
        VALUES (?,?,?,?,?,?,?,NOW())");
    $stmt->execute([
        $booking_id,
        $booking['total_amount'],
        $card_name,
        $card_brand,
        $card_last4,
        $exp_month,
        $exp_year
    ]);

    // Mark booking as confirmed
    $stmt = pdo()->prepare("UPDATE bookings SET status='confirmed' WHERE id=?");
    $stmt->execute([$booking_id]);

    ok(['payment_id'=>pdo()->lastInsertId(), 'booking_id'=>$booking_id]);
}

fail('Method Not Allowed', 405);
