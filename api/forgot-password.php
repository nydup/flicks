<?php
require_once __DIR__ . '/util.php';

// Force JSON output
header('Content-Type: application/json');

// Hide warnings from output, log them instead
ini_set('display_errors', 0);
error_reporting(E_ALL);
set_error_handler(function($errno, $errstr, $errfile, $errline){
    file_put_contents(__DIR__ . '/php_errors.log',
        "[".date('c')."] $errstr in $errfile:$errline\n", FILE_APPEND);
    return true; // swallow errors
});

try {
    // Read raw JSON input
    $raw = file_get_contents("php://input");
    $data = json_decode($raw, true);

    $email = isset($data['email']) ? trim($data['email']) : '';
    if (!$email) {
        echo json_encode(["ok" => false, "message" => "Email is required"]);
        exit;
    }

    // Look up user by email
    $stmt = pdo()->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$user) {
        // Always return success (don’t reveal valid/invalid emails)
        echo json_encode([
            "ok" => true,
            "message" => "If this email exists, reset instructions have been sent."
        ]);
        exit;
    }

    // Generate secure reset token valid for 1 hour
    $token   = bin2hex(random_bytes(16));
    $expires = date('Y-m-d H:i:s', time() + 3600);

    // Save token + expiry
    $stmt = pdo()->prepare("UPDATE users SET reset_token=?, reset_expires=? WHERE id=?");
    $stmt->execute([$token, $expires, $user['id']]);

    // Build reset link (temporary: shown on screen)
    $link = "http://localhost/online-movie-booking-system1/reset-password.html?token=" . urlencode($token);

    // Return JSON
    echo json_encode([
        "ok" => true,
        "message" => "Password reset link generated (temporary display).",
        "reset_link" => $link
    ]);

} catch (Throwable $e) {
    // Catch any fatal error and return JSON
    echo json_encode([
        "ok" => false,
        "message" => "Server error: ".$e->getMessage()
    ]);
}
