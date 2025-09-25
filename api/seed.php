<?php
// seed.php - run once to create an admin and sample movies/showtimes
require_once __DIR__ . '/bootstrap.php';

try {
  // Admin
  $adminEmail = 'admin@flicks.com';
  $stmt = pdo()->prepare("SELECT id FROM users WHERE email=?");
  $stmt->execute([$adminEmail]);
  if (!$stmt->fetch()) {
    pdo()->prepare("INSERT INTO users(first_name,last_name,email,role,status,password_hash) VALUES(?,?,?,?,?,?)")
      ->execute(['Admin','User',$adminEmail,'Admin','Active', password_hash('admin123', PASSWORD_DEFAULT)]);
  }

  // Movies
  $count = pdo()->query("SELECT COUNT(*) c FROM movies")->fetch()['c'] ?? 0;
  if ((int)$count === 0) {
    $mv = pdo()->prepare("INSERT INTO movies(title,year,genre,duration,rating,poster_url,trailer_url,summary,featured,price_tier)
      VALUES(?,?,?,?,?,?,?,?,?,?)");
    $mv->execute(['Dune: Part Two',2024,'Sci-Fi',166,8.6,'https://image.tmdb.org/t/p/w500/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg','https://www.youtube.com/embed/U2Qp5pL3ovA','Paul Atreides unites with Chani...',1,'Gold']);
    $mv->execute(['Inside Out 2',2024,'Animation',95,7.8,'https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg','https://www.youtube.com/embed/LEjhY15eCx0','New emotions join the crew...',1,'Platinum']);
    $mv->execute(['The Batman',2022,'Action',175,7.9,'https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg','https://www.youtube.com/embed/mqqft2x_Aa4','Batman ventures into Gotham’s underworld.',0,'Gold']);
  }

  // Showtimes
  $exists = pdo()->query("SELECT COUNT(*) c FROM showtimes")->fetch()['c'] ?? 0;
  if ((int)$exists === 0) {
    $movies = pdo()->query("SELECT id FROM movies")->fetchAll();
    $base = new DateTime('+1 day');
    $add = pdo()->prepare("INSERT INTO showtimes(movie_id,starts_at,auditorium,price_gold,price_platinum,price_box) VALUES(?,?,?,?,?,?)");
    $i=0;
    foreach($movies as $m){
      for($j=0;$j<3;$j++){
        $dt = clone $base; $dt->modify("+".($i+$j)." days")->setTime(18 + ($j%3)*2, 0);
        $add->execute([$m['id'], $dt->format('Y-m-d H:i:s'), 'Screen '.(($i+$j)%3+1), 22.00, 18.00, 14.00]);
      }
      $i+=2;
    }
  }

  echo json_encode(['ok'=>true,'data'=>'Seed completed']);
} catch (Throwable $e) {
  http_response_code(500);
  echo json_encode(['ok'=>false,'error'=>$e->getMessage()]);
}
