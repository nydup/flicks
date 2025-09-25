// js/admin.js
window.__ACTIVE = 'admin';

function esc(s){ return (s||'').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }
const starsInline = n => `${'★'.repeat(n||0)}${'☆'.repeat(5-(n||0))}`;

/* ======================= MOVIES ======================= */
function renderMovieTable(){
  const tb = byId('tbody');
  const list = getMovies();
  tb.innerHTML = '';
  list.forEach(m=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><img src="${m.poster}" alt="" style="width:40px;height:60px;object-fit:cover;border-radius:6px"></td>
      <td>${esc(m.title)}</td>
      <td>${esc(m.genre)}</td>
      <td>${m.year}</td>
      <td>${m.duration} min</td>
      <td>⭐ ${m.rating}</td>
      <td class="actions">
        <button class="btn btn-outline" data-action="edit" data-id="${m.id}">Edit</button>
        <button class="btn btn-danger" data-action="delete" data-id="${m.id}">Delete</button>
      </td>`;
    tb.append(tr);
  });
}
function openMovieModal(mode, movie={}){
  const modal = byId('editModal');
  modal.classList.add('show');
  modal.querySelector('.modal-title').textContent = mode==='add' ? 'Add Movie' : 'Edit Movie';
  const f = byId('editForm');
  f.reset(); f.dataset.mode = mode; f.dataset.id = movie.id || '';
  ['title','genre','year','duration','rating','poster','trailer','summary'].forEach(k=> f.elements[k].value = movie[k] || '');
  f.elements['featured'].checked = !!movie.featured;
}
function closeMovieModal(){ byId('editModal').classList.remove('show'); }

/* ======================= USERS ======================= */
function renderUsers(){
  const tb = byId('userTbody'); tb.innerHTML='';
  getUsers().forEach(u=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${esc(u.firstName)} ${esc(u.lastName)}</td>
      <td>${esc(u.email)}</td>
      <td>${esc(u.role)}</td>
      <td>${esc(u.status)}</td>
      <td class="actions">
        <button class="btn btn-outline" data-ua="edit" data-id="${u.id}">Edit</button>
        <button class="btn btn-danger" data-ua="delete" data-id="${u.id}">Delete</button>
      </td>`;
    tb.append(tr);
  });
}
function openUserModal(mode, user={}){
  const modal = byId('userModal');
  modal.classList.add('show');
  modal.querySelector('.modal-title').textContent = mode==='add' ? 'Add User' : 'Edit User';
  const f = byId('userForm');
  f.reset(); f.dataset.mode = mode; f.dataset.id = user.id || '';
  ['firstName','lastName','email','role','status','password'].forEach(k=>{ if(f.elements[k]) f.elements[k].value = user[k] || ''; });
  if(mode==='edit'){ f.elements['password'].placeholder='(leave unchanged)'; f.elements['password'].value=''; }
}
function closeUserModal(){ byId('userModal').classList.remove('show'); }

/* ======================= REVIEWS ======================= */
function allReviewsFlat(){
  const movies = getMovies();
  const all = getAllReviews();
  const items = [];
  for(const m of movies){
    const list = all[m.id] || [];
    list.forEach(r => items.push({...r, movieId:m.id, movieTitle:m.title}));
  }
  items.sort((a,b)=> new Date(b.ts) - new Date(a.ts));
  return items;
}
function renderReviewsTable(){
  const tb = byId('reviewTbody'); tb.innerHTML = '';
  const items = allReviewsFlat();
  items.forEach(r=>{
    const tr = document.createElement('tr');
    const txt = r.text || '';
    const snip = txt.length > 120 ? esc(txt.slice(0,117)) + '…' : esc(txt);
    tr.innerHTML = `
      <td class="nowrap">${esc(r.movieTitle)}</td>
      <td>${esc(r.name)}</td>
      <td>${starsInline(r.rating||0)}</td>
      <td>${(r.likes||[]).length}</td>
      <td>${new Date(r.ts).toLocaleString()}</td>
      <td>${snip}</td>
      <td class="actions">
        <button class="btn btn-outline" data-ra="view" data-mid="${r.movieId}" data-id="${r.id}">View</button>
        <button class="btn btn-outline" data-ra="edit" data-mid="${r.movieId}" data-id="${r.id}">Edit</button>
        <button class="btn btn-danger" data-ra="delete" data-mid="${r.movieId}" data-id="${r.id}">Delete</button>
      </td>`;
    tb.append(tr);
  });
}

function openReviewModal(mode, rec){
  const modal = byId('reviewModal');
  modal.classList.add('show');
  byId('reviewModalTitle').textContent = mode==='edit' ? 'Edit Review' : 'View Review';
  const f = byId('reviewAdminForm');
  f.dataset.mode = mode;
  f.dataset.movieId = rec.movieId;
  f.dataset.id = rec.id;

  byId('rmMovie').value = rec.movieTitle;
  byId('rmUser').value = rec.name;
  byId('rmText').value = rec.text || '';
  byId('rmLikes').value = (rec.likes||[]).length + ' like(s)';

  // star picker
  const setPick = (val)=>{
    byId('rmRating').value = val;
    [...byId('rmStars').querySelectorAll('.star')].forEach(s=> s.classList.toggle('on', Number(s.dataset.v) <= val));
  };
  setPick(rec.rating || 0);

  const editable = (mode==='edit');
  byId('rmText').disabled = !editable;
  byId('saveReview').style.display = editable ? '' : 'none';
  byId('rmStars').classList.toggle('disabled', !editable);

  // attach once per open
  const stars = byId('rmStars');
  stars.onclick = e=>{
    if(!editable) return;
    const el = e.target.closest('.star'); if(!el) return;
    setPick(Number(el.dataset.v));
  };
}

function closeReviewModal(){ byId('reviewModal').classList.remove('show'); }

/* ======================= INIT + EVENTS ======================= */
document.addEventListener('DOMContentLoaded', ()=>{
  seedMovies(); seedUsers();

  /* Movies */
  renderMovieTable();
  byId('addNew').addEventListener('click', ()=>openMovieModal('add'));
  byId('table').addEventListener('click', e=>{
    const btn = e.target.closest('button'); if(!btn) return;
    const id = btn.dataset.id; const act = btn.dataset.action;
    if(act==='edit'){ openMovieModal('edit', getMovies().find(x=>x.id===id)); }
    else if(act==='delete'){
      if(confirm('Delete this movie?')){
        saveMovies(getMovies().filter(x=>x.id!==id));
        renderMovieTable();
      }
    }
  });
  byId('editModal').addEventListener('click', e=>{ if(e.target.id==='editModal') closeMovieModal(); });
  byId('closeEdit').addEventListener('click', closeMovieModal);
  byId('cancelEdit').addEventListener('click', closeMovieModal);
  byId('editForm').addEventListener('submit', e=>{
    e.preventDefault();
    const f = e.target;
    const title = f.title.value.trim(), genre = f.genre.value.trim();
    const year = parseInt(f.year.value,10), duration = parseInt(f.duration.value,10);
    const rating = parseFloat(f.rating.value);
    if(!title || !genre || !year || !duration || isNaN(rating)){ alert('Fill all fields correctly.'); return; }
    const payload = { id: f.dataset.mode==='add' ? 'm'+Math.random().toString(36).slice(2,8) : f.dataset.id, title,genre,year,duration,rating, poster:f.poster.value.trim(), trailer:f.trailer.value.trim(), summary:f.summary.value.trim(), featured:f.featured.checked };
    let list = getMovies(); if(f.dataset.mode==='add') list.push(payload); else list = list.map(x=>x.id===payload.id?{...x,...payload}:x);
    saveMovies(list); renderMovieTable(); closeMovieModal();
  });

  /* Users */
  renderUsers();
  byId('addUser').addEventListener('click', ()=>openUserModal('add'));
  byId('userTable').addEventListener('click', e=>{
    const btn = e.target.closest('button'); if(!btn) return;
    const id = btn.dataset.id; const act = btn.dataset.ua;
    const users = getUsers();
    if(act==='edit'){ openUserModal('edit', users.find(x=>x.id===id)); }
    else if(act==='delete'){
      if(confirm('Delete this user?')){ saveUsers(users.filter(x=>x.id!==id)); renderUsers(); }
    }
  });
  byId('userModal').addEventListener('click', e=>{ if(e.target.id==='userModal') closeUserModal(); });
  byId('closeUser').addEventListener('click', closeUserModal);
  byId('cancelUser').addEventListener('click', closeUserModal);
  byId('userForm').addEventListener('submit', e=>{
    e.preventDefault();
    const f = e.target;
    let {firstName,lastName,email,role,status,password} = Object.fromEntries(new FormData(f).entries());
    firstName = firstName.trim(); lastName = lastName.trim(); email = email.trim();
    if(!firstName || !lastName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ alert('Please fill the form correctly'); return; }
    let list = getUsers();
    if(f.dataset.mode==='add'){
      const id = 'u' + Math.random().toString(36).slice(2,8);
      list.push({id, firstName,lastName,email,role,status,password:password||'changeme'});
    }else{
      list = list.map(u=> u.id!==f.dataset.id ? u : {...u, firstName,lastName,email,role,status, password: password ? password : u.password});
    }
    saveUsers(list); renderUsers(); closeUserModal();
  });

  /* Reviews */
  renderReviewsTable();
  byId('reviewTable').addEventListener('click', e=>{
    const btn = e.target.closest('button'); if(!btn) return;
    const act = btn.dataset.ra, mid = btn.dataset.mid, rid = btn.dataset.id;
    let list = getMovieReviews(mid);
    const idx = list.findIndex(x=>x.id===rid); if(idx<0) return;
    const rec = {...list[idx], movieId: mid, movieTitle: (getMovies().find(m=>m.id===mid)||{}).title||'—'};

    if(act==='view'){ openReviewModal('view', rec); }
    else if(act==='edit'){ openReviewModal('edit', rec); }
    else if(act==='delete'){
      if(confirm('Delete this review?')){
        list = list.filter(x=>x.id!==rid); saveMovieReviews(mid, list); renderReviewsTable();
      }
    }
  });

  // Review modal actions
  const rModal = byId('reviewModal');
  rModal.addEventListener('click', e=>{ if(e.target.id==='reviewModal') closeReviewModal(); });
  byId('closeReview').addEventListener('click', closeReviewModal);
  byId('cancelReview').addEventListener('click', closeReviewModal);
  byId('reviewAdminForm').addEventListener('submit', e=>{
    e.preventDefault();
    const f = e.target;
    if(f.dataset.mode!=='edit'){ closeReviewModal(); return; }
    const mid = f.dataset.movieId, rid = f.dataset.id;
    const txt = byId('rmText').value.trim();
    const rating = Number(byId('rmRating').value)||0;
    if(!txt){ alert('Review text required.'); return; }
    const list = getMovieReviews(mid).map(r=> r.id!==rid ? r : {...r, text:txt, rating, ts:new Date().toISOString()});
    saveMovieReviews(mid, list); renderReviewsTable(); closeReviewModal();
  });

  /* Tabs */
  const moviesPanel = byId('moviesPanel');
  const usersPanel  = byId('usersPanel');
  const reviewsPanel= byId('reviewsPanel');
  const tabMovies   = byId('tabMovies');
  const tabUsers    = byId('tabUsers');
  const tabReviews  = byId('tabReviews');

  function showTab(which){
    [moviesPanel,usersPanel,reviewsPanel].forEach(p=>p.classList.add('hidden'));
    [tabMovies,tabUsers,tabReviews].forEach(t=>t.classList.remove('active'));
    if(which==='movies'){ moviesPanel.classList.remove('hidden'); tabMovies.classList.add('active'); }
    else if(which==='users'){ usersPanel.classList.remove('hidden'); tabUsers.classList.add('active'); }
    else { reviewsPanel.classList.remove('hidden'); tabReviews.classList.add('active'); renderReviewsTable(); }
  }
  tabMovies.addEventListener('click', e=>{ e.preventDefault(); showTab('movies'); });
  tabUsers.addEventListener('click', e=>{ e.preventDefault(); showTab('users'); });
  tabReviews.addEventListener('click', e=>{ e.preventDefault(); showTab('reviews'); });
  showTab('movies');
});
