<?php
// api/users.php — user management
require_once __DIR__ . '/util.php';

$method = $_SERVER['REQUEST_METHOD'];
$me = require_login(); // current logged in user (from session)

// --- Helpers ---
function is_admin() {
    global $me;
    return $me && $me['role'] === 'Admin';
}
function is_staff() {
    global $me;
    return $me && $me['role'] === 'Staff';
}
function can_manage_users() {
    return is_admin() || is_staff();
}
function forbid_staff_on_admin_role($role) {
    if (is_staff() && $role === 'Admin') {
        fail('Staff cannot assign or promote Admin role', 403);
    }
}

/* ===== LIST ===== */
if ($method === 'GET') {
    if (!can_manage_users()) fail('Forbidden', 403);

    // ✅ Explicit prepared statement even if no input
    $stmt = pdo()->prepare("SELECT id, first_name, last_name, email, role, status, created_at 
                            FROM users ORDER BY id DESC");
    $stmt->execute();
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    ok($rows);
}

/* ===== CREATE ===== */
if ($method === 'POST') {
    if (!can_manage_users()) fail('Forbidden', 403);
    $in = json_input();

    // ✅ Required fields
    foreach (['first_name','last_name','email','password'] as $k) {
        if (empty($in[$k])) fail("Missing field: $k");
    }
    if (!filter_var($in['email'], FILTER_VALIDATE_EMAIL)) fail('Invalid email');

    // ✅ Role and status defaults
    $role   = $in['role']   ?? 'User';
    $status = $in['status'] ?? 'Active';

    // ✅ Staff rules: can only create Users
    if (is_staff() && $role !== 'User') {
        fail('Staff cannot create Admin or Staff accounts. Only User accounts are allowed.', 403);
    }
    forbid_staff_on_admin_role($role);

    $hash = password_hash($in['password'], PASSWORD_DEFAULT);

    // ✅ Insert securely
    $stmt = pdo()->prepare("INSERT INTO users (first_name,last_name,email,role,status,password_hash) 
                            VALUES (?,?,?,?,?,?)");
    $stmt->execute([
        $in['first_name'],
        $in['last_name'],
        strtolower($in['email']),
        $role,
        $status,
        $hash
    ]);

    ok(['id' => pdo()->lastInsertId()], 201);
}


/* ===== UPDATE ===== */
if ($method === 'PUT' || $method === 'PATCH') {
  if (!can_manage_users() && !$me) fail('Forbidden', 403);

  parse_str($_SERVER['QUERY_STRING'] ?? '', $q);
  $id = (int)($q['id'] ?? 0);
  if (!$id) fail('id required', 400);

  $in = json_input();

  // Restrict: normal User or Staff can only update their own profile
  if (!is_admin()) {
    if ($id !== (int)$me['id']) {
      fail('You can only update your own profile', 403);
    }

    // Staff cannot change their own role to Admin
    if (isset($in['role']) && $in['role'] !== $me['role']) {
      fail('You cannot change your role', 403);
    }

    // Prevent User/Staff from touching status
    if (isset($in['status'])) {
      unset($in['status']);
    }
  } else {
    // Admin-specific restriction: prevent Staff promoting to Admin
    if (isset($in['role'])) {
      forbid_staff_on_admin_role($in['role']);
    }
  }

  $fields = [];
  $args = [];
  foreach (['first_name','last_name','email','role','status'] as $k) {
    if (isset($in[$k])) {
      $fields[] = "$k=?";
      $args[] = $k==='email' ? strtolower($in[$k]) : $in[$k];
    }
  }
  if (isset($in['password']) && $in['password']!=='') {
    $fields[] = "password_hash=?";
    $args[] = password_hash($in['password'], PASSWORD_DEFAULT);
  }
  if (!$fields) fail('Nothing to update');
  $args[] = $id;
  $sql = "UPDATE users SET ".implode(',', $fields)." WHERE id=?";
  pdo()->prepare($sql)->execute($args);
  ok(['id'=>$id]);
}

/* ===== DELETE ===== */
if ($method === 'DELETE') {
    if (!can_manage_users()) fail('Forbidden', 403);
    parse_str($_SERVER['QUERY_STRING'] ?? '', $q);
    $id = (int)($q['id'] ?? 0);
    if (!$id) fail('id required', 400);

    // ✅ Staff cannot delete Admins
    if (is_staff()) {
        $stmt = pdo()->prepare("SELECT role FROM users WHERE id=?");
        $stmt->execute([$id]);
        $target = $stmt->fetchColumn();
        if ($target === 'Admin') {
            fail('Staff cannot delete Admin accounts', 403);
        }
    }

    $stmt = pdo()->prepare("DELETE FROM users WHERE id=?");
    $stmt->execute([$id]);

    ok(['id' => $id]);
}

fail('Method Not Allowed', 405);
