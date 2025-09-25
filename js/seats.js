
window.__ACTIVE='movies';

const PRICES = { Gold: 25, Platinum: 18, Box: 12 };

const LAYOUT = [
  {label:'Gold (Premium)', key:'Gold', rows:['A','B','C','D'], cols:12},
  {label:'Platinum', key:'Platinum', rows:['E','F','G','H'], cols:12},
  {label:'Box (Least)', key:'Box', rows:['I','J','K'], cols:12}
];

function renderLayout(){
  const mount = byId('seatMount');
  mount.innerHTML='';
  LAYOUT.forEach(sec=>{
    const wrap = document.createElement('div');
    wrap.className='card'; wrap.style.marginBottom='16px';
    wrap.innerHTML = `<div class="card-body">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
        <div style="font-weight:800">${sec.label}</div>
        <div class="badge">Price: ${fmt(PRICES[sec.key])}</div>
      </div>
      <div class="seat-grid" data-key="${sec.key}"></div>
    </div>`;
    const grid = wrap.querySelector('.seat-grid');
    grid.style.display='grid';
    grid.style.gridTemplateColumns = `repeat(${sec.cols}, 1fr)`;
    grid.style.gap='8px';
    sec.rows.forEach(r=>{
      for(let c=1;c<=sec.cols;c++){
        const seat = document.createElement('button');
        seat.type='button';
        seat.className='seat';
        seat.dataset.key = sec.key;
        seat.dataset.code = `${r}${c}`;
        seat.textContent = `${r}${c}`;
        grid.append(seat);
      }
    });
    mount.append(wrap);
  });

  // seat styles
  const style = document.createElement('style');
  style.textContent = `
    .seat{padding:8px;border:1px solid #ddd;border-radius:8px;background:#fff;cursor:pointer;font-size:12px}
    .seat[data-key="Gold"]{border-color:#f0b400;background:#fff7da}
    .seat[data-key="Platinum"]{border-color:#b39ddb;background:#f1e7ff}
    .seat[data-key="Box"]{border-color:#90caf9;background:#e7f4ff}
    .seat.selected{outline:3px solid var(--accent)}
    .legend{display:flex;gap:12px;align-items:center;margin:10px 0}
    .legend span{display:inline-flex;align-items:center;gap:6px}
    .screen{margin:18px 0;border-top:6px solid #ccc;border-radius:6px;height:0;padding:0}
  `;
  document.head.append(style);
}

function updateSummary(){
  const sel = qsa('.seat.selected');
  const seats = sel.map(s=>s.dataset.code);
  const total = sel.reduce((sum,s)=>sum + PRICES[s.dataset.key],0);
  byId('selectedSeats').textContent = seats.join(', ') || 'None';
  byId('totalPrice').textContent = fmt(total);
  byId('proceed').disabled = seats.length===0;
}

document.addEventListener('DOMContentLoaded',()=>{
  const id = getParam('id') || sessionStorage.getItem('flicks.selectedMovie');
  const movie = getMovies().find(m=>m.id===id) || getMovies()[0];
  byId('movieTitle').textContent = movie.title;

  renderLayout();
  document.getElementById('seatMount').addEventListener('click', (e)=>{
    const btn = e.target.closest('.seat');
    if(!btn) return;
    btn.classList.toggle('selected');
    updateSummary();
  });

  byId('proceed').addEventListener('click',()=>{
    const seats = qsa('.seat.selected').map(s=>({code:s.dataset.code, tier:s.dataset.key, price:PRICES[s.dataset.key]}));
    const payload = {
      movieId: movie.id,
      seats: seats,
      ts: new Date().toISOString()
    };
    localStorage.setItem(LS_KEYS.BOOKING, JSON.stringify(payload));
    location.href = 'payment.html';
  });

  updateSummary();
});
