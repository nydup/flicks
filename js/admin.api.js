// js/admin.api.js
// Admin / Staff panel logic for managing movies, users, reviews, showtimes, and bookings

window.__ACTIVE = 'admin';

// Escape HTML entities to prevent XSS
const esc = s => (s || '').replace(/[&<>"']/g, m => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[m]));

// Render stars inline for ratings
const starsInline = n => `${'★'.repeat(Number(n) || 0)}${'☆'.repeat(5 - (Number(n) || 0))}`;

/* ==========================================================
   MOVIES SECTION
   ========================================================== */

// Fetch and render the movies table
async function renderMovieTable() {
  const tb = byId('tbody');
  tb.innerHTML = '<tr><td colspan="7">Loading…</td></tr>';
  try {
    const list = await Movies.list();
    tb.innerHTML = '';
    list.forEach(m => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><img src="${m.poster_url || ''}" style="width:40px;height:60px;object-fit:cover;border-radius:6px"></td>
        <td>${esc(m.title)}</td>
        <td>${esc(m.genre || '')}</td>
        <td>${m.year || ''}</td>
        <td>${m.duration || ''} min</td>
        <td>⭐ ${m.rating ?? ''}</td>
        <td class="actions">
          <button class="btn btn-outline" data-action="edit" data-id="${m.id}">Edit</button>
          <button class="btn btn-danger" data-action="delete" data-id="${m.id}">Delete</button>
        </td>`;
      tb.append(tr);
    });
  } catch (e) {
    tb.innerHTML = `<tr><td colspan="7">Failed: ${esc(e.message)}</td></tr>`;
  }
}

// Open movie modal for add/edit
function openMovieModal(mode, movie = {}) {
  const modal = byId('editModal'); modal.classList.add('show');
  modal.querySelector('.modal-title').textContent = mode === 'add' ? 'Add Movie' : 'Edit Movie';
  const f = byId('editForm'); f.reset(); f.dataset.mode = mode; f.dataset.id = movie.id || '';
  ['title', 'genre', 'year', 'duration', 'rating', 'poster_url', 'trailer_url', 'summary', 'price_tier']
    .forEach(k => { if (f.elements[k]) f.elements[k].value = movie[k] ?? ''; });
  f.elements['featured'].checked = !!Number(movie.featured || 0);
}

// Close movie modal
function closeMovieModal() { byId('editModal').classList.remove('show'); }

/* ==========================================================
   USERS SECTION
   ========================================================== */

// Fetch and render users table
async function renderUsers() {
  const tb = byId('userTbody');
  tb.innerHTML = '<tr><td colspan="5">Loading…</td></tr>';
  try {
    const list = await Users.list();
    tb.innerHTML = '';
    list.forEach(u => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${esc(u.first_name)} ${esc(u.last_name)}</td>
        <td>${esc(u.email)}</td>
        <td>${esc(u.role)}</td>
        <td>${esc(u.status)}</td>
        <td class="actions">
          <button class="btn btn-outline" data-ua="edit" data-id="${u.id}">Edit</button>
          <button class="btn btn-danger" data-ua="delete" data-id="${u.id}">Delete</button>
        </td>`;
      tb.append(tr);
    });
  } catch (e) {
    tb.innerHTML = `<tr><td colspan="5">Failed: ${esc(e.message)}</td></tr>`;
  }
}

// Open user modal for add/edit
function openUserModal(mode, user = {}) {
  const modal = byId('userModal'); modal.classList.add('show');
  modal.querySelector('.modal-title').textContent = mode === 'add' ? 'Add User' : 'Edit User';
  const f = byId('userForm'); f.reset(); f.dataset.mode = mode; f.dataset.id = user.id || '';
  f.elements['firstName'].value = user.first_name || '';
  f.elements['lastName'].value = user.last_name || '';
  f.elements['email'].value = user.email || '';
  f.elements['role'].value = user.role || 'User';
  f.elements['status'].value = user.status || 'Active';
  f.elements['password'].value = '';
  if (mode === 'edit') { f.elements['password'].placeholder = '(leave unchanged)'; }

  // Staff cannot assign Admin role
  const me = currentUserSync();
  if (me && me.role === 'Staff') {
    const roleSelect = f.elements['role'];
    Array.from(roleSelect.options).forEach(opt => {
      if (opt.value === 'Admin') { opt.style.display = 'none'; }
    });
    if (roleSelect.value === 'Admin') { roleSelect.value = 'User'; }
  }
}

// Close user modal
function closeUserModal() { byId('userModal').classList.remove('show'); }

/* ==========================================================
   REVIEWS SECTION
   ========================================================== */

// Collect all reviews across all movies
async function allReviewsFlat() {
  const items = [];
  const movies = await Movies.list();
  for (const m of movies) {
    const list = await Reviews.listByMovie(m.id);
    list.forEach(r => {
      items.push({ ...r, movie_id: m.id, movie_title: m.title, name: `${r.first_name || ''} ${r.last_name || ''}`.trim() });
    });
  }
  items.sort((a, b) => new Date(b.updated_at || b.created_at) - new Date(a.updated_at || a.created_at));
  return items;
}

// Render reviews table
async function renderReviewsTable() {
  const tb = byId('reviewTbody');
  tb.innerHTML = '<tr><td colspan="7">Loading…</td></tr>';
  try {
    const items = await allReviewsFlat();
    tb.innerHTML = '';
    items.forEach(r => {
      const tr = document.createElement('tr');
      const snip = (r.text || '').length > 120 ? esc(r.text.slice(0, 117)) + '…' : esc(r.text || '');
      tr.innerHTML = `
        <td>${esc(r.movie_title)}</td>
        <td>${esc(r.name || '')}</td>
        <td>${starsInline(r.rating || 0)}</td>
        <td>${Number(r.like_count || 0)}</td>
        <td>${new Date(r.updated_at || r.created_at).toLocaleString()}</td>
        <td>${snip}</td>
        <td class="actions">
          <button class="btn btn-outline" data-ra="view" data-mid="${r.movie_id}" data-id="${r.id}">View</button>
          <button class="btn btn-danger" data-ra="delete" data-mid="${r.movie_id}" data-id="${r.id}">Delete</button>
        </td>`;
      tb.append(tr);
    });
  } catch (e) {
    tb.innerHTML = `<tr><td colspan="7">Failed: ${esc(e.message)}</td></tr>`;
  }
}

// Open review modal (view only)
function openReviewModal(mode, rec) {
  const modal = byId('reviewModal'); modal.classList.add('show');
  byId('reviewModalTitle').textContent = 'View Review';
  byId('rmMovie').value = rec.movie_title || '';
  byId('rmUser').value = rec.name || '';
  byId('rmText').value = rec.text || '';
  byId('rmLikes').value = Number(rec.like_count || 0) + ' like(s)';
  const setPick = v => {
    byId('rmRating').value = v;
    [...byId('rmStars').querySelectorAll('.star')].forEach(s => s.classList.toggle('on', Number(s.dataset.v) <= v));
  };
  setPick(Number(rec.rating || 0));
  byId('rmText').disabled = true;
  byId('saveReview').style.display = 'none';
}

// Close review modal
function closeReviewModal() { byId('reviewModal').classList.remove('show'); }

/* ==========================================================
   SHOWTIMES SECTION
   ========================================================== */

// Render showtimes list
async function renderShowtimes() {
  const mount = byId('showtimesList'); mount.textContent = 'Loading…';
  try {
    const movies = await Movies.list();
    const rows = [];
    for (const m of movies) {
      const st = await Showtimes.byMovie(m.id);
      st.forEach(s => rows.push({ ...s, movie: m.title }));
    }
    rows.sort((a, b) => new Date(a.starts_at) - new Date(b.starts_at));
    if (!rows.length) { mount.textContent = 'No showtimes yet.'; return; }

    const tbl = document.createElement('table'); tbl.className = 'table';
    tbl.innerHTML = `<thead><tr><th>Movie</th><th>When</th><th>Auditorium</th><th>Gold</th><th>Platinum</th><th>Box</th><th>Actions</th></tr></thead><tbody></tbody>`;
    const tb = tbl.querySelector('tbody');
    rows.forEach(r => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${esc(r.movie)}</td>
        <td>${new Date(r.starts_at).toLocaleString()}</td>
        <td>${esc(r.auditorium)}</td>
        <td>$${Number(r.price_gold).toFixed(2)}</td>
        <td>$${Number(r.price_platinum).toFixed(2)}</td>
        <td>$${Number(r.price_box).toFixed(2)}</td>
        <td class="actions">
          <button class="btn btn-outline" data-sa="edit" data-id="${r.id}">Edit</button>
          <button class="btn btn-danger" data-sa="delete" data-id="${r.id}">Delete</button>
        </td>`;
      tb.append(tr);
    });
    mount.innerHTML = ''; mount.append(tbl);
  } catch (e) {
    mount.textContent = 'Failed: ' + e.message;
  }
}

// Open showtime modal for add/edit
function openShowModal(mode, data = {}) {
  const modal = byId('showModal'); modal.classList.add('show');
  modal.querySelector('.modal-title').textContent = mode === 'add' ? 'Add Showtime' : 'Edit Showtime';
  const f = byId('showForm'); f.reset(); f.dataset.mode = mode; f.dataset.id = data.id || '';
  (async () => {
    const movies = await Movies.list();
    const sel = f.elements['movie_id']; sel.innerHTML = '';
    movies.forEach(m => {
      const opt = document.createElement('option'); opt.value = m.id; opt.textContent = m.title; sel.append(opt);
    });
    if (data.movie_id) sel.value = data.movie_id;
  })();
  if (data.starts_at) f.elements['starts_at'].value = data.starts_at.replace(' ', 'T').slice(0, 16);
  ['auditorium', 'price_gold', 'price_platinum', 'price_box']
    .forEach(k => { if (f.elements[k]) f.elements[k].value = data[k] ?? f.elements[k].value; });
}

// Close showtime modal
function closeShowModal() { byId('showModal').classList.remove('show'); }

/* ==========================================================
   BOOKINGS SECTION (SEARCH ONLY)
   ========================================================== */

// Render bookings only when a search term is entered
async function renderOrders(filter = '') {
  const mount = byId('ordersList');
  if (!filter) {
    mount.textContent = 'Enter a keyword to search for bookings.';
    return;
  }
  mount.textContent = 'Searching…';
  try {
    const rows = await Bookings.listAll();
    const f = filter.toLowerCase();
    const filtered = rows.filter(r =>
      (r.title && r.title.toLowerCase().includes(f)) ||
      (r.starts_at && r.starts_at.toLowerCase().includes(f)) ||
      (r.first_name && r.first_name.toLowerCase().includes(f)) ||
      (r.last_name && r.last_name.toLowerCase().includes(f)) ||
      (String(r.id).includes(f)) ||
      (r.status && r.status.toLowerCase().includes(f))
    );

    if (!filtered.length) { mount.textContent = 'No bookings found.'; return; }

    // Group bookings by movie title
    const groups = filtered.reduce((acc, r) => {
      (acc[r.title] ||= []).push(r);
      return acc;
    }, {});

    const frag = document.createDocumentFragment();
    Object.keys(groups).sort((a, b) => a.localeCompare(b)).forEach(title => {
      const h = document.createElement('h3');
      h.style.margin = '18px 0 8px';
      h.textContent = title;
      frag.append(h);

      const tbl = document.createElement('table'); tbl.className = 'table';
      tbl.innerHTML = `
        <thead>
          <tr><th>ID</th><th>User</th><th>Showtime</th><th>Status</th><th>Total</th><th>Action</th></tr>
        </thead><tbody></tbody>`;
      const tb = tbl.querySelector('tbody');

      groups[title].forEach(r => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${r.id}</td>
          <td>${(r.first_name || '')} ${(r.last_name || '')}</td>
          <td>${new Date(r.starts_at).toLocaleString()}</td>
          <td>${r.status}</td>
          <td>$${Number(r.total_amount).toFixed(2)}</td>
          <td><a class="btn btn-outline" href="payment.html?booking_id=${r.id}">Open</a></td>`;
        tb.append(tr);
      });
      frag.append(tbl);
    });

    mount.innerHTML = ''; mount.append(frag);
  } catch (e) {
    mount.textContent = 'Failed: ' + e.message;
  }
}

/* ==========================================================
   INIT & EVENT BINDINGS
   ========================================================== */

document.addEventListener('DOMContentLoaded', async () => {
  const me = await fetchCurrentUser();
  if (!me || (me.role !== 'Admin' && me.role !== 'Staff')) {
    alert('Admins or Staff only');
    location.href = 'login.html';
    return;
  }

  // Hide certain sections for Staff
  if (me.role === 'Staff') {
    byId('tabMovies').style.display = 'none';
    byId('moviesPanel').style.display = 'none';
    byId('tabOrders').style.display = 'none';
    byId('ordersPanel').style.display = 'none';
  }

  /* --- Movies handlers (Admin only) --- */
  if (me.role === 'Admin') {
    await renderMovieTable();
    byId('addNew').addEventListener('click', () => openMovieModal('add'));
    byId('table').addEventListener('click', async e => {
      const btn = e.target.closest('button'); if (!btn) return;
      const id = Number(btn.dataset.id); const act = btn.dataset.action;
      try {
        if (act === 'edit') {
          const list = await Movies.list();
          openMovieModal('edit', list.find(x => x.id === id));
        } else if (act === 'delete') {
          if (confirm('Delete this movie?')) { await Movies.remove(id); await renderMovieTable(); }
        }
      } catch (err) { alert(err.message); }
    });
    byId('editModal').addEventListener('click', e => { if (e.target.id === 'editModal') closeMovieModal(); });
    byId('closeEdit').addEventListener('click', closeMovieModal);
    byId('cancelEdit').addEventListener('click', closeMovieModal);
    byId('editForm').addEventListener('submit', async e => {
      e.preventDefault();
      const f = e.target;
      const payload = {
        title: f.title.value.trim(), genre: f.genre.value.trim(),
        year: Number(f.year.value), duration: Number(f.duration.value),
        rating: parseFloat(f.rating.value),
        poster_url: f.poster_url.value.trim(), trailer_url: f.trailer_url.value.trim(),
        summary: f.summary.value.trim(), featured: f.featured.checked ? 1 : 0,
        price_tier: f.price_tier.value
      };
      if (!payload.title || !payload.genre || !payload.year || !payload.duration || isNaN(payload.rating)) {
        alert('Fill all fields correctly.'); return;
      }
      try {
        if (f.dataset.mode === 'add') await Movies.create(payload); else await Movies.update(Number(f.dataset.id), payload);
        await renderMovieTable(); closeMovieModal();
      } catch (err) { alert(err.message); }
    });
  }

  /* --- Users handlers --- */
  await renderUsers();
  byId('addUser').addEventListener('click', () => openUserModal('add'));
  byId('userTable').addEventListener('click', async e => {
    const btn = e.target.closest('button'); if (!btn) return;
    const id = Number(btn.dataset.id); const act = btn.dataset.ua;
    const list = await Users.list();
    if (act === 'edit') {
      openUserModal('edit', list.find(x => x.id === id));
    } else if (act === 'delete') {
      const target = list.find(x => x.id === id);
      if (me.role === 'Staff' && target.role === 'Admin') {
        alert('Staff cannot delete Admin accounts.'); return;
      }
      if (confirm('Delete this user?')) { await Users.remove(id); await renderUsers(); }
    }
  });
  byId('userModal').addEventListener('click', e => { if (e.target.id === 'userModal') closeUserModal(); });
  byId('closeUser').addEventListener('click', closeUserModal);
  byId('cancelUser').addEventListener('click', closeUserModal);
  byId('userForm').addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target;
    const payload = {
      first_name: f.firstName.value.trim(),
      last_name: f.lastName.value.trim(),
      email: f.email.value.trim(),
      role: f.role.value,
      status: f.status.value
    };
    if (!payload.first_name || !payload.last_name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      alert('Please fill the form correctly'); return;
    }
    const pass = f.password.value.trim();
    if (me.role === 'Staff' && f.dataset.mode === 'add' && payload.role !== 'User') {
      alert('Staff cannot create Admin or Staff accounts. Only User accounts are allowed.'); return;
    }
    try {
      if (f.dataset.mode === 'add') {
        if (!pass) { alert('Password required'); return; }
        payload.password = pass; await Users.create(payload);
      } else {
        if (pass) payload.password = pass; await Users.update(Number(f.dataset.id), payload);
      }
      await renderUsers(); closeUserModal();
    } catch (err) { alert(err.message); }
  });

  /* --- Reviews handlers --- */
  await renderReviewsTable();
  byId('reviewTable').addEventListener('click', async e => {
    const btn = e.target.closest('button'); if (!btn) return;
    const act = btn.dataset.ra, mid = Number(btn.dataset.mid), rid = Number(btn.dataset.id);
    try {
      const list = await Reviews.listByMovie(mid);
      const rec = list.find(x => x.id === rid); if (!rec) return;
      openReviewModal('view', { ...rec, movie_id: mid, movie_title: (await Movies.get(mid)).title, name: `${rec.first_name || ''} ${rec.last_name || ''}`.trim() });
      if (act === 'delete') {
        if (confirm('Delete this review?')) { await Reviews.remove(rid); await renderReviewsTable(); }
      }
    } catch (err) { alert(err.message); }
  });
  byId('reviewModal').addEventListener('click', e => { if (e.target.id === 'reviewModal') closeReviewModal(); });
  byId('closeReview').addEventListener('click', closeReviewModal);
  byId('cancelReview').addEventListener('click', closeReviewModal);

  /* --- Showtimes handlers --- */
  await renderShowtimes();
  byId('addShowtime').addEventListener('click', () => openShowModal('add'));
  byId('showtimesList').addEventListener('click', async e => {
    const btn = e.target.closest('button'); if (!btn) return;
    const id = Number(btn.dataset.id); const act = btn.dataset.sa;
    try {
      if (act === 'edit') { const rows = await Showtimes.byMovie(0); openShowModal('edit', rows.find(x => x.id === id)); }
      else if (act === 'delete') { if (confirm('Delete this showtime?')) { await Showtimes.remove(id); await renderShowtimes(); } }
    } catch (err) { alert(err.message); }
  });
  byId('showModal').addEventListener('click', e => { if (e.target.id === 'showModal') closeShowModal(); });
  byId('closeShow').addEventListener('click', closeShowModal);
  byId('cancelShow').addEventListener('click', closeShowModal);
  byId('showForm').addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target;
    const payload = {
      movie_id: f.movie_id.value, starts_at: f.starts_at.value.replace('T', ' '),
      auditorium: f.auditorium.value.trim(),
      price_gold: parseFloat(f.price_gold.value), price_platinum: parseFloat(f.price_platinum.value), price_box: parseFloat(f.price_box.value)
    };
    try {
      if (f.dataset.mode === 'add') await Showtimes.create(payload); else await Showtimes.update(Number(f.dataset.id), payload);
      await renderShowtimes(); closeShowModal();
    } catch (err) { alert(err.message); }
  });

  /* --- Bookings search handlers (Admin only) --- */
  if (me.role === 'Admin') {
    byId('ordersList').textContent = 'Enter a keyword to search for bookings.';
    const search = byId('bookingSearch');
    if (search) {
      const form = byId('bookingSearchForm');
      form.addEventListener('submit', e => {
        e.preventDefault(); renderOrders(search.value.trim());
      });
    }
  }

  /* --- Tabs switching --- */
  const moviesPanel = byId('moviesPanel'), usersPanel = byId('usersPanel'),
        reviewsPanel = byId('reviewsPanel'), showPanel = byId('showtimesPanel'),
        ordersPanel = byId('ordersPanel');
  const tabMovies = byId('tabMovies'), tabUsers = byId('tabUsers'),
        tabReviews = byId('tabReviews'), tabShow = byId('tabShowtimes'),
        tabOrders = byId('tabOrders');

  function showTab(which) {
    [moviesPanel, usersPanel, reviewsPanel, showPanel, ordersPanel].forEach(p => p.classList.add('hidden'));
    [tabMovies, tabUsers, tabReviews, tabShow, tabOrders].forEach(t => t.classList.remove('active'));
    if (which === 'movies') { moviesPanel.classList.remove('hidden'); tabMovies.classList.add('active'); }
    else if (which === 'users') { usersPanel.classList.remove('hidden'); tabUsers.classList.add('active'); }
    else if (which === 'reviews') { reviewsPanel.classList.remove('hidden'); tabReviews.classList.add('active'); }
    else if (which === 'showtimes') { showPanel.classList.remove('hidden'); tabShow.classList.add('active'); }
    else { ordersPanel.classList.remove('hidden'); tabOrders.classList.add('active'); }
  }

  tabMovies.addEventListener('click', e => { e.preventDefault(); showTab('movies'); });
  tabUsers.addEventListener('click', e => { e.preventDefault(); showTab('users'); });
  tabReviews.addEventListener('click', e => { e.preventDefault(); showTab('reviews'); });
  tabShow.addEventListener('click', e => { e.preventDefault(); showTab('showtimes'); });
  tabOrders.addEventListener('click', e => { e.preventDefault(); showTab('orders'); });

  // Default tab selection
  if (me.role === 'Staff') { showTab('users'); } else { showTab('movies'); }
});
