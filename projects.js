// ===================== MES RÉALISATIONS =====================
// Les projets sont décrits ici une seule fois, en français et en anglais.
// La liste (#projects) et la page de détail (#projets/<slug>) sont construites à partir de ces données.
//
// Ajouter des captures d'écran à un projet : mettre les images dans image/projets/
// puis renseigner  image: 'image/projets/mon-projet.png'  (visuel principal)
// et/ou            gallery: ['image/projets/capture-1.png', 'image/projets/capture-2.png']
// Si le sujet de l'image est coupé sur la carte, réglez son cadrage : focus: 'center bottom' (ou '25% 100%'…)

const PROJECTS = [
  {
    slug: 'popeye-docker',
    cat: 'cloud', source: 'epitech',
    icon: 'fa-brands fa-docker', c1: '#2496ED', c2: '#155a8f',
    image: 'image/projets/popeye-resultats.webp',
    gallery: [
      'image/projets/popeye-resultats.webp',
      'image/projets/popeye-vote.webp',
      'image/projets/popeye-architecture.webp'
    ],
    date: { fr: 'Déc. 2026 · projet individuel', en: 'Dec. 2026 · solo project' },
    title: { fr: 'Popeye : conteneuriser une application avec Docker', en: 'Popeye: containerizing an application with Docker' },
    excerpt: {
      fr: 'Une application de vote en 5 services (Python, Java, Node.js, Redis, PostgreSQL), conteneurisée et lancée en une commande avec Docker Compose.',
      en: 'A 5-service voting application (Python, Java, Node.js, Redis, PostgreSQL), containerized and started with a single command using Docker Compose.'
    },
    intro: {
      fr: 'Projet Epitech : l’application de vote était fournie, mon travail était de la conteneuriser. On vote sur une page, le vote passe par Redis puis PostgreSQL, et les résultats s’affichent en direct sur une autre page.',
      en: 'Epitech project: the voting application was provided, and my job was to containerize it. You vote on one page, the vote goes through Redis then PostgreSQL, and the results appear live on another page.'
    },
    sections: [
      { h: { fr: 'Ce que j’ai fait', en: 'What I did' }, bullets: {
        fr: ['3 Dockerfiles, un par langage : Python (Gunicorn), Java (build Maven en plusieurs étapes, seul le .jar est gardé) et Node.js', 'Conteneurs lancés avec un utilisateur non root', 'Fichier compose.yaml qui décrit les 5 services, avec Redis 8 et PostgreSQL 18', 'Healthchecks : chaque service attend que Redis et PostgreSQL soient prêts avant de démarrer, et redémarre seul en cas de panne', 'Deux réseaux séparés : la base de données et la file Redis ne sont pas accessibles depuis l’extérieur', 'Mots de passe lus depuis un fichier .env, jamais enregistrés dans Git, et votes conservés dans un volume'],
        en: ['3 Dockerfiles, one per language: Python (Gunicorn), Java (multi-stage Maven build, only the .jar is kept) and Node.js', 'Containers run as a non-root user', 'A compose.yaml file describing the 5 services, with Redis 8 and PostgreSQL 18', 'Healthchecks: each service waits for Redis and PostgreSQL to be ready before starting, and restarts on its own after a failure', 'Two separate networks: the database and the Redis queue are not reachable from outside', 'Passwords read from a .env file, never committed to Git, and votes kept in a volume'] } },
      { h: { fr: 'Ce que j’ai appris', en: 'What I learned' }, text: {
        fr: 'Avec Docker, une application faite de plusieurs langages se lance partout de la même façon, en une commande. J’ai aussi appris à faire démarrer les services dans le bon ordre et à protéger les données sensibles.',
        en: 'With Docker, an application built in several languages starts the same way everywhere, with one command. I also learned to start services in the right order and to protect sensitive data.' } }
    ],
    skills: ['Docker', 'Docker Compose', 'Redis', 'PostgreSQL', 'Python', 'Java', 'Node.js'],
    link: 'https://github.com/LadjiKARAMOKO22/T-DOP-501-popeye'
  },
  {
    slug: 'kubernetes-gke',
    cat: 'cloud', source: 'epitech',
    icon: 'fa-solid fa-dharmachakra', c1: '#326CE5', c2: '#1b3f8f',
    image: 'image/projets/kubernetes-kubectl.webp',
    focus: 'left top',
    gallery: ['image/projets/kubernetes-kubectl.webp', 'image/projets/kubernetes-vote.webp', 'image/projets/kubernetes-resultats.webp', 'image/projets/kubernetes-traefik-routes.webp', 'image/projets/kubernetes-traefik-dashboard.webp', 'image/projets/kubernetes-cadvisor.webp', 'image/projets/kubernetes-architecture.webp', 'image/projets/kubernetes-manifest.webp'],
    date: { fr: 'Juin 2026 · 2 semaines · binôme', en: 'June 2026 · 2 weeks · pair project' },
    title: { fr: 'Orchestration de conteneurs sur Kubernetes', en: 'Container orchestration on Kubernetes' },
    excerpt: {
      fr: "Déploiement d'une application de vote en 5 services sur un cluster Kubernetes de 2 nœuds (GKE), exposée par Traefik et supervisée par cAdvisor.",
      en: 'Deployment of a 5-service voting application on a 2-node Kubernetes cluster (GKE), exposed through Traefik and monitored with cAdvisor.'
    },
    intro: {
      fr: "Projet Epitech de deux semaines en binôme : déployer sur Google Kubernetes Engine une application de vote (interface de vote, file Redis, worker, base PostgreSQL, page de résultats), uniquement avec des manifests Kubernetes appliqués par kubectl.",
      en: 'Two-week Epitech pair project: deploy a voting application (voting UI, Redis queue, worker, PostgreSQL database, results page) on Google Kubernetes Engine, using only Kubernetes manifests applied with kubectl.'
    },
    sections: [
      { h: { fr: 'Ma contribution', en: 'My contribution' }, bullets: {
        fr: ['Écriture de 9 des 19 manifests du projet', 'Base PostgreSQL : Deployment, ConfigMap et Secret, avec un volume persistant', 'Interface de vote : Deployment à 2 répliques et Service', 'Service Redis et Ingress de la page de résultats', 'Droits de Traefik (RBAC : ServiceAccount, ClusterRole, IngressClass)', 'Supervision : DaemonSet cAdvisor sur chaque nœud'],
        en: ['Wrote 9 of the project’s 19 manifests', 'PostgreSQL database: Deployment, ConfigMap and Secret, with a persistent volume', 'Voting UI: 2-replica Deployment and Service', 'Redis Service and the results page Ingress', 'Traefik permissions (RBAC: ServiceAccount, ClusterRole, IngressClass)', 'Monitoring: cAdvisor DaemonSet on every node'] } },
      { h: { fr: 'Architecture', en: 'Architecture' }, bullets: {
        fr: ['Traefik 2.7 en Ingress controller (2 répliques), exposé en NodePort, avec routage par nom de domaine', 'Haute disponibilité : 2 répliques et anti-affinity stricte pour répartir les pods sur des nœuds différents', 'Mises à jour progressives (RollingUpdate) et limites mémoire sur chaque conteneur', 'Configuration dans des ConfigMaps, mots de passe dans des Secrets, isolation par namespaces'],
        en: ['Traefik 2.7 as Ingress controller (2 replicas), exposed via NodePort, with host-based routing', 'High availability: 2 replicas and strict anti-affinity to spread pods across nodes', 'Rolling updates and memory limits on every container', 'Configuration in ConfigMaps, passwords in Secrets, isolation with namespaces'] } },
      { h: { fr: 'Ce que j’ai appris', en: 'What I learned' }, text: {
        fr: "Ce projet m'a appris à raisonner en infrastructure : comment le trafic arrive jusqu'aux services, comment ils communiquent entre eux, comment survivre à la perte d'un nœud et comment les surveiller.",
        en: 'This project taught me to think in terms of infrastructure: how traffic reaches the services, how they talk to each other, how to survive losing a node and how to monitor them.' } }
    ],
    skills: ['Kubernetes', 'Google Cloud / GKE', 'kubectl', 'Traefik', 'cAdvisor', 'PostgreSQL', 'Redis'],
    link: 'https://github.com/LadjiKARAMOKO22/T-DOP-603-orchestration-kubernetes'
  },
  {
    slug: 'audit-securite-linux',
    cat: 'secu', source: 'epitech',
    icon: 'fa-solid fa-user-secret', c1: '#7B2FF7', c2: '#4b1aa3',
    image: 'image/projets/securite-methodologie.webp',
    focus: 'left center',
    gallery: ['image/projets/securite-methodologie.webp', 'image/projets/securite-vulnerabilites.webp', 'image/projets/securite-remediation.webp'],
    date: { fr: 'Août 2026 · 2 semaines', en: 'Aug. 2026 · 2 weeks' },
    title: { fr: 'Audit de sécurité offensive sur Linux', en: 'Offensive security audit on Linux' },
    excerpt: {
      fr: "Test d'intrusion sur des machines Linux (Boot2Root) : 7 challenges résolus, 12 failles analysées avec leur référence CWE et une remédiation.",
      en: 'Penetration testing on Linux machines (Boot2Root): 7 challenges solved, 12 vulnerabilities analyzed with their CWE reference and a fix.'
    },
    intro: {
      fr: "Projet Epitech de deux semaines : se placer du côté de l'attaquant, dans un environnement d'entraînement encadré, pour trouver et exploiter les failles de machines Linux, puis rédiger un rapport par machine.",
      en: "Two-week Epitech project: take the attacker's side, in a supervised training environment, to find and exploit the weaknesses of Linux machines, then write a report for each one."
    },
    sections: [
      { h: { fr: 'Ce que j’ai fait', en: 'What I did' }, bullets: {
        fr: ['7 challenges Boot2Root résolus depuis Exegol, du premier accès jusqu’à l’accès root', 'Reconnaissance et énumération : Nmap, ffuf, gobuster, smbclient', 'Exploitation : injection de commande et de code, upload menant à une exécution de code, dossier .git exposé, secrets laissés en clair', 'Élévation de privilèges : partage Samba ouvert en écriture puis script cron exécuté en root', 'Un rapport par machine : vulnérabilité, référence CWE / OWASP, impact et remédiation'],
        en: ['Solved 7 Boot2Root challenges from Exegol, from initial access to root', 'Reconnaissance and enumeration: Nmap, ffuf, gobuster, smbclient', 'Exploitation: command and code injection, file upload leading to code execution, exposed .git folder, secrets left in clear text', 'Privilege escalation: writable Samba share, then a cron script run as root', 'One report per machine: vulnerability, CWE / OWASP reference, impact and fix'] } },
      { h: { fr: 'Ce que j’ai appris', en: 'What I learned' }, text: {
        fr: "La plupart des failles venaient de mauvaises configurations, pas d’exploits complexes : un secret oublié, une permission trop large. C’est ce que je surveille désormais quand j’automatise une infrastructure.",
        en: 'Most weaknesses came from misconfigurations rather than complex exploits: a forgotten secret, an overly broad permission. That is what I now watch for when automating infrastructure.' } }
    ],
    skills: ['Linux', 'Exegol', 'Nmap', 'ffuf', 'Pentest', 'CWE / OWASP']
  },
  {
    slug: 'stage-devops',
    cat: 'cloud', source: 'entreprise',
    icon: 'fa-brands fa-gitlab', c1: '#E24329', c2: '#8f2a19',
    date: { fr: 'Mai - Août 2024 · 3 mois', en: 'May - Aug. 2024 · 3 months' },
    title: { fr: 'Stage DevOps : CI/CD et Infrastructure as Code', en: 'DevOps internship: CI/CD and Infrastructure as Code' },
    excerpt: {
      fr: 'Chez Sweet Bazar Company : pipelines GitLab CI/CD, conteneurisation Docker, provisionnement avec Terraform et configuration avec Ansible.',
      en: 'At Sweet Bazar Company: GitLab CI/CD pipelines, Docker containerization, provisioning with Terraform and configuration with Ansible.'
    },
    intro: {
      fr: 'Stage de trois mois chez Sweet Bazar Company (Paris), au sein de l’équipe technique, pour automatiser la livraison des applications et la gestion de l’infrastructure.',
      en: 'Three-month internship at Sweet Bazar Company (Paris), in the tech team, to automate application delivery and infrastructure management.'
    },
    sections: [
      { h: { fr: 'Missions', en: 'Tasks' }, bullets: {
        fr: ['Conception et maintenance de pipelines CI/CD avec GitLab CI/CD pour automatiser le build, les tests et le déploiement', 'Conteneurisation des applications avec Docker et préparation des environnements de déploiement', 'Provisionnement des infrastructures avec Terraform et configuration des serveurs avec Ansible', 'Mise en place de la supervision et de la centralisation des logs'],
        en: ['Designed and maintained GitLab CI/CD pipelines to automate build, testing and deployment', 'Containerized applications with Docker and prepared deployment environments', 'Provisioned infrastructure with Terraform and configured servers with Ansible', 'Set up monitoring and centralized logging'] } },
      { h: { fr: 'Résultat', en: 'Outcome' }, text: {
        fr: 'Des déploiements automatisés et reproductibles, et une meilleure visibilité sur les environnements applicatifs.',
        en: 'Automated, reproducible deployments and better visibility over application environments.' } }
    ],
    skills: ['GitLab CI/CD', 'Docker', 'Terraform', 'Ansible', 'Linux']
  },
  {
    slug: 'chat-temps-reel',
    cat: 'web', source: 'epitech',
    icon: 'fa-solid fa-comments', c1: '#2a9d8f', c2: '#1a5f57',
    image: 'image/projets/chat-discussion.webp',
    gallery: [
      'image/projets/chat-discussion.webp',
      'image/projets/chat-messages.webp',
      'image/projets/chat-connexion.webp',
      'image/projets/chat-inscription.webp',
      'image/projets/chat-serveurs.webp',
      'image/projets/chat-creer-serveur.webp',
      'image/projets/chat-invitation.webp',
      'image/projets/chat-rejoindre.webp'
    ],
    date: { fr: 'Janv. - Mars 2026 · 3 mois · équipe de 4', en: 'Jan. - Mar. 2026 · 3 months · team of 4' },
    title: { fr: 'RTC : application de chat temps réel', en: 'RTC: real-time chat application' },
    excerpt: {
      fr: 'Messagerie façon Discord : serveurs, salons, invitations et messages instantanés. Backend Rust, front Next.js ; j’ai développé tout le temps réel en WebSocket.',
      en: 'Discord-style messaging app: servers, channels, invitations and instant messages. Rust backend, Next.js frontend; I built the whole real-time layer over WebSocket.'
    },
    intro: {
      fr: 'Projet Epitech en équipe de quatre : une messagerie organisée en serveurs et salons, avec comptes utilisateurs, codes d’invitation, liste des membres en ligne et messages en temps réel. Backend en Rust (Axum), front en Next.js.',
      en: 'Epitech project in a team of four: a messaging app organized into servers and channels, with user accounts, invite codes, an online members list and real-time messages. Rust backend (Axum), Next.js frontend.'
    },
    sections: [
      { h: { fr: 'Ma contribution : le temps réel', en: 'My contribution: real-time' }, bullets: {
        fr: ['Connexion WebSocket côté serveur Rust (Axum + Tokio), avec diffusion de chaque événement à tous les clients', 'Événements new_message, user_typing (« … est en train d’écrire ») et user_online / user_offline (membres en ligne)', 'Enregistrement des messages dans MongoDB et API REST des messages : historique par salon, envoi, suppression logique', 'Résolution des conflits de fusion pour intégrer le WebSocket au reste du serveur'],
        en: ['Server-side WebSocket connection in Rust (Axum + Tokio), broadcasting every event to all clients', 'new_message, user_typing ("… is typing") and user_online / user_offline (online members) events', 'Messages stored in MongoDB and a messages REST API: history per channel, sending, soft delete', 'Resolved merge conflicts to integrate the WebSocket into the rest of the server'] } },
      { h: { fr: 'Architecture', en: 'Architecture' }, bullets: {
        fr: ['Front Next.js / React / TypeScript, inspiré de Discord', 'Serveur Rust : API REST + WebSocket', 'PostgreSQL pour les comptes, serveurs, salons et membres ; MongoDB pour les messages', 'Authentification par JWT, mots de passe hachés avec Argon2'],
        en: ['Discord-inspired Next.js / React / TypeScript frontend', 'Rust server: REST API + WebSocket', 'PostgreSQL for accounts, servers, channels and members; MongoDB for messages', 'JWT authentication, passwords hashed with Argon2'] } },
      { h: { fr: 'Ce que j’ai appris', en: 'What I learned' }, text: {
        fr: 'Rust m’a obligé à réfléchir au partage de l’état entre des tâches asynchrones (Arc, Mutex, canaux Tokio). J’ai aussi appris à faire tenir ensemble un flux temps réel et une base de données, et à intégrer mon travail dans celui d’une équipe de quatre.',
        en: 'Rust made me think carefully about sharing state between asynchronous tasks (Arc, Mutex, Tokio channels). I also learned to combine a real-time stream with a database, and to integrate my work with a team of four.' } }
    ],
    skills: ['Rust', 'Axum', 'WebSocket', 'MongoDB', 'PostgreSQL', 'Next.js', { fr: 'Travail en équipe', en: 'Teamwork' }],
    link: 'https://github.com/LadjiKARAMOKO22/T-JSF-600-rust'
  },
  {
    slug: 'throne-rush',
    cat: 'soft', source: 'epitech',
    icon: 'fa-solid fa-chess-knight', c1: '#9a5b25', c2: '#3b2412',
    image: 'image/projets/throne-rush-combat-chateau.webp',
    focus: '25% 100%', // cadrage de l'image sur la carte : les combattants sont en bas à gauche
    gallery: [
      'image/projets/throne-rush-combat-chateau.webp',
      'image/projets/throne-rush-menu.webp',
      'image/projets/throne-rush-choix-combattant.webp',
      'image/projets/throne-rush-choix-map.webp',
      'image/projets/throne-rush-combat-crypte.webp',
      'image/projets/throne-rush-combat-donjon.webp',
      'image/projets/throne-rush-donjon-go.webp',
      'image/projets/throne-rush-controles.webp',
      'image/projets/throne-rush-victoire.webp'
    ],
    date: { fr: 'Nov. 2026 · 1 mois · équipe de 3', en: 'Nov. 2026 · 1 month · team of 3' },
    title: { fr: 'Throne Rush : jeu de combat 2D', en: 'Throne Rush: 2D fighting game' },
    excerpt: {
      fr: 'Jeu de duel en pixel art développé en Java avec libGDX : deux joueurs s’affrontent sur trois cartes pour atteindre le trône adverse.',
      en: 'Pixel-art duel game built in Java with libGDX: two players fight across three maps to reach the opponent’s throne.'
    },
    intro: {
      fr: 'Projet Epitech réalisé en équipe de trois : un jeu de combat local à deux joueurs sur le même clavier. Chaque joueur doit vaincre son adversaire pour avancer jusqu’à son trône ; le premier à gagner la série de manches l’emporte.',
      en: 'Epitech project built by a team of three: a local two-player fighting game on the same keyboard. Each player must defeat the opponent to move forward to their throne; the first to win the series of rounds wins the match.'
    },
    sections: [
      { h: { fr: 'Le jeu', en: 'The game' }, bullets: {
        fr: ['Deux classes de combattants : le Chevalier (coups rapides, portée courte) et le Lancier (longue portée, coups lents)', 'Attaques à deux hauteurs, saut, roulade et garde accroupie', 'Séries de 1, 3 ou 5 manches, avec réapparition des joueurs', 'Trois cartes : Château, Crypte et Donjon, avec fosses et plateformes', 'Touches reconfigurables et réglages du son sauvegardés'],
        en: ['Two fighter classes: the Knight (fast strikes, short reach) and the Spearman (long reach, slow strikes)', 'Attacks at two heights, jump, roll and crouching guard', 'Series of 1, 3 or 5 rounds, with player respawn', 'Three maps: Castle, Crypt and Dungeon, with pits and platforms', 'Rebindable keys and saved sound settings'] } },
      { h: { fr: 'Ma contribution', en: 'My contribution' }, bullets: {
        fr: ['Menus et interface : menu principal, pause, HUD, écrans de victoire et de crédits', 'Cinématique de victoire et effets de lumière du décor', 'Conception des trois cartes avec Tiled : fosses praticables et nouvelles plateformes', 'Refactorisation du code de l’arène (suppression des doublons et du code mort)'],
        en: ['Menus and interface: main menu, pause, HUD, victory and credits screens', 'Victory cinematic and lighting effects for the scenery', 'Designed the three maps with Tiled: walkable pits and new platforms', 'Refactored the arena code (removed duplicates and dead code)'] } },
      { h: { fr: 'Architecture', en: 'Architecture' }, bullets: {
        fr: ['Java 17 et libGDX (LWJGL3), build avec Gradle', 'Code organisé en couches : modèle, règles du jeu, vue et entrées clavier', '169 tests unitaires JUnit 5 sur les combattants, le combat et les règles des manches'],
        en: ['Java 17 and libGDX (LWJGL3), built with Gradle', 'Layered code: model, game rules, view and keyboard input', '169 JUnit 5 unit tests covering fighters, combat and round rules'] } }
    ],
    skills: ['Java', 'libGDX', 'Gradle', 'JUnit 5', 'Tiled', { fr: 'Travail en équipe', en: 'Teamwork' }],
    link: 'https://github.com/LadjiKARAMOKO22/T-JAV-501-2d-game'
  },
  {
    slug: 'plateforme-emploi',
    cat: 'web', source: 'epitech',
    icon: 'fa-solid fa-briefcase', c1: '#e05d44', c2: '#8f3424',
    image: 'image/projets/jobboard-accueil.webp',
    gallery: [
      'image/projets/jobboard-accueil.webp',
      'image/projets/jobboard-offres.webp',
      'image/projets/jobboard-detail-offre.webp',
      'image/projets/jobboard-inscription.webp',
      'image/projets/jobboard-connexion.webp',
      'image/projets/jobboard-candidature.webp',
      'image/projets/jobboard-mes-candidatures.webp',
      'image/projets/jobboard-espace-recruteur.webp',
      'image/projets/jobboard-admin-candidats.webp'
    ],
    date: { fr: 'Nov. 2025 · 1 mois', en: 'Nov. 2025 · 1 month' },
    title: { fr: 'Plateforme d’offres d’emploi', en: 'Job board platform' },
    excerpt: {
      fr: 'Application web full stack (React, Express, MySQL) : recherche d’offres, candidatures, espace recruteur et back-office administrateur.',
      en: 'Full-stack web application (React, Express, MySQL): job search, applications, recruiter space and admin back office.'
    },
    intro: {
      fr: 'Projet Epitech d’un mois, et mon premier projet mené de la conception à la mise en production : une plateforme où les recruteurs publient leurs offres et où les candidats postulent.',
      en: 'One-month Epitech project, and my first project taken from design to production: a platform where recruiters publish job offers and candidates apply.'
    },
    sections: [
      { h: { fr: 'Fonctionnalités', en: 'Features' }, bullets: {
        fr: ['Recherche d’offres par mot-clé, ville et type de contrat (CDI, CDD, alternance, stage)', 'Candidature en ligne, avec ou sans compte, et dépôt de CV', 'Espace recruteur : publication et modification des annonces, suivi des candidatures', 'Back-office administrateur : gestion des candidats, des entreprises et des offres', 'Notifications pour suivre l’avancement des candidatures'],
        en: ['Job search by keyword, city and contract type (permanent, fixed-term, work-study, internship)', 'Online application, with or without an account, and resume upload', 'Recruiter space: publish and edit job offers, track applications', 'Admin back office: manage candidates, companies and job offers', 'Notifications to follow application progress'] } },
      { h: { fr: 'Architecture', en: 'Architecture' }, bullets: {
        fr: ['Frontend React + TypeScript (Vite), Tailwind CSS', 'API REST Node.js / Express organisée en routes, contrôleurs et services', 'Base de données MySQL avec un système de migrations', 'Authentification JWT et accès protégés selon le rôle (candidat, recruteur, admin)'],
        en: ['React + TypeScript frontend (Vite), Tailwind CSS', 'Node.js / Express REST API organized into routes, controllers and services', 'MySQL database with a migration system', 'JWT authentication and role-based access (candidate, recruiter, admin)'] } },
      { h: { fr: 'Ce que j’ai appris', en: 'What I learned' }, text: {
        fr: 'Structurer une application complète, de la base de données à l’interface, et sécuriser l’accès selon le rôle de chaque utilisateur.',
        en: 'How to structure a complete application, from database to interface, and secure access according to each user’s role.' } }
    ],
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js / Express', 'MySQL', 'JWT'],
    link: 'https://github.com/LadjiKARAMOKO22/T-WEB-501-job-board'
  },
  {
    slug: 'site-wordpress',
    cat: 'web', source: 'entreprise',
    icon: 'fa-brands fa-wordpress', c1: '#21759B', c2: '#11425a',
    date: { fr: 'Oct. 2021 - Janv. 2022 · 3 mois', en: 'Oct. 2021 - Jan. 2022 · 3 months' },
    title: { fr: 'Site WordPress de Coursier Médical', en: 'Coursier Médical WordPress website' },
    excerpt: {
      fr: 'Développement et maintenance du site d’une entreprise de coursiers médicaux à Abidjan, avec un temps de chargement réduit de 30 %.',
      en: 'Development and maintenance of a medical courier company website in Abidjan, with a 30% faster page load time.'
    },
    intro: {
      fr: 'Mission de développeur WordPress chez Coursier Médical (Abidjan, Côte d’Ivoire).',
      en: 'WordPress developer assignment at Coursier Médical (Abidjan, Côte d’Ivoire).'
    },
    sections: [
      { h: { fr: 'Missions', en: 'Tasks' }, bullets: {
        fr: ['Intégration et mise en page de contenus (pages coursiers, facturation)', 'Analyse des besoins clients et des demandes techniques avant validation', 'Maintenance évolutive et corrective du site (contenu, interface)'],
        en: ['Content integration and layout (courier pages, invoicing)', 'Analyzed client needs and technical requests before approval', 'Evolutive and corrective maintenance of the website (content, interface)'] } },
      { h: { fr: 'Résultat', en: 'Outcome' }, text: {
        fr: 'Temps de chargement réduit de 30 % grâce à la compression des images et à la mise en cache.',
        en: '30% faster page load time thanks to image compression and caching.' } }
    ],
    skills: ['WordPress', 'HTML/CSS', 'Performance web']
  },
  {
    slug: 'pipeline-jenkins',
    cat: 'cloud', source: 'epitech',
    icon: 'fa-brands fa-jenkins', c1: '#F28B0C', c2: '#a6520a',
    image: 'image/projets/jenkins-seed-console.webp',
    focus: 'left top',
    gallery: [
      'image/projets/jenkins-tableau-de-bord.webp',
      'image/projets/jenkins-dossier-tools.webp',
      'image/projets/jenkins-seed-parametres.webp',
      'image/projets/jenkins-seed-console.webp',
      'image/projets/jenkins-job-genere.webp',
      'image/projets/jenkins-clone-console.webp',
      'image/projets/jenkins-roles.webp',
      'image/projets/jenkins-connexion.webp'
    ],
    date: { fr: 'Déc. 2025 · 1 semaine · binôme', en: 'Dec. 2025 · 1 week · pair project' },
    title: { fr: 'My Marvin : Jenkins configuré par le code', en: 'My Marvin: Jenkins configured as code' },
    excerpt: {
      fr: 'Une instance Jenkins prête à l’emploi, entièrement décrite par des fichiers : image Docker, comptes et rôles en YAML, jobs générés par Job DSL.',
      en: 'A ready-to-use Jenkins instance, fully described in files: Docker image, users and roles in YAML, jobs generated with Job DSL.'
    },
    intro: {
      fr: 'Projet Epitech en binôme : recréer « Marvin », le Jenkins qui teste les projets des étudiants, sans aucun clic dans l’interface. Tout est décrit par le code et l’instance démarre déjà configurée.',
      en: 'Epitech pair project: rebuild "Marvin", the Jenkins server that tests students’ projects, without a single click in the UI. Everything is described as code and the instance starts fully configured.'
    },
    sections: [
      { h: { fr: 'Ce que j’ai fait', en: 'What I did' }, bullets: {
        fr: ['Image Docker basée sur Jenkins 2.528 avec les plugins installés automatiquement et l’assistant de démarrage désactivé', 'Lancement avec Docker Compose : ports, volume persistant, mots de passe injectés depuis un fichier .env', 'Configuration as Code (JCasC) : message d’accueil, 4 comptes et 4 rôles aux droits précis (admin, ape, gorilla, assist)', 'Job DSL : un dossier Tools avec un job de clonage et un job SEED qui génère, pour n’importe quel dépôt GitHub, un job qui surveille la branche main et lance make, make tests_run et make clean'],
        en: ['Docker image based on Jenkins 2.528 with plugins installed automatically and the setup wizard disabled', 'Started with Docker Compose: ports, persistent volume, passwords injected from a .env file', 'Configuration as Code (JCasC): welcome message, 4 users and 4 roles with precise permissions (admin, ape, gorilla, assist)', 'Job DSL: a Tools folder with a clone job and a SEED job that generates, for any GitHub repository, a job that watches the main branch and runs make, make tests_run and make clean'] } },
      { h: { fr: 'Ce que j’ai appris', en: 'What I learned' }, text: {
        fr: 'Décrire un serveur par des fichiers le rend reproductible : on le détruit, on le relance, il revient à l’identique. C’est l’approche Infrastructure as Code que je veux appliquer en entreprise.',
        en: 'Describing a server in files makes it reproducible: destroy it, start it again and it comes back identical. That is the Infrastructure as Code approach I want to apply at work.' } }
    ],
    skills: ['Jenkins', 'Docker', 'Docker Compose', 'JCasC (YAML)', 'Job DSL (Groovy)', 'CI/CD']
  },
  {
    slug: 'scripts-python',
    cat: 'cloud', source: 'perso',
    icon: 'fa-brands fa-python', c1: '#3776AB', c2: '#1f4566',
    image: 'image/projets/netops-ping.webp',
    focus: 'left top',
    gallery: [
      'image/projets/netops-ping.webp',
      'image/projets/netops-update.webp',
      'image/projets/netops-check-disk.webp',
      'image/projets/netops-playbooks.webp',
      'image/projets/netops-historique.webp',
      'image/projets/netops-inventaire.webp'
    ],
    date: { fr: 'Avr. - Juin 2026 · projet personnel', en: 'Apr. - June 2026 · personal project' },
    title: { fr: 'NetOps Dashboard : automatisation avec Python et Ansible', en: 'NetOps Dashboard: automation with Python and Ansible' },
    excerpt: {
      fr: 'Tableau de bord web pour lancer des playbooks Ansible sur tout un parc de machines en un clic, avec les logs en temps réel. Backend Python (Flask).',
      en: 'Web dashboard to run Ansible playbooks across a whole fleet of machines in one click, with real-time logs. Python (Flask) backend.'
    },
    intro: {
      fr: 'Projet personnel : au lieu de se connecter à chaque serveur un par un pour le vérifier ou le mettre à jour, on choisit une action dans le navigateur et Ansible l’exécute sur toutes les machines en même temps.',
      en: 'Personal project: instead of logging into each server one by one to check or update it, you pick an action in the browser and Ansible runs it on every machine at once.'
    },
    sections: [
      { h: { fr: 'Ce que j’ai fait', en: 'What I did' }, bullets: {
        fr: ['Backend Python avec Flask : API REST (playbooks, inventaire, lancement, historique)', 'Exécution d’ansible-playbook en tâche de fond et envoi de chaque ligne de log au navigateur en direct (Flask-SocketIO)', '4 playbooks Ansible : test de connectivité, mise à jour des paquets, contrôle de l’espace disque, déploiement de Nginx', 'Inventaire par groupes (serveurs web, bases de données, supervision)', 'Interface web en HTML, CSS et JavaScript avec 4 onglets', 'Conteneurisation avec Docker et Docker Compose, et pipeline GitHub Actions (lint Python et Ansible, tests)'],
        en: ['Python backend with Flask: REST API (playbooks, inventory, runs, history)', 'Runs ansible-playbook in the background and streams every log line to the browser live (Flask-SocketIO)', '4 Ansible playbooks: connectivity test, package updates, disk space check, Nginx deployment', 'Inventory organized in groups (web servers, databases, monitoring)', 'HTML, CSS and JavaScript web UI with 4 tabs', 'Containerized with Docker and Docker Compose, plus a GitHub Actions pipeline (Python and Ansible lint, tests)'] } },
      { h: { fr: 'Ce que j’ai appris', en: 'What I learned' }, text: {
        fr: 'Relier un outil en ligne de commande comme Ansible à une interface web : lancer un processus depuis Python, lire sa sortie au fil de l’eau et la transmettre en temps réel.',
        en: 'Connecting a command-line tool like Ansible to a web interface: starting a process from Python, reading its output as it comes and streaming it in real time.' } }
    ],
    skills: ['Python', 'Flask', 'Ansible', 'WebSocket', 'Docker', 'GitHub Actions'],
    link: 'https://github.com/LadjiKARAMOKO22/netops-dashboard'
  }
];

const Projects = (function () {
  const UI = {
    fr: {
      all: 'Tous', sources: { epitech: 'Epitech', entreprise: 'Entreprise', perso: 'Perso' },
      cats: { all: 'Tout', cloud: 'Cloud & DevOps', secu: 'Sécurité', web: 'Web & Backend', soft: 'Logiciel & Jeux' },
      empty: 'Aucune réalisation ne correspond à ces filtres pour l’instant.',
      back: 'Retour aux réalisations', skills: 'Compétences utilisées',
      github: 'Voir le code', private: 'Code source privé (dépôt Epitech)',
      next: 'Réalisation suivante', visual: 'visuel', close: 'Fermer', prev: 'Image précédente', nextImg: 'Image suivante',
      ctaTitle: 'Ce profil vous intéresse ?',
      ctaText: 'Je recherche une alternance de 33 mois dès janvier 2027, au rythme de 4 semaines en entreprise / 2 semaines à l’école.',
      hire: 'Engagez-moi', cv: 'Mon CV ↗', cvHref: 'CV%20LADJI_KARAMOKO.pdf'
    },
    en: {
      all: 'All', sources: { epitech: 'Epitech', entreprise: 'Company', perso: 'Personal' },
      cats: { all: 'All', cloud: 'Cloud & DevOps', secu: 'Security', web: 'Web & Backend', soft: 'Software & Games' },
      empty: 'No project matches these filters yet.',
      back: 'Back to projects', skills: 'Skills used',
      github: 'View the code', private: 'Private source code (Epitech repository)',
      next: 'Next project', visual: 'image', close: 'Close', prev: 'Previous image', nextImg: 'Next image',
      ctaTitle: 'Interested in my profile?',
      ctaText: "I'm looking for a 33-month work-study position from January 2027, on a 4 weeks at the company / 2 weeks at school schedule.",
      hire: 'Hire me', cv: 'My resume ↗', cvHref: 'CV_LADJI_KARAMOKO_EN.pdf'
    }
  };

  const filterSrc = document.getElementById('filters-source');
  const filterCat = document.getElementById('filters-cat');
  const list = document.getElementById('project-list');
  const detail = document.getElementById('project-detail');
  let source = 'all', cat = 'all', current = null, lightboxIndex = null;

  const lang = () => (typeof i18n !== 'undefined' ? i18n.lang : 'fr');
  const ui = () => UI[lang()];
  const L = v => (v && typeof v === 'object' && !Array.isArray(v) ? v[lang()] ?? v.fr : v);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function thumb(p, cls) {
    return p.image
      ? `<div class="${cls}"><img src="${esc(p.image)}" alt="${esc(L(p.title))}" loading="lazy" decoding="async"${p.focus ? ` style="object-position:${esc(p.focus)}"` : ''}></div>`
      : `<div class="${cls} is-icon" style="--c1:${p.c1};--c2:${p.c2}"><i class="${p.icon}" aria-hidden="true"></i></div>`;
  }
  const badge = p => `<span class="src-badge src-${p.source}">${esc(ui().sources[p.source])}</span>`;

  // ---------- liste ----------
  function renderFilters() {
    const t = ui();
    filterSrc.innerHTML = ['all', 'epitech', 'entreprise', 'perso'].map(v =>
      `<button type="button" class="filter f-${v}${source === v ? ' on' : ''}" aria-pressed="${source === v}" data-source="${v}">${esc(v === 'all' ? t.all : t.sources[v])}</button>`).join('');
    filterCat.innerHTML = ['all', 'cloud', 'secu', 'web', 'soft'].map(v =>
      `<button type="button" class="filter sm${cat === v ? ' on' : ''}" aria-pressed="${cat === v}" data-cat="${v}">${esc(t.cats[v])}</button>`).join('');
  }

  function renderList() {
    const items = PROJECTS.filter(p => (source === 'all' || p.source === source) && (cat === 'all' || p.cat === cat));
    list.innerHTML = items.length ? items.map(p => `
      <a class="pcard" href="#projets/${p.slug}">
        ${thumb(p, 'pcard-thumb')}
        <div class="pcard-body">
          <div class="pmeta">${badge(p)}<span class="ptag">${esc(ui().cats[p.cat])}</span></div>
          <h3>${esc(L(p.title))}</h3>
          <p>${esc(L(p.excerpt))}</p>
        </div>
        <span class="parrow" aria-hidden="true">↗</span>
      </a>`).join('') : `<p class="pempty">${esc(ui().empty)}</p>`;
  }

  filterSrc.addEventListener('click', e => { const b = e.target.closest('[data-source]'); if (!b) return; source = b.dataset.source; renderFilters(); renderList(); });
  filterCat.addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (!b) return; cat = b.dataset.cat; renderFilters(); renderList(); });

  // ---------- page de détail ----------
  function renderDetail(p) {
    const t = ui();
    const gallery = p.gallery || [];
    const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
    const link = p.link
      ? `<a class="btn o pd-link" href="${esc(p.link)}" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> ${esc(L(p.linkLabel) || t.github)} ↗</a>`
      : p.source === 'epitech' ? `<span class="pd-private"><i class="fa-solid fa-lock"></i> ${esc(t.private)}</span>` : '';
    const sections = (p.sections || []).map(s => `
      <h3>${esc(L(s.h))}</h3>
      ${s.text ? `<p>${esc(L(s.text))}</p>` : ''}
      ${s.bullets ? `<ul>${L(s.bullets).map(b => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}`).join('');

    document.title = `${L(p.title)} — Ladji Karamoko`;
    detail.innerHTML = `
      <a class="pd-back" href="#projects">← ${esc(t.back)}</a>
      <div class="pd-grid">
        <div class="pd-main">
          ${thumb(p, 'pd-hero')}
          ${gallery.length ? `<div class="pd-gallery">${gallery.map((g, i) =>
            `<button type="button" class="pd-thumb" data-index="${i}"><img src="${esc(g)}" alt="${esc(L(p.title))} — ${t.visual} ${i + 1}" loading="lazy"></button>`).join('')}</div>` : ''}
          <div class="pmeta pd-meta">${badge(p)}<span class="ptag">${esc(t.cats[p.cat])}</span><span class="pd-date">${esc(L(p.date))}</span></div>
          <h2 class="pd-title">${esc(L(p.title))}</h2>
          ${link}
          <div class="pd-body">
            <p class="pd-intro">${esc(L(p.intro))}</p>
            ${sections}
            <h3>${esc(t.skills)}</h3>
            <div class="chips">${p.skills.map(s => `<span class="chip">${esc(L(s))}</span>`).join('')}</div>
          </div>
          <a class="pd-next" href="#projets/${next.slug}"><small>${esc(t.next)}</small><span>${esc(L(next.title))} →</span></a>
        </div>
        <aside class="pd-aside card">
          <h3>${esc(t.ctaTitle)}</h3>
          <p>${esc(t.ctaText)}</p>
          <div class="pd-cta">
            <a class="btn o" href="#contact" data-form>${esc(t.hire)}</a>
            <a class="btn g" href="${t.cvHref}" target="_blank" rel="noopener">${esc(t.cv)}</a>
          </div>
        </aside>
      </div>`;
  }

  detail.addEventListener('click', e => { const b = e.target.closest('.pd-thumb'); if (b) openLightbox(+b.dataset.index); });

  // ---------- visionneuse d'images (galerie) ----------
  const lb = document.createElement('div');
  lb.className = 'lightbox'; lb.hidden = true;
  lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
  document.body.appendChild(lb);

  function openLightbox(i) {
    const g = current.gallery, t = ui();
    lightboxIndex = (i + g.length) % g.length;
    lb.innerHTML = `
      <button type="button" class="lb-close" aria-label="${t.close}">✕</button>
      ${g.length > 1 ? `<button type="button" class="lb-nav prev" aria-label="${t.prev}">←</button>` : ''}
      <img class="lb-img" src="${esc(g[lightboxIndex])}" alt="${esc(L(current.title))} — ${t.visual} ${lightboxIndex + 1}">
      ${g.length > 1 ? `<button type="button" class="lb-nav next" aria-label="${t.nextImg}">→</button>` : ''}`;
    lb.hidden = false;
    lb.querySelector('.lb-close').focus();
  }
  function closeLightbox() { lb.hidden = true; lightboxIndex = null; }
  lb.addEventListener('click', e => {
    if (e.target === lb || e.target.closest('.lb-close')) closeLightbox();
    else if (e.target.closest('.lb-nav.prev')) openLightbox(lightboxIndex - 1);
    else if (e.target.closest('.lb-nav.next')) openLightbox(lightboxIndex + 1);
  });
  window.addEventListener('keydown', e => {
    if (lightboxIndex === null) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft' && current.gallery.length > 1) openLightbox(lightboxIndex - 1);
    else if (e.key === 'ArrowRight' && current.gallery.length > 1) openLightbox(lightboxIndex + 1);
  });

  // ---------- changement de langue ----------
  function renderAll() { renderFilters(); renderList(); if (current) renderDetail(current); }
  document.addEventListener('langchange', renderAll);
  renderAll();

  return {
    // appelé par la navigation (javascript.js) pour une adresse #projets/<slug>
    open(slug) {
      const p = PROJECTS.find(x => x.slug === slug);
      if (!p) return false;
      current = p; closeLightbox(); renderDetail(p);
      return true;
    },
    close() { current = null; closeLightbox(); document.title = 'Ladji Karamoko'; }
  };
})();
