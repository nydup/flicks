<?php
// logout.php
require_once __DIR__ . '/util.php';

$_SESSION = [];
session_destroy();

ok(['message' => 'Logged out']);
