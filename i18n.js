// ===================== TRADUCTION FR / EN =====================
// Le texte français reste écrit dans index.html. Chaque élément traduisible porte
// data-i18n="clé" (contenu) ou data-i18n-attr="attribut:clé" (placeholder, aria-label…).
// Le dictionnaire ci-dessous ne contient que l'anglais ; le français est relu dans la page au chargement.
// Langue choisie : ?lang=en dans l'URL, sinon le dernier choix du visiteur, sinon la langue du navigateur.

const EN = {
  // navigation
  'nav.label': 'Main navigation',
  'nav.home': 'Home',
  'nav.about': 'About me',
  'nav.parcours': 'My background',
  'nav.skills': 'Skills',
  'nav.projects': 'My projects',
  'nav.burger': 'Open the menu',
  'lang.switch': 'Passer en français',

  // accueil
  'home.title': 'I am <span class="o">Ladji Karamoko</span>, Cloud / DevOps engineering apprentice',
  'home.quote': `<strong>Cloud / DevOps engineering apprentice</strong>, studying for an <strong>MSc in Cloud</strong> at Epitech Paris.
            I want to specialize in <strong>network infrastructure and its automation</strong>.`,
  'home.pitch': '“An application that goes down means customers who leave. <span class="o">I am learning to keep that from happening.</span>”',
  'home.pitch.cta': 'See how I do it →',
  'intro.skip': 'Enter the site ›',
  'home.months': '33 months',
  'home.from': 'work-study program<br>from January 2027',
  'cta.cv': 'My resume ↗',
  'cta.cv.href': 'CV_LADJI_KARAMOKO_EN.pdf',
  'cta.hire': 'Hire me',

  // qui suis-je
  'about.hello': 'About <span class="hand">🙋🏾‍♂️</span>',
  'about.title': 'Who <span class="o">am I?</span>',
  'about.p1': `I am studying for an <strong>MSc in Cloud at Epitech Paris</strong>, leading to the French
              <strong>Information Systems Architect degree (RNCP level 7, Master's level)</strong>.
              I want to specialize in <strong>network infrastructure and its automation</strong>, building on DevOps, cloud and security.`,
  'about.p2': `Originally from <strong>Abidjan, Côte d'Ivoire</strong>, I am based in <strong>Aubervilliers (93300), Île-de-France (Paris area)</strong>.
              I am looking for a <strong>33-month work-study position starting January 2027</strong> (apprenticeship contract),
              on a <strong>4 weeks at the company / 2 weeks at school</strong> schedule, remote or on-site.`,
  'about.p3': `My Epitech projects cover <strong>container orchestration on Kubernetes (GKE)</strong>,
              an <strong>offensive security audit</strong> on Linux, <strong>real-time backend applications</strong>
              and <strong>full-stack web platforms</strong>. During my DevOps internship, I built
              <strong>GitLab CI/CD</strong> pipelines and automated infrastructure with <strong>Terraform and Ansible</strong>.`,
  'facts.edu': 'Education',
  'facts.degree': 'Target degree',
  'facts.degree.v': "RNCP 7 · Master's level",
  'facts.work': 'Work-study',
  'facts.work.v': '33 months · from Jan. 2027',
  'facts.rhythm': 'Schedule',
  'facts.rhythm.v': '4 wks company / 2 wks school',
  'facts.loc': 'Location',
  'facts.status': 'Status',
  'facts.status.v': 'Available',

  // parcours : études
  'parcours.title': 'My <span class="o">Background</span>',
  'parcours.tab.edu': 'Education &amp; Training',
  'parcours.tab.exp': 'Professional Experience',
  'edu.1.where': 'Epitech Paris <span class="now">Ongoing</span>',
  'edu.1.date': 'Since Sept. 2026',
  'edu.1.desc': "<strong>Information Systems Architect</strong> degree <strong>(RNCP level 7, Master's level)</strong>. Specialization in cloud, network infrastructure and automation.",
  'edu.2.title': "Bachelor's, 1st and 2nd year",
  'edu.2.list': `
                <li>Project management</li>
                <li>Entrepreneurship</li>
                <li>Business communication</li>
              `,
  'edu.3.where': 'École de Spécialité MultiMédia · Abidjan',
  'edu.3.date': 'Dec. 2019 - Aug. 2021',
  'edu.3.title': 'BTS in Computer Science (2-year degree) – Application Developer',
  'edu.3.list': `
                <li>Software and web development</li>
                <li>Networks and systems</li>
                <li>Multimedia</li>
              `,
  'edu.4.title': 'Scientific Baccalaureate',
  'edu.4.desc': 'High school diploma, science track.',

  // parcours : expériences
  'exp.1.date': 'Oct. 2025 - Aug. 2026 · 10 months',
  'exp.1.title': 'Professional and academic projects',
  'exp.1.list': `
                <li><strong>Offensive security audit (pentest)</strong> on Linux environments: command injection, SUID, cron, exposed secrets, using Nmap and ffuf; analysis of network flows and attack surfaces</li>
                <li><strong>Container orchestration</strong>: multi-service application (5 services) on a multi-node Kubernetes cluster (GKE), routing with Traefik, monitoring with cAdvisor</li>
                <li><strong>Real-time chat application</strong>: backend architecture and WebSocket flows, with MongoDB and PostgreSQL</li>
                <li><strong>Full-stack job board web platform</strong>, from design to production</li>
              `,
  'exp.2.date': 'June 2026 · 1 month',
  'exp.2.title': 'Volunteer guide',
  'exp.2.list': `
                <li><strong>Welcoming and guiding</strong> visitors at the trade show</li>
                <li>Identifying exhibitors matching visitors' needs and directing them to the right booths</li>
                <li>Knowing the show map to optimize visitor routes</li>
              `,
  'exp.3.date': 'May - Aug. 2024 · 3 months',
  'exp.3.title': 'DevOps Intern',
  'exp.3.list': `
                <li>Designed and maintained <strong>CI/CD pipelines with GitLab CI/CD</strong> to automate build, testing and deployment</li>
                <li><strong>Containerized</strong> applications with Docker and prepared deployment environments</li>
                <li>Provisioned infrastructure with <strong>Terraform</strong> and configured servers with <strong>Ansible</strong></li>
                <li>Set up <strong>monitoring and centralized logging</strong> to improve visibility over application environments</li>
              `,
  'exp.4.where': 'Coursier Médical (medical courier) · Abidjan',
  'exp.4.date': 'Oct. 2021 - Jan. 2022 · 3 months',
  'exp.4.title': 'WordPress Developer',
  'exp.4.list': `
                <li>Content integration and layout (courier pages, invoicing)</li>
                <li>Performance optimization: <strong>30% faster page load time</strong> (image compression, caching)</li>
                <li>Analyzed client needs and assessed technical requests before approval</li>
                <li>Development, evolutive and corrective maintenance of the website (content, interface)</li>
              `,

  // progression
  'prog.title': 'My <span class="o">Progress</span>',
  'prog.lead': 'What I learned this year, project after project.',
  'prog.1.date': 'Nov. 2025',
  'prog.1.proj': 'Job board platform',
  'prog.1.title': 'From web to full stack',
  'prog.1.desc': 'My first project taken from design to production: I learned how to structure a complete application (database, user accounts, dashboard).',
  'prog.2.date': 'Jan. - Mar. 2026',
  'prog.2.proj': 'Real-time chat application',
  'prog.2.title': 'Backend and real time',
  'prog.2.desc': 'I discovered real-time communication with <strong>WebSocket</strong> and working with several databases (MongoDB, PostgreSQL).',
  'prog.3.date': 'June 2026',
  'prog.3.proj': 'Container orchestration',
  'prog.3.title': 'Moving to the cloud',
  'prog.3.desc': 'Deploying 5 services on a <strong>Kubernetes (GKE)</strong> cluster taught me to think in terms of infrastructure: traffic routing with Traefik, monitoring with cAdvisor.',
  'prog.4.date': 'Aug. 2026',
  'prog.4.proj': 'Offensive security audit',
  'prog.4.title': "Security from the attacker's side",
  'prog.4.desc': 'Exploiting vulnerabilities (SUID, cron, command injection) showed me how important it is to secure every layer of a system.',
  'prog.5.date': 'What comes next',
  'prog.5.proj': 'Goals for the work-study program',
  'prog.5.title': 'My next steps',
  'prog.5.list': `
                <li>Specialize in network infrastructure and its automation</li>
                <li>Go deeper into automation: Terraform, Ansible and CI/CD pipelines</li>
                <li>Improve my technical English (currently A2)</li>
              `,
  'tools.title': 'My <span class="o">Skills</span>',
  'tools.lead': 'The technologies I have used in my projects: cloud, DevOps, development and databases.',

  // compétences
  'skills.title': 'My technical <span class="o">Universe</span>',
  'skills.1.desc': 'Deploying applications on managed Kubernetes clusters and routing traffic.',
  'skills.2.badge': 'DevOps &amp; automation',
  'skills.2.desc': 'Containerization, continuous integration and deployment, provisioning and configuration automation.',
  'skills.3.badge': 'Networking &amp; security',
  'skills.3.desc': 'Networking fundamentals, VPN and offensive security audits on Linux machines.',
  'skills.3.ip': 'IP addressing (basics)',
  'skills.4.badge': 'Systems',
  'skills.4.desc': 'Linux system administration (Ubuntu, Exegol) and development environments on WSL.',
  'skills.5.badge': 'Languages',
  'skills.5.desc': 'Automation scripts and application development.',
  'skills.6.badge': 'Web &amp; databases',
  'skills.6.desc': 'Web interfaces and applications connected to databases.',
  'skills.legend.k': 'Used in projects',
  'skills.legend.p': 'Learning',

  // réalisations
  'proj.title': 'My <span class="o">Projects</span>',

  // soft skills
  'soft.title': 'Soft skills &amp; <span class="o">Hobbies</span>',
  'soft.list': `
              <li>Adaptability</li>
              <li>Agility</li>
              <li>Innovation</li>
              <li>Curiosity</li>
              <li>Composure</li>
              <li>Communication</li>
              <li>Observation</li>
            `,
  'soft.lang': '<i class="fa-solid fa-language"></i> Languages',
  'soft.fr': 'French',
  'soft.en': 'English',
  'soft.hobbies': '<i class="fa-solid fa-futbol"></i> Hobbies',
  'soft.hobbies.list': `
              <li>Football (soccer)</li>
              <li>Fitness</li>
              <li>Music</li>
            `,

  // contact
  'contact.title': 'Get in <span class="o">Touch</span>',
  'contact.phone': 'Phone',
  'contact.socials': 'Social',
  'contact.loc': 'Aubervilliers (93300), Île-de-France · remote or on-site',
  'form.name': 'Name',
  'form.name.ph': 'Your name',
  'form.email.ph': 'you@example.com',
  'form.msg.ph': 'Tell me about your project',
  'form.send': 'Send',

  // pied de page
  'footer.rights': '© 2026 Ladji Karamoko — All rights reserved.',

  // politique de confidentialité
  "privacy.title": "Privacy <span class=\"o\">Policy</span>",
  "privacy.back": "← Back to home",
  "privacy.intro": "This site is Ladji Karamoko's personal portfolio. This page simply explains what data is collected when you visit this site, and how it is used.",
  "privacy.form.h": "Contact form",
  "privacy.form.p": "When you fill in the contact form, the information you enter (name, email and message) is sent through the Web3Forms service, which emails it to me, for the sole purpose of replying to you. It is never sold, shared with third parties or used for advertising, and I keep it only as long as needed to correspond with you.",
  "privacy.nav.h": "Browsing and analytics",
  "privacy.nav.p": "This site uses no cookies and no analytics or advertising tracking tools. It only remembers the language you chose (French or English) in your browser's local storage: this information stays on your device and is never sent anywhere.",
  "privacy.third.h": "Third-party resources",
  "privacy.third.p": "To display properly, this site loads fonts from Google Fonts and Font Awesome icons from the cdnjs CDN (Cloudflare). As with any resource loaded from another server, your IP address and technical browsing information (browser, device) are sent to these services. No personal data is deliberately sent to them by this site.",
  "privacy.links.h": "External links",
  "privacy.links.p": "Links to LinkedIn, GitHub or WhatsApp take you to those services, which apply their own privacy policies.",
  "privacy.host.h": "Hosting",
  "privacy.host.p": "This site is hosted by Netlify, which may collect standard technical hosting data (IP address, access logs) as part of the normal operation of its service.",
  "privacy.rights.h": "Your rights",
  "privacy.rights.p": "Under the GDPR, you can at any time request access to, correction of or deletion of the data you sent through this site's form by writing to <a href=\"mailto:ladji.karamoko@epitech.eu\">ladji.karamoko@epitech.eu</a>. You can also lodge a complaint with the CNIL (French data protection authority).",
  "footer.privacy": "Privacy policy"
};

// Messages affichés par javascript.js (formulaire), dans les deux langues
const MSG = {
  fr: {
    'form.invalid': 'Renseignez votre nom, un email valide et un message.',
    'form.sending': 'Envoi en cours…',
    'form.ok': 'Merci ! Votre message a bien été envoyé.',
    'form.fail': "L'envoi a échoué. Écrivez-moi à ladji.karamoko@epitech.eu."
  },
  en: {
    'form.invalid': 'Please enter your name, a valid email and a message.',
    'form.sending': 'Sending…',
    'form.ok': 'Thank you! Your message has been sent.',
    'form.fail': 'Sending failed. Email me at ladji.karamoko@epitech.eu.'
  }
};

const i18n = (function () {
  const LANGS = ['fr', 'en'];
  const frText = new WeakMap();   // texte français d'origine de chaque élément
  const frAttr = new WeakMap();   // attributs français d'origine
  let lang = 'fr';

  const textEls = document.querySelectorAll('[data-i18n]');
  const attrEls = document.querySelectorAll('[data-i18n-attr]');
  textEls.forEach(el => frText.set(el, el.innerHTML));
  attrEls.forEach(el => {
    const saved = {};
    el.dataset.i18nAttr.split(';').forEach(pair => {
      const [attr] = pair.split(':');
      saved[attr] = el.getAttribute(attr);
    });
    frAttr.set(el, saved);
  });

  function apply(next) {
    lang = LANGS.includes(next) ? next : 'fr';
    const en = lang === 'en';
    document.documentElement.lang = lang;

    textEls.forEach(el => {
      const key = el.dataset.i18n;
      el.innerHTML = en && key in EN ? EN[key] : frText.get(el);
    });
    attrEls.forEach(el => {
      el.dataset.i18nAttr.split(';').forEach(pair => {
        const [attr, key] = pair.split(':');
        el.setAttribute(attr, en && key in EN ? EN[key] : frAttr.get(el)[attr]);
      });
    });

    document.querySelectorAll('[data-lang-toggle]').forEach(b => b.dataset.current = lang);
    try { localStorage.setItem('lang', lang); } catch (e) { /* navigation privée */ }

    // garde ?lang= dans l'URL pour pouvoir partager le lien dans la bonne langue
    const url = new URL(location.href);
    if (en) url.searchParams.set('lang', 'en'); else url.searchParams.delete('lang');
    history.replaceState(history.state, '', url);

    document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }

  function initial() {
    const fromUrl = new URLSearchParams(location.search).get('lang');
    if (LANGS.includes(fromUrl)) return fromUrl;
    try { const saved = localStorage.getItem('lang'); if (LANGS.includes(saved)) return saved; } catch (e) {}
    return (navigator.language || 'fr').toLowerCase().startsWith('fr') ? 'fr' : 'en';
  }

  document.querySelectorAll('[data-lang-toggle]').forEach(b =>
    b.addEventListener('click', () => apply(lang === 'fr' ? 'en' : 'fr'))
  );

  apply(initial());

  return {
    get lang() { return lang; },
    t: key => MSG[lang][key] ?? MSG.fr[key] ?? key
  };
})();
