// js/common.js

/* ---------- Basic helpers ---------- */
function byId(id){ return document.getElementById(id); }
function qs(sel, root=document){ return root.querySelector(sel); }
function qsa(sel, root=document){ return Array.from(root.querySelectorAll(sel)); }
function fmtAUD(n){ return new Intl.NumberFormat('en-AU',{style:'currency',currency:'AUD'}).format(n); }
function getParam(name){ return new URLSearchParams(location.search).get(name); }

/* ---------- Session (via API) ---------- */
let __currentUser = null; // cached
async function fetchCurrentUser(){
  try { 
    const res = await Auth.me();
    // unwrap .data if wrapped
    __currentUser = res && res.data ? res.data : res;
  } catch(_){ 
    __currentUser = null; 
  }
  return __currentUser;
}
function currentUserSync(){ return __currentUser; }

/* ---------- Contact modal (global) ---------- */
function setupContactModal(){
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop'; backdrop.id = 'contactModal';
  backdrop.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true">
      <div class="modal-header">
        <div class="modal-title">Contact Us</div>
        <button class="btn btn-muted" id="contactClose">Close</button>
      </div>
      <div class="modal-body">
         <form id="contactForm">
           <div class="form-row">
             <div><label>Your Name</label><input type="text" required id="cname" placeholder="Full name"></div>
             <div><label>Email</label><input type="email" required id="cemail" placeholder="you@example.com"></div>
           </div>
           <label>Subject</label><input type="text" required id="csubject" placeholder="Subject">
           <label>Message</label><textarea required id="cmessage" placeholder="How can we help?"></textarea>
           <div class="form-actions">
             <button type="button" class="btn btn-muted" id="contactCancel">Cancel</button>
             <button type="submit" class="btn">Send</button>
           </div>
         </form>
         <div id="contactThanks" class="hidden">
           <p>Thanks! Captured locally (demo mode).</p>
         </div>
      </div>
    </div>`;
  document.body.append(backdrop);

  // open triggers
  qsa('.contact-trigger').forEach(el => el.addEventListener('click', ()=>backdrop.classList.add('show')));

  function close(){ backdrop.classList.remove('show'); }
  backdrop.addEventListener('click', (e)=>{ if(e.target===backdrop) close(); });
  backdrop.querySelector('#contactClose').addEventListener('click', close);
  backdrop.querySelector('#contactCancel').addEventListener('click', close);

  backdrop.querySelector('#contactForm').addEventListener('submit', e=>{
    e.preventDefault();
    localStorage.setItem('flicks.contact.last', JSON.stringify({
      name: byId('cname').value.trim(),
      email: byId('cemail').value.trim(),
      subject: byId('csubject').value.trim(),
      message: byId('cmessage').value.trim(),
      ts: new Date().toISOString()
    }));
    byId('contactThanks').classList.remove('hidden');
    e.target.classList.add('hidden');
  });
}

/* ---------- Navbar + footer ---------- */
function mountChrome(active='', user=null){
  // Navbar
  const nav = document.createElement('div');
  nav.className='navbar';

  // Admin/Staff panel link
  let panelLink = '';
  if(user && (user.role==='Admin' || user.role==='Staff')){
    const label = user.role==='Staff' ? 'Staff Panel' : 'Admin Panel';
    panelLink = `<a href="admin.html" class="${active==='admin'?'active':''}">${label}</a>`;
  }

  // My Profile link (Users + Staff)
  let profileLink = '';
  if(user && (user.role==='User' || user.role==='Staff')){
    profileLink = `<a href="profile.html" class="${active==='profile'?'active':''}">My Profile</a>`;
  }

  // My Bookings link (Users only)
  let myBookingsLink = '';
  if(user && user.role === 'User'){
    myBookingsLink = `<a href="my-bookings.html" class="${active==='mybookings'?'active':''}">My Bookings</a>`;
  }

  nav.innerHTML = `
  <div class="inner container">
     <div class="logo"><a href="index.html" style="color:#fff">Flicks</a></div>
     <div class="nav-links">
        <a href="index.html" class="${active==='home'?'active':''}">Home</a>
        <a href="movies.html" class="${active==='movies'?'active':''}">Movies</a>
        ${myBookingsLink}
        ${profileLink}
        <a href="#" class="contact-trigger">Contact</a>
        ${user 
          ? `<span class="tag">Hi, ${user.first_name}</span><a href="#" id="signOutLink">Sign out</a>` 
          : `<a href="login.html" class="${active==='login'?'active':''}">Login</a>`}
        ${panelLink}
     </div>
  </div>`;

  document.body.prepend(nav);

  // Sign out link
  const so = nav.querySelector('#signOutLink');
  if(so){
    so.addEventListener('click', async (e)=>{
      e.preventDefault();
      try{ await Auth.logout(); }catch(_){}
      location.href='index.html';
    });
  }

  // ---- Footer ----
  const foot = document.createElement('footer');
  foot.className='footer sample-layout';
  foot.innerHTML = `
    <div class="inner container footer-grid">
      <div class="foot-col">
        <h4>OUR OFFICE</h4>
        <div class="map">
          <iframe
            title="Map"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            src="https://www.openstreetmap.org/export/embed.html?bbox=149.175%2C-35.330%2C149.205%2C-35.295&amp;layer=mapnik&amp;marker=-35.318%2C149.190">
          </iframe>
        </div>
        <div class="contact-lines">
          <div>t: (02) 6100 1234</div>
          <div>102 Gladstone Street, Fyshwick ACT 2609</div>
        </div>
      </div>
      <div class="foot-col">
        <h4>SAY HELLO</h4>
        <p>If you’re interested in working with us or just want to say hello, simply drop us a line!</p>
        <a class="email-link" href="mailto:hello@flicks.local">hello@flicks.local</a>
      </div>
      <div class="foot-col">
        <h4>SUBSCRIBE US</h4>
        <div class="socials">
          <a href="#" aria-label="Facebook">f</a>
          <a href="#" aria-label="Twitter">t</a>
          <a href="#" aria-label="Instagram">ig</a>
          <a href="#" aria-label="LinkedIn">in</a>
        </div>
        <form class="subscribe-form">
          <input type="email" placeholder="Your email" required>
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
    <div class="copyright">© ${new Date().getFullYear()} Flicks. All rights reserved.</div>
  `;
  document.body.append(foot);

  // simple subscribe handler
  const subForm = foot.querySelector('.subscribe-form');
  if(subForm){
    subForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const email = subForm.querySelector('input[type="email"]').value.trim();
      if(email){ alert('Thanks for subscribing!'); subForm.reset(); }
    });
  }

  setupContactModal();
}

/* ---------- Auto-mount + user resolve ---------- */
document.addEventListener('DOMContentLoaded', async ()=>{
  const active = window.__ACTIVE || '';
  const user = await fetchCurrentUser();
  mountChrome(active, user);
});
