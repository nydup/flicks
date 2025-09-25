<?php
// config.php
return [
  'db' => [
    'host' => '127.0.0.1',
    'name' => 'flicks',
    'user' => 'root',
    'pass' => '',          // set MySQL password
    'charset' => 'utf8mb4'
  ],
  'cors_allowed_origins' => [
    'http://localhost',      
    'http://localhost:5500',
    'http://127.0.0.1'
  ],
];
