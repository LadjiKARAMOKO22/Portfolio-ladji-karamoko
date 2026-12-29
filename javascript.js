// ===================== NAVIGATION ENTRE LES PAGES =====================
// Une seule section .page est visible à la fois, selon l'ancre de l'URL (#about, #contact…)
const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('[data-page]');
const burger = document.getElementById('burger');
const mnav = document.getElementById('mnav');

function showPage(id) {
  // #projets/<slug> : page de détail d'une réalisation (voir projects.js)
  const m = /^projets\/(.+)$/.exec(id);
  if (m && Projects.open(decodeURIComponent(m[1]))) id = 'projet';
  else {
    Projects.close();
    if (id === 'projet' || !document.getElementById(id)) id = 'accueil';
  }
  const navId = id === 'projet' ? 'projects' : id;
  pages.forEach(p => p.classList.toggle('active', p.id === id));
  // lien actif dans le menu ordinateur et dans le menu mobile
  document.querySelectorAll('.nav a.l, #mnav a').forEach(l => {
    const on = l.dataset.page === navId;
    l.classList.toggle('on', on);
    if (on) l.setAttribute('aria-current', 'page'); else l.removeAttribute('aria-current');
  });
  window.scrollTo({ top: 0 });
  // ferme le menu mobile
  burger.setAttribute('aria-expanded', 'false');
  mnav.hidden = true;
}

window.addEventListener('hashchange', () => showPage(location.hash.slice(1)));
showPage(location.hash.slice(1) || 'accueil');

// ===================== ÉCRAN D'INTRO =====================
// À l'arrivée sur l'accueil (sans lien direct vers une autre page), la phrase d'accroche
// s'affiche en plein écran, puis s'efface seule après 4,5 s ou au clic / à la touche Échap.
(() => {
  const intro = document.getElementById('intro');
  if (!intro || location.hash.slice(1)) return;
  intro.hidden = false;
  document.body.style.overflow = 'hidden';
  let done = false;
  const close = () => {
    if (done) return;
    done = true;
    intro.classList.add('out');
    document.body.style.overflow = '';
    document.removeEventListener('keydown', onKey);
    setTimeout(() => { intro.hidden = true; }, 600);
  };
  const onKey = e => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', onKey);
  intro.querySelectorAll('[data-intro-close]').forEach(el => el.addEventListener('click', close));
  intro.querySelector('.btn').focus({ preventScroll: true });
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced) setTimeout(close, 4500);
})();

// « Engagez-moi » : ouvre la page Contact directement sur le formulaire
// (écoute au niveau du document : marche aussi pour les boutons créés par projects.js)
document.addEventListener('click', e => {
  const a = e.target.closest('[data-form]');
  if (!a) return;
  e.preventDefault();
  history.pushState(null, '', '#contact');
  showPage('contact');
  const form = document.getElementById('contact-form');
  form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  // sur téléphone on évite d'ouvrir le clavier d'office
  if (matchMedia('(pointer: fine)').matches) document.getElementById('f-name').focus({ preventScroll: true });
});

// ===================== MENU MOBILE =====================
burger.addEventListener('click', () => {
  const open = burger.getAttribute('aria-expanded') === 'true';
  burger.setAttribute('aria-expanded', String(!open));
  mnav.hidden = open;
});

// ===================== EFFET DE FRAPPE =====================
(function () {
  const el = document.getElementById('tw');
  const words = ['kubectl apply -f portfolio.yaml', 'docker compose up -d', 'ansible-playbook deploy.yml', 'terraform apply', 'git push origin main', 'nmap -sV cible.local'];
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = words[0]; return; }
  let w = 0, i = 0, del = false;
  (function tick() {
    const cur = words[w];
    el.textContent = cur.slice(0, i);
    if (!del && i < cur.length) { i++; setTimeout(tick, 55); }
    else if (!del) { del = true; setTimeout(tick, 1600); }
    else if (i > 0) { i--; setTimeout(tick, 25); }
    else { del = false; w = (w + 1) % words.length; setTimeout(tick, 300); }
  })();
})();

// ===================== ONGLETS « MON PARCOURS » =====================
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => {
      t.classList.toggle('on', t === tab);
      t.setAttribute('aria-selected', String(t === tab));
    });
    document.getElementById('tab-etudes').hidden = tab.dataset.tab !== 'etudes';
    document.getElementById('tab-experiences').hidden = tab.dataset.tab !== 'experiences';
    document.getElementById('tab-progression').hidden = tab.dataset.tab !== 'experiences';
  });
});

// Filtres et pages de « Mes réalisations » : voir projects.js

// ===================== FORMULAIRE (Web3Forms) =====================
// Clé gratuite à obtenir sur https://web3forms.com : les messages arrivent dans votre boîte mail.
// Cette clé est faite pour être publique, elle peut rester dans le code.
const WEB3FORMS_KEY = '508d3493-20b9-4aa2-b926-1ba3b3157465';

(function () {
  const f = document.getElementById('contact-form');
  const st = document.getElementById('form-status');
  // changement de langue : on efface l'ancien message pour ne pas mélanger FR et EN
  document.addEventListener('langchange', () => { st.textContent = ''; st.className = ''; });
  f.addEventListener('submit', e => {
    e.preventDefault();
    st.className = '';
    const name = f.nom.value.trim(), mail = f.email.value.trim(), msg = f.message.value.trim();
    if (!name || !msg || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) {
      st.className = 'err';
      st.textContent = i18n.t('form.invalid');
      return;
    }
    // champ piège rempli = robot : on fait semblant que tout s'est bien passé
    if (f['bot-field'].value) { st.className = 'ok'; st.textContent = i18n.t('form.ok'); f.reset(); return; }
    st.textContent = i18n.t('form.sending');
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: 'Nouveau message depuis le portfolio',
        from_name: 'Portfolio Ladji Karamoko',
        name, email: mail, message: msg, langue: i18n.lang
      })
    })
      .then(r => r.json())
      .then(res => { if (!res.success) throw res.message; st.className = 'ok'; st.textContent = i18n.t('form.ok'); f.reset(); })
      .catch(err => { console.error('Envoi du formulaire échoué :', err); st.className = 'err'; st.textContent = i18n.t('form.fail'); });
  });
})();

// ===================== BANDEAU DES TECHNOLOGIES =====================
// Duplique les pastilles de chaque bandeau pour un défilement en boucle sans coupure.
document.querySelectorAll('.marquee-track').forEach(track => {
  [...track.children].forEach(pill => {
    const copy = pill.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    track.appendChild(copy);
  });
});
