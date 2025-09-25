
window.__ACTIVE='home';

document.addEventListener('DOMContentLoaded', () => {
  seedMovies();
  const featured = getMovies().filter(m => m.featured);
  const track = document.querySelector('.slider-track');
  featured.forEach(m => {
    const el = document.createElement('div');
    el.className='movie-tile';
    el.innerHTML = `
      <a href="movie-details.html?id=${m.id}">
        <div class="movie-poster"><img src="${m.poster}" alt="${m.title}"></div>
        <div class="movie-title">${m.title}</div>
        <div class="movie-meta">${m.year} • ${m.genre} • ⭐ ${m.rating}</div>
      </a>`;
    track.append(el);
  });

  const slider = document.querySelector('.slider');
  const prev = slider.querySelector('.prev');
  const next = slider.querySelector('.next');
  prev.addEventListener('click', ()=>track.scrollBy({left:-400,behavior:'smooth'}));
  next.addEventListener('click', ()=>track.scrollBy({left:400,behavior:'smooth'}));
});
