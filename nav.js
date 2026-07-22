// ============================================================
//  e-Purohita — nav.js
//  Shared nav logic. Include on every family-facing page.
//  Adds "Namaste, [Name] ▾" dropdown when logged in.
//  Replaces the "Sign in" link.
// ============================================================

(async function initNav(){
  // Inject the dropdown CSS once
  if(!document.getElementById('navDropdownStyle')){
    const style = document.createElement('style');
    style.id = 'navDropdownStyle';
    style.textContent = `
      .nav-user-wrap{position:relative;}
      .nav-user-btn{display:inline-flex;align-items:center;gap:.35em;
        font-family:var(--body);font-size:.88rem;font-weight:800;
        color:var(--kumkum);background:none;border:none;cursor:pointer;
        padding:.2em 0;letter-spacing:0;}
      .nav-user-btn .chevron{font-size:.7rem;transition:transform .2s;}
      .nav-user-btn.open .chevron{transform:rotate(180deg);}
      .nav-dropdown{display:none;position:absolute;top:calc(100% + 8px);right:0;
        background:var(--parchment);border:1px solid var(--hair);border-radius:4px;
        box-shadow:0 8px 24px -8px rgba(42,26,16,.28);min-width:180px;z-index:200;
        overflow:hidden;animation:ddIn .18s ease;}
      @keyframes ddIn{from{opacity:0;transform:translateY(-6px);}to{opacity:1;transform:translateY(0);}}
      .nav-dropdown.open{display:block;}
      .nav-dropdown a,.nav-dropdown button{display:flex;align-items:center;gap:.6em;
        width:100%;padding:11px 16px;font-family:var(--body);font-size:.88rem;font-weight:700;
        color:var(--ink);background:none;border:none;border-bottom:1px solid var(--hair);
        cursor:pointer;text-decoration:none;transition:.12s;}
      .nav-dropdown a:last-child,.nav-dropdown button:last-child{border-bottom:none;}
      .nav-dropdown a:hover,.nav-dropdown button:hover{background:var(--sandal);color:var(--kumkum);}
      .nav-dropdown .dd-signout{color:var(--kumkum);}
    `;
    document.head.appendChild(style);
  }

  // Only run on pages with a nav
  const nav = document.querySelector('nav.links');
  if(!nav) return;

  // Check login state
  const { data:{ session } } = await db.auth.getSession();

  // Remove existing sign-in link if present
  const signinLink = nav.querySelector('a[href="family-login.html"]');
  if(signinLink) signinLink.remove();
  // Remove any existing user wrap (avoid duplicates on re-runs)
  const existing = nav.querySelector('.nav-user-wrap');
  if(existing) existing.remove();

  if(!session){
    // Not logged in — add Sign in link
    const a = document.createElement('a');
    a.href = 'family-login.html';
    a.textContent = 'Sign in';
    a.style.fontWeight = '800';
    a.addEventListener('click', ()=>{
      // Remember where they came from
      localStorage.setItem('redirectAfterLogin', location.href);
    });
    nav.appendChild(a);
    return;
  }

  // Logged in — get their name from family_profiles
  let displayName = '';
  try{
    const { data:profile } = await db.from('family_profiles')
      .select('name').eq('user_id', session.user.id).maybeSingle();
    displayName = profile?.name || session.user.email.split('@')[0];
  } catch(e){
    displayName = session.user.email.split('@')[0];
  }

  // Build dropdown
  const wrap = document.createElement('div');
  wrap.className = 'nav-user-wrap';

  const btn = document.createElement('button');
  btn.className = 'nav-user-btn';
  btn.innerHTML = `Namaste, ${displayName.split(' ')[0]} <span class="chevron">▾</span>`;

  const dd = document.createElement('div');
  dd.className = 'nav-dropdown';
  dd.innerHTML = `
    <a href="family-profile.html">👤 My Profile</a>
    <a href="my-bookings.html">🗓️ My Bookings</a>
    <button class="dd-signout" id="navSignOutBtn">↪ Sign out</button>
  `;

  wrap.appendChild(btn);
  wrap.appendChild(dd);
  nav.appendChild(wrap);

  // Toggle dropdown
  btn.addEventListener('click', e => {
    e.stopPropagation();
    const isOpen = dd.classList.contains('open');
    dd.classList.toggle('open', !isOpen);
    btn.classList.toggle('open', !isOpen);
  });

  // Close on outside click
  document.addEventListener('click', () => {
    dd.classList.remove('open');
    btn.classList.remove('open');
  });

  // Close on Escape
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape'){
      dd.classList.remove('open');
      btn.classList.remove('open');
    }
  });

  // Sign out
  document.getElementById('navSignOutBtn').addEventListener('click', async () => {
    await db.auth.signOut();
    location.href = 'index.html';
  });

  // Also update "My Bookings" links in nav to be visible
  const mybookingsLink = nav.querySelector('a[href="my-bookings.html"]');
  if(mybookingsLink) mybookingsLink.style.display = '';

})();
