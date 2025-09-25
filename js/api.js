// js/api.js

/* ---------- Base fetch wrapper ---------- */
const API_BASE = (()=>{
  if (window.API_BASE) return window.API_BASE.replace(/\/+$/,''); 
  return 'api'; // relative folder "api"
})();

async function api(path, opts = {}) {
  const res = await fetch(`${API_BASE}${path.startsWith('/')?'':'/'}${path}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    ...opts
  });

  const text = await res.text();
  let body;
  try { 
    body = JSON.parse(text); 
  } catch(e){
    const hint = text.slice(0,300).replace(/\s+/g,' ').trim();
    throw new Error(`API returned non-JSON. First 300 chars: ${hint}`);
  }

  if (!res.ok || body.ok === false) {
    throw new Error(body.error || res.statusText || 'Request failed');
  }

  return body.data; // ✅ always return unwrapped .data
}

/* ---------- Auth ---------- */
const Auth = {
  me:     () => api('/me.php'),
  login:  (email, password) => api('/login.php',  { method: 'POST', body: JSON.stringify({ email, password }) }),
  logout: () => api('/logout.php', { method: 'POST' }),
  signup: (first_name, last_name, email, password) => 
            api('/signup.php',{method:'POST', body: JSON.stringify({first_name,last_name,email,password})})
};

/* ---------- Users ---------- */
const Users = {
  list:   () => api('/users.php'),
  create: (u) => api('/users.php', { method:'POST', body: JSON.stringify(u) }),
  update: (id, u) => api('/users.php?id=' + id, { method: 'PUT', body: JSON.stringify(u) }),
  remove: (id) => api('/users.php?id=' + id, { method: 'DELETE' }),
};

/* ---------- Movies ---------- */
const Movies = {
  list:   () => api('/movies.php'),
  get:    (id) => api('/movies.php?id=' + id),
  create: (m) => api('/movies.php', { method:'POST', body: JSON.stringify(m) }),
  update: (id, m) => api('/movies.php?id=' + id, { method: 'PUT', body: JSON.stringify(m) }),
  remove: (id) => api('/movies.php?id=' + id, { method: 'DELETE' }),
};

/* ---------- Showtimes ---------- */
const Showtimes = {
  byMovie: (movieId) => api('/showtimes.php?movie_id='+movieId),
  get: (id) => api('/showtimes.php?id='+id),
  reserved: (showtimeId) => api('/showtimes.php?reserved=1&showtime_id='+showtimeId),
  create: (st) => api('/showtimes.php', {method:'POST', body: JSON.stringify(st)}),
  update: (id, st) => api('/showtimes.php?id='+id, {method:'PUT', body: JSON.stringify(st)}),
  remove: (id) => api('/showtimes.php?id='+id, {method:'DELETE'}),
};

/* ---------- Reviews ---------- */
const Reviews = {
  listByMovie: (movieId)=> api('/reviews.php?movie_id='+movieId),
  create:  (payload)=> api('/reviews.php',{method:'POST',body:JSON.stringify(payload)}),
  update:  (id,payload)=> api('/reviews.php?id='+id,{method:'PUT',body:JSON.stringify(payload)}),
  remove:  (id)=> api('/reviews.php?id='+id,{method:'DELETE'}),
  toggleLike: (reviewId)=> api('/review_likes.php',{method:'POST',body:JSON.stringify({review_id:reviewId})}),
};

/* ---------- Bookings ---------- */
const Bookings = {
  listMine: ()=> api('/bookings.php'),
  get: (id)=> api('/bookings.php?id='+id),
  listAll: ()=> api('/bookings.php?all=1'),
  create: (showtime_id, seats)=> api('/bookings.php',{method:'POST',body:JSON.stringify({showtime_id, seats})}),
  cancel: (id)=> api('/bookings.php?id='+id,{method:'DELETE'}),
};

/* ---------- Payments ---------- */
const Payments = {
  pay: (payload)=> api('/payments.php',{method:'POST',body:JSON.stringify(payload)}),
  get: (bookingId)=> api('/payments.php?booking_id='+bookingId)
};
