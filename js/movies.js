
window.__ACTIVE='movies';

function renderRows(list){
  const byGenre = {};
  list.forEach(m => (byGenre[m.genre] = byGenre[m.genre] || []).push(m));
  const mount = document.getElementById('rows');
  mount.innerHTML = '';
  Object.entries(byGenre).forEach(([genre, movies])=>{
    const row = document.createElement('div');
    row.className='genre-row';
    row.innerHTML = `
      <div class="row-header">
        <div class="row-title">${genre}</div>
        <div class="row-actions">
          <button class="nav prev">‹</button>
          <button class="nav next">›</button>
        </div>
      </div>
      <div class="hslider">
        <div class="hslider-track"></div>
      </div>`;
    const track = row.querySelector('.hslider-track');
    movies.forEach(m=>{
      const el = document.createElement('div');
      el.className='movie-tile';
      el.innerHTML = `
        <a href="movie-details.html?id=${m.id}">
          <div class="movie-poster"><img src="${m.poster}" alt="${m.title}"></div>
          <div class="movie-title">${m.title}</div>
          <div class="movie-meta">${m.year} • ⭐ ${m.rating}</div>
        </a>`;
      track.append(el);
    });
    mount.append(row);
    const prev = row.querySelector('.prev');
    const next = row.querySelector('.next');
    prev.addEventListener('click',()=>track.scrollBy({left:-500,behavior:'smooth'}));
    next.addEventListener('click',()=>track.scrollBy({left:500,behavior:'smooth'}));
  });
}

document.addEventListener('DOMContentLoaded',()=>{
  const data = getMovies();
  renderRows(data);

  // Search feature
  const q = document.getElementById('search');
  const genreTags = document.getElementById('genreTags');
  const genres = [...new Set(data.map(m=>m.genre))];
  genres.forEach(g=>{
    const t = document.createElement('span');
    t.className='tag'; t.textContent=g;
    t.addEventListener('click',()=>{
      // toggle active exclusive
      [...genreTags.children].forEach(x=>x.classList.remove('active'));
      if(window.__genre===g){ window.__genre=null; renderRows(filter()); return; }
      t.classList.add('active');
      window.__genre=g; renderRows(filter());
    });
    genreTags.append(t);
  });

  function filter(){
    const term = (q.value||'').toLowerCase().trim();
    return data.filter(m=>{
      const s = !window.__genre || m.genre===window.__genre;
      const t = !term || [m.title, m.genre, String(m.year)].join(' ').toLowerCase().includes(term);
      return s && t;
    });
  }

  q.addEventListener('input', ()=>renderRows(filter()));
});
