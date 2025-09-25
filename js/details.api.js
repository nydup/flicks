// js/details.api.js
document.addEventListener('DOMContentLoaded', async ()=>{
  const id = Number(getParam('id'));
  let movie = null;
  try { movie = id ? await Movies.get(id) : (await Movies.list())[0]; }
  catch(e){ /* noop */ }

  if(!movie){ alert('Movie not found'); location.href='movies.html'; return; }

  byId('poster').src = movie.poster_url || '';
  byId('title').textContent = movie.title;
  byId('meta').textContent = `${movie.year ?? ''} • ${movie.genre ?? ''} • ${movie.duration ?? ''} min • ⭐ ${movie.rating ?? ''}`;
  byId('summary').textContent = movie.summary || '';

  // Trailer popup
  const modal = byId('trailerModal'); const iframe = modal.querySelector('iframe');
  byId('watchTrailer').addEventListener('click',()=>{ iframe.src = (movie.trailer_url||'') + (movie.trailer_url?.includes('?')?'&':'?') + 'autoplay=1'; modal.classList.add('show'); });
  modal.addEventListener('click',(e)=>{ if(e.target===modal){ iframe.src=''; modal.classList.remove('show'); }});
  byId('closeTrailer').addEventListener('click',()=>{ iframe.src=''; modal.classList.remove('show'); });

  // Book button (kept frontend-only)
  byId('bookNow').addEventListener('click',()=>{ sessionStorage.setItem('flicks.selectedMovie', movie.id); location.href='select-seat.html?id='+movie.id; });

  /* ===== Reviews ===== */
  const user = currentUserSync(); // fetched in common.js on load
  const form = byId('reviewForm');
  const prompt = byId('loginPrompt');
  const ratingHidden = byId('ratingValue');
  const rateStars = byId('rateStars');
  if(user){ form.classList.remove('hidden'); } else { prompt.classList.remove('hidden'); }

  function starsInline(n){ return `${'★'.repeat(n)}${'☆'.repeat(5-n)}`; }
  function esc(s){ return (s||'').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }
  function timeAgo(iso){ const s=Math.floor((Date.now()-new Date(iso).getTime())/1000); const u=[[31536000,'y'],[2592000,'mo'],[604800,'w'],[86400,'d'],[3600,'h'],[60,'m']]; for(const [sec,l] of u){ if(s>=sec) return Math.floor(s/sec)+l;} return s+'s'; }
  function setPicker(val){ ratingHidden.value = val; [...rateStars.querySelectorAll('.star')].forEach(s=> s.classList.toggle('on', Number(s.dataset.v)<=val)); }

  if(rateStars){ rateStars.addEventListener('click', e=>{ const el = e.target.closest('.star'); if(!el) return; setPicker(Number(el.dataset.v)); }); }

  async function loadReviews(){
    const list = await Reviews.listByMovie(movie.id);
    renderReviews(list);
  }

  function calcAverage(list){
    const ratings = list.map(r=>Number(r.rating)).filter(x=>x>=1);
    const avg = ratings.length ? ratings.reduce((a,b)=>a+b,0)/ratings.length : 0;
    byId('avgStars').textContent = ratings.length ? starsInline(Math.round(avg)) : '';
    byId('avgLabel').textContent = ratings.length ? `${avg.toFixed(1)} from ${ratings.length} rating${ratings.length>1?'s':''}` : 'No ratings yet';
  }

  function renderReviews(list){
    const mount = byId('reviews'); mount.innerHTML='';
    if(list.length===0){ mount.innerHTML = '<p class="movie-meta">No reviews yet. Be the first to comment.</p>'; calcAverage(list); return; }
    list.forEach(r=>{
      const liked = !!r.liked_by_me;
      const likeCount = Number(r.like_count||0);
      const owner = user && r.user_id === user.id;
      const name = `${r.first_name||''} ${r.last_name||''}`.trim() || 'User';
      const div = document.createElement('div');
      div.className='comment'; div.dataset.id = r.id;
      div.innerHTML = `
        <div class="avatar">${name.split(' ').map(x=>x[0]).join('').slice(0,2).toUpperCase()}</div>
        <div>
          <div class="head">
            <span class="name">${esc(name)}</span>
            ${r.rating ? `<span class="avg-stars" title="Rating">${starsInline(Number(r.rating))}</span>`:''}
            <span class="time">· ${timeAgo(r.updated_at || r.created_at)} ago</span>
          </div>
          <div class="text">${esc(r.text)}</div>
          <div class="actions">
            <button data-act="like">${liked?'Unlike':'Like'}${likeCount?` <span class="count">(${likeCount})</span>`:''}</button>
            ${owner?'<button data-act="edit">Edit</button><button data-act="delete">Delete</button>':''}
          </div>
        </div>`;
      mount.append(div);
    });
    calcAverage(list);
  }

  byId('reviews').addEventListener('click', async e=>{
    const btn = e.target.closest('button'); if(!btn) return;
    const act = btn.dataset.act;
    const item = e.target.closest('.comment'); const rid = item?.dataset.id;
    if(!rid) return;

    if(act==='like'){
      try{ await Reviews.toggleLike(Number(rid)); const list=await Reviews.listByMovie(movie.id); renderReviews(list); }catch(err){ alert(err.message); }
    }else if(act==='delete'){
      if(!user){ alert('Please log in'); return; }
      if(confirm('Delete this review?')){
        try{ await Reviews.remove(Number(rid)); const list=await Reviews.listByMovie(movie.id); renderReviews(list); }catch(err){ alert(err.message); }
      }
    }else if(act==='edit'){
      if(!user){ alert('Please log in'); return; }
      // fetch freshest version and render inline editor
      const list = await Reviews.listByMovie(movie.id);
      const rev = list.find(x=>String(x.id)===String(rid)); if(!rev) return;
      const container = item.querySelector('.text'); const actions = item.querySelector('.actions');
      const editor = document.createElement('div');
      editor.innerHTML = `
        <textarea style="width:100%;min-height:100px">${esc(rev.text)}</textarea>
        <div style="display:flex;align-items:center;gap:10px;margin-top:6px">
          <div>Rating:</div>
          <div class="stars">${[1,2,3,4,5].map(v=>`<span class="star ${v<= (rev.rating||0) ? 'on':''}" data-v="${v}">★</span>`).join('')}</div>
        </div>
        <div class="form-actions" style="justify-content:flex-start;margin-top:8px">
          <button class="btn" data-save>Save</button>
          <button class="btn btn-muted" data-cancel>Cancel</button>
        </div>`;
      container.replaceWith(editor); actions.classList.add('hidden');
      let editRating = Number(rev.rating||0);
      editor.querySelector('.stars').addEventListener('click', ev=>{ const st = ev.target.closest('.star'); if(!st) return; editRating = Number(st.dataset.v); [...editor.querySelectorAll('.star')].forEach(s=> s.classList.toggle('on', Number(s.dataset.v)<=editRating)); });
      editor.addEventListener('click', async ev=>{
        if(ev.target.dataset.save!==undefined){
          const newText = editor.querySelector('textarea').value.trim(); if(!newText){ alert('Please write something.'); return; }
          try{ await Reviews.update(Number(rid), { text:newText, rating: editRating }); const list2=await Reviews.listByMovie(movie.id); renderReviews(list2); }catch(err){ alert(err.message); }
        }else if(ev.target.dataset.cancel!==undefined){
          renderReviews(list);
        }
      });
    }
  });

  if(user){
    setPicker(0);
    byId('reviewForm').addEventListener('submit', async (e)=>{
      e.preventDefault();
      const text = byId('reviewText').value.trim();
      const rating = Number(byId('ratingValue').value);
      if(!text){ alert('Please write something.'); return; }
      if(!(rating>=1 && rating<=5)){ alert('Pick a star rating'); return; }
      try{
        await Reviews.create({ movie_id: movie.id, rating, text });
        byId('reviewText').value=''; setPicker(0);
        await loadReviews();
      }catch(err){ alert(err.message); }
    });
  }

  await loadReviews();
});
