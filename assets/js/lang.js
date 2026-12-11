/* ======================================================================
   Language Toggle — FR / EN
   Uses data-i18n="key" attributes on elements.
   Persists choice in localStorage.
   ====================================================================== */

const translations = {

  /* ---- Navigation ---- */
  "nav.home":        { fr: "Accueil",    en: "Home" },
  "nav.about":       { fr: "À propos",   en: "About" },
  "nav.cv":          { fr: "CV",          en: "Resume" },
  "nav.projects":    { fr: "Projets",     en: "Projects" },

  /* ---- Index / Hero ---- */
  "hero.subtitle":   { fr: "Bienvenue sur mon portfolio", en: "Welcome to my portfolio" },
  "hero.status":     { fr: "Disponible pour nouvelles opportunités & projets", en: "Available for new opportunities & projects" },
  "hero.desc":       {
    fr: "Ingénieure passionnée alliant développement web moderne, Data Science et intelligence artificielle pour concevoir des applications performantes, intuitives et orientées produit.",
    en: "Passionate engineer combining modern web development, Data Science and artificial intelligence to build high-performance, intuitive and product-oriented applications."
  },
  "hero.cta1":       { fr: "Explorer mes projets",   en: "Explore my projects" },
  "hero.cta2":       { fr: "Consulter mon CV",       en: "View my Resume" },
  "stat.projects":   { fr: "Projets Réalisés",       en: "Completed Projects" },
  "stat.exp":        { fr: "Expériences Pro",         en: "Work Experiences" },
  "stat.certs":      { fr: "Certifications",          en: "Certifications" },
  "stat.langs":      { fr: "Langues Maîtrisées",      en: "Languages Spoken" },

  /* ---- About ---- */
  "about.badge":     { fr: "Mon Profil & Vision",    en: "My Profile & Vision" },
  "about.title":     { fr: "Développeuse Full-Stack & Data Scientist", en: "Full-Stack Developer & Data Scientist" },
  "about.lead":      {
    fr: "Ingénieure passionnée par la création de solutions web intelligentes, modernes et à forte valeur ajoutée.",
    en: "Engineer passionate about creating smart, modern and high-value web solutions."
  },
  "about.paragraph": {
    fr: "Forte d'expériences pratiques au sein d'entreprises innovantes (notamment <strong>Next Consult</strong> et <strong>Faurecia</strong>) et de projets R&D avancés, je conçois des applications web complètes — du design de l'architecture frontend réactive jusqu'aux API backend sécurisées et aux modèles d'IA.",
    en: "With hands-on experience in innovative companies (including <strong>Next Consult</strong> and <strong>Faurecia</strong>) and advanced R&D projects, I build complete web applications — from responsive frontend architecture to secure backend APIs and AI models."
  },
  "about.h1":        {
    fr: "Développement d'interfaces performantes avec <strong>Next.js</strong>, <strong>React</strong> et <strong>Angular</strong>.",
    en: "Building high-performance interfaces with <strong>Next.js</strong>, <strong>React</strong> and <strong>Angular</strong>."
  },
  "about.h2":        {
    fr: "Architectures microservices, backend <strong>Node.js</strong> & <strong>Spring Boot</strong> et bases de données SQL/NoSQL.",
    en: "Microservices architectures, <strong>Node.js</strong> & <strong>Spring Boot</strong> backend and SQL/NoSQL databases."
  },
  "about.h3":        {
    fr: "Intégration de briques IA avancées (Computer Vision, NLP, LLM, RAG) et optimisation de modèles Machine Learning.",
    en: "Integration of advanced AI components (Computer Vision, NLP, LLM, RAG) and Machine Learning model optimization."
  },
  "about.loc":       { fr: "Localisation",    en: "Location" },
  "about.email":     { fr: "Email Direct",    en: "Direct Email" },
  "about.skills.badge": { fr: "Expertise Technique", en: "Technical Expertise" },
  "about.skills.title": { fr: "Compétences & Domaines d'Action", en: "Skills & Areas of Expertise" },
  "about.skills.desc":  {
    fr: "Une couverture complète du cycle de développement de produits logiciels et d'intelligence artificielle.",
    en: "Full coverage of the software and AI product development lifecycle."
  },
  "about.sk.frontend":     { fr: "Front-End Moderne", en: "Modern Front-End" },
  "about.sk.frontend.d":   {
    fr: "Conception d'interfaces réactives, SSR/SSG, systèmes de design et optimisation d'expérience utilisateur.",
    en: "Responsive UI design, SSR/SSG, design systems and user experience optimization."
  },
  "about.sk.backend":      { fr: "Back-End & Microservices", en: "Back-End & Microservices" },
  "about.sk.backend.d":    {
    fr: "Développement d'APIs REST scalables, sécurité des données, authentification JWT et services distribues.",
    en: "Scalable REST API development, data security, JWT authentication and distributed services."
  },
  "about.sk.ai":           { fr: "IA & Data Science", en: "AI & Data Science" },
  "about.sk.ai.d":         {
    fr: "Modélisation prédictive, vision par ordinateur, traitement du langage naturel et architectures d'IA générative.",
    en: "Predictive modeling, computer vision, natural language processing and generative AI architectures."
  },
  "about.sk.db":           { fr: "Bases de Données", en: "Databases" },
  "about.sk.db.d":         {
    fr: "Modélisation relationnelle et NoSQL, requêtes complexes, optimisation et sécurité des données.",
    en: "Relational and NoSQL modeling, complex queries, data optimization and security."
  },
  "about.sk.devops":       { fr: "DevOps & Architecture", en: "DevOps & Architecture" },
  "about.sk.devops.d":     {
    fr: "Conteneurisation, gestion de version collaborative, observabilité et bonnes pratiques de déploiement.",
    en: "Containerization, collaborative version control, observability and deployment best practices."
  },
  "about.sk.agile":        { fr: "Méthodologies Agile", en: "Agile Methodologies" },
  "about.sk.agile.d":      {
    fr: "Planification produit, travail en équipe multidisciplinaire, sprints Scrum et documentation technique.",
    en: "Product planning, cross-functional teamwork, Scrum sprints and technical documentation."
  },
  "about.cta.title":  { fr: "Une idée de projet ou une opportunité à discuter ?", en: "Have a project idea or an opportunity to discuss?" },
  "about.cta.desc":   {
    fr: "N'hésitez pas à me contacter pour échanger sur vos besoins techniques ou découvrir mon travail en détail.",
    en: "Feel free to reach out to discuss your technical needs or explore my work in detail."
  },
  "about.cta.btn1":   { fr: "Envoyer un Message",      en: "Send a Message" },
  "about.cta.btn2":   { fr: "Consulter mon CV Complet", en: "View my Full Resume" },

  /* ---- Projects ---- */
  "proj.badge":      { fr: "Portefeuille de Réalisations", en: "Project Portfolio" },
  "proj.title":      { fr: "Projets & Applications Web",   en: "Projects & Web Applications" },
  "proj.desc":       {
    fr: "Une sélection de projets significatifs illustrant mes compétences en développement Full-Stack, architectures cloud & microservices et traitement de données.",
    en: "A selection of significant projects showcasing my skills in Full-Stack development, cloud & microservices architectures and data processing."
  },
  "proj.memoire.title": {
    fr: "TunEmo — Reconnaissance multimodale des émotions en dialecte tunisien",
    en: "TunEmo — Multimodal Emotion Recognition in Tunisian Dialect"
  },
  "proj.memoire.desc":  {
    fr: "Système complet de reconnaissance des émotions combinant texte (DarijaBERT), voix (ensemble de 7 modèles) et visage (ViT/FERPlus) via un alignement contrastif inter-modal atteignant <strong>96,1 % de F1-macro</strong>. Inclut un LLM spécialisé (TunEmo-LLM, QLoRA) pour l'explication des prédictions et un démonstrateur web interactif avec analyse vidéo en temps réel.",
    en: "Complete emotion recognition system combining text (DarijaBERT), voice (7-model ensemble) and face (ViT/FERPlus) via cross-modal contrastive alignment achieving <strong>96.1% F1-macro</strong>. Includes a specialized LLM (TunEmo-LLM, QLoRA) for prediction explanation and an interactive web demonstrator with real-time video analysis."
  },
  "proj.memoire.btn":   { fr: "Voir le projet en détail",  en: "View project details" },
  "proj.kanflow.title": { fr: "Kanflow – Gestion de Projets Kanban", en: "Kanflow – Kanban Project Management" },
  "proj.kanflow.desc":  {
    fr: "Plateforme collaborative d'organisation agile et gestion de flux de travaux avec interface glisser-déposer (drag & drop), authentification JWT sécurisée et microservices isolés.",
    en: "Collaborative agile platform for workflow management with drag & drop interface, secure JWT authentication and isolated microservices."
  },
  "proj.fin.title":  { fr: "Gestion des États Financiers & Prix de Transfert", en: "Financial Statements & Transfer Pricing Management" },
  "proj.fin.desc":   {
    fr: "Application d'entreprise automatisant les déclarations fiscales et la génération de fichiers XML réglementaires normalisés, développée lors de mon PFE chez Digitalize.",
    en: "Enterprise application automating tax declarations and generating standardized regulatory XML files, developed during my final year project at Digitalize."
  },
  "proj.stock.title":{ fr: "Gestion des Stocks Industriels", en: "Industrial Inventory Management" },
  "proj.stock.desc": {
    fr: "Système d'information et suivi en temps réel des mouvements de stocks, conçu lors de mon stage chez Faurecia pour optimiser la logistique interne.",
    en: "Information system for real-time inventory tracking, built during my internship at Faurecia to optimize internal logistics."
  },
  "proj.home.title": { fr: "HomeCare – Services de Soins à Domicile", en: "HomeCare – Home Care Services" },
  "proj.home.desc":  {
    fr: "Application web de mise en relation et de gestion des interventions de soins à domicile avec suivi des rendez-vous et des dossiers médicaux.",
    en: "Web application connecting patients with home care providers, with appointment tracking and medical record management."
  },
  "proj.cta.title":  { fr: "Un projet sur-mesure ou une mission en vue ?", en: "Have a custom project or mission in mind?" },
  "proj.cta.desc":   {
    fr: "Découvrez l'ensemble de mes réalisations sur GitHub ou échangeons directement sur vos exigences techniques.",
    en: "Discover all my work on GitHub or let's discuss your technical requirements directly."
  },
  "proj.cta.btn1":   { fr: "Mon Repositorium GitHub", en: "My GitHub Repository" },
  "proj.cta.btn2":   { fr: "Me Contacter Directement", en: "Contact Me Directly" },

  /* ---- Resume ---- */
  "cv.badge":        { fr: "Mon Parcours",       en: "My Journey" },
  "cv.title":        { fr: "Curriculum Vitae",    en: "Resume" },
  "cv.desc":         {
    fr: "Développeuse Full-Stack & Data Scientist passionnée par les architectures logicielles modernes et les solutions intelligentes.",
    en: "Full-Stack Developer & Data Scientist passionate about modern software architectures and intelligent solutions."
  },
  "cv.status":       { fr: "Profil Actif & Qualifié", en: "Active & Qualified Profile" },
  "cv.linkedin":     { fr: "Profil LinkedIn",    en: "LinkedIn Profile" },
  "cv.contact":      { fr: "Me Contacter",       en: "Contact Me" },
  "cv.exp":          { fr: "Expérience Professionnelle", en: "Work Experience" },
  "cv.edu":          { fr: "Formation Académique", en: "Education" },
  "cv.proj.title":   { fr: "Projets R&D & Freelance", en: "R&D & Freelance Projects" },
  "cv.stack":        { fr: "Stack Technologique Complète", en: "Full Tech Stack" },
  "cv.certs":        { fr: "Certifications",     en: "Certifications" },
  "cv.languages":    { fr: "Langues",             en: "Languages" },
  "cv.cta.title":    { fr: "Intéressé(e) par mon profil pour vos projets ?", en: "Interested in my profile for your projects?" },
  "cv.cta.desc":     {
    fr: "Je suis ouverte aux opportunités professionnelles, collaborations innovantes et missions stimulantes en développement Full-Stack ou en Intelligence Artificielle.",
    en: "I am open to professional opportunities, innovative collaborations and exciting missions in Full-Stack development or Artificial Intelligence."
  },
  "cv.cta.btn1":     { fr: "Contactez-moi par Email", en: "Contact me by Email" },
  "cv.cta.btn2":     { fr: "Découvrir mes réalisations", en: "Discover my work" },

  /* ---- Resume — Experience cards ---- */
  "cv.exp1.title":   { fr: "Développeuse Full-Stack & Solutions Web", en: "Full-Stack Developer & Web Solutions" },
  "cv.exp1.date":    { fr: "Fév 2026 – Aout 2026", en: "Feb 2026 – Aug 2026" },
  "cv.exp1.company": { fr: "Next Consult — Tunisie", en: "Next Consult — Tunisia" },
  "cv.exp1.desc":    {
    fr: "Participation au développement et à la maintenance d'applications web d'entreprise modernes, intégrant des standards élevés d'ergonomie et de performance.",
    en: "Contributed to the development and maintenance of modern enterprise web applications, integrating high standards of usability and performance."
  },
  "cv.exp1.li1":     {
    fr: "Conception et intégration d'interfaces web dynamiques et responsives avec <strong>Next.js</strong> et <strong>React</strong>.",
    en: "Design and integration of dynamic, responsive web interfaces with <strong>Next.js</strong> and <strong>React</strong>."
  },
  "cv.exp1.li2":     {
    fr: "Développement de fonctionnalités backend, gestion d'APIs REST et échanges de données sécurisés avec <strong>Node.js</strong>.",
    en: "Backend feature development, REST API management and secure data exchanges with <strong>Node.js</strong>."
  },
  "cv.exp1.li3":     {
    fr: "Collaboration sur l'architecture logicielle, optimisation du code et mise en conformité des flux utilisateurs.",
    en: "Collaboration on software architecture, code optimization and user flow compliance."
  },

  "cv.exp2.title":   { fr: "Projet Kanflow – Freelance", en: "Kanflow Project – Freelance" },
  "cv.exp2.date":    { fr: "Déc 2025 – Mars 2026", en: "Dec 2025 – Mar 2026" },
  "cv.exp2.company": { fr: "Projet Indépendant", en: "Independent Project" },
  "cv.exp2.desc":    {
    fr: "Conception et développement complet d'une plateforme collaborative de gestion de projets de type Kanban avec tableau dynamique (drag & drop).",
    en: "Full design and development of a collaborative Kanban-style project management platform with dynamic drag & drop board."
  },
  "cv.exp2.li1":     {
    fr: "Architecture en microservices avec communication fluide via API REST.",
    en: "Microservices architecture with seamless communication via REST API."
  },
  "cv.exp2.li2":     {
    fr: "Authentification sécurisée (JWT) et gestion centralisée des tâches.",
    en: "Secure authentication (JWT) and centralized task management."
  },

  "cv.exp3.title":   { fr: "PFE – Application États Financiers", en: "Final Year Project – Financial Statements App" },
  "cv.exp3.date":    { fr: "Fév 2024 – Mai 2024", en: "Feb 2024 – May 2024" },
  "cv.exp3.company": { fr: "Digitalize — Tunisie", en: "Digitalize — Tunisia" },
  "cv.exp3.desc":    {
    fr: "Automatisation de la gestion des déclarations de prix de transfert et génération automatisée de fichiers XML normalisés.",
    en: "Automation of transfer pricing declarations management and standardized XML file generation."
  },
  "cv.exp3.li1":     {
    fr: "Développement d'un backend robuste en Spring Boot et frontend en Angular.",
    en: "Development of a robust Spring Boot backend and Angular frontend."
  },
  "cv.exp3.li2":     {
    fr: "Gestion de base de données relationnelle sécurisée sous MySQL.",
    en: "Secure relational database management with MySQL."
  },

  "cv.exp4.title":   { fr: "Stage d'été – Gestion des Stocks", en: "Summer Internship – Inventory Management" },
  "cv.exp4.date":    { fr: "Juil 2023 – Août 2023", en: "Jul 2023 – Aug 2023" },
  "cv.exp4.company": { fr: "Faurecia — Tunisie", en: "Faurecia — Tunisia" },
  "cv.exp4.desc":    {
    fr: "Conception et mise en œuvre d'une application interne d'optimisation et suivi en temps réel des stocks industriels.",
    en: "Design and implementation of an internal application for optimization and real-time tracking of industrial inventory."
  },

  /* ---- Resume — Education ---- */
  "cv.edu1.title":   { fr: "Master Informatique et Systèmes de Communication", en: "Master's in Computer Science & Communication Systems" },
  "cv.edu1.desc":    {
    fr: "<strong>Spécialité :</strong> Data Science et Services Intelligents (D3S). Approfondissement en Machine Learning, Deep Learning, Vision par ordinateur et traitement du langage naturel (NLP).",
    en: "<strong>Specialization:</strong> Data Science & Intelligent Services (D3S). Advanced study in Machine Learning, Deep Learning, Computer Vision and Natural Language Processing (NLP)."
  },
  "cv.edu2.title":   { fr: "Licence en Informatique", en: "Bachelor's in Computer Science" },
  "cv.edu2.desc":    {
    fr: "<strong>Spécialité :</strong> Génie Logiciel et Systèmes d'Information. Maîtrise des algorithmes, de la POO, des architectures logicielles et de l'ingénierie web.",
    en: "<strong>Specialization:</strong> Software Engineering & Information Systems. Mastery of algorithms, OOP, software architectures and web engineering."
  },
  "cv.edu3.title":   { fr: "Baccalauréat Scientifique", en: "Scientific Baccalaureate" },
  "cv.edu3.desc":    { fr: "Section Sciences Expérimentales.", en: "Experimental Sciences track." },

  /* ---- Resume — R&D Projects ---- */
  "cv.proj1.title":  { fr: "Application HomeCare – Freelance", en: "HomeCare Application – Freelance" },
  "cv.proj1.date":   { fr: "Projet Freelance", en: "Freelance Project" },
  "cv.proj1.desc":   {
    fr: "Solution complète de coordination et gestion de soins médicaux et paramédicaux à domicile avec espace praticiens et patients.",
    en: "Complete solution for coordinating and managing home medical and paramedical care with practitioner and patient portals."
  },
  "cv.proj2.title":  { fr: "Recherche IA : Détection des maladies des plantes", en: "AI Research: Plant Disease Detection" },
  "cv.proj2.date":   { fr: "IA & Vision", en: "AI & Vision" },
  "cv.proj2.desc":   {
    fr: "Étude comparative rigoureuse entre Support Vector Machines (SVM) et Réseaux de Neurones Convolutifs (CNN) pour le diagnostic automatisé sur feuilles de cultures.",
    en: "Rigorous comparative study between Support Vector Machines (SVM) and Convolutional Neural Networks (CNN) for automated diagnosis on crop leaves."
  },
  "cv.proj3.title":  { fr: "Détection de Conduite Dangereuse en Flux Vidéo", en: "Dangerous Driving Detection in Video Streams" },
  "cv.proj3.desc":   {
    fr: "Extraction temporelle et analyse spatio-temporelle à partir de flux vidéo routiers pour anticiper les comportements à risque au volant.",
    en: "Temporal extraction and spatio-temporal analysis from road video streams to anticipate risky driving behaviors."
  },
  "cv.proj4.title":  { fr: "Cybersécurité & IA : Data Poisoning sur Ladder Network", en: "Cybersecurity & AI: Data Poisoning on Ladder Network" },
  "cv.proj4.date":   { fr: "IA & Sécurité", en: "AI & Security" },
  "cv.proj4.desc":   {
    fr: "Évaluation de la robustesse d'un modèle semi-supervisé Ladder Network face aux attaques de corruption de données d'apprentissage sur le dataset MNIST.",
    en: "Robustness evaluation of a semi-supervised Ladder Network model against training data poisoning attacks on the MNIST dataset."
  },

  /* ---- Resume — Stack & misc ---- */
  "cv.agile":        { fr: "Méthodes Agile / Scrum", en: "Agile / Scrum Methods" },
  "cv.cert1":        { fr: "<strong>EF SET 2025</strong> — Certificat d'anglais standardisé", en: "<strong>EF SET 2025</strong> — Standardized English Certificate" },
  "cv.cert2":        { fr: "<strong>Big Data Engineer</strong> — IBM (Déc 2023)", en: "<strong>Big Data Engineer</strong> — IBM (Dec 2023)" },
  "cv.cert3":        { fr: "<strong>Innovation Camp</strong> — INJAZ Tunisie (Oct 2022)", en: "<strong>Innovation Camp</strong> — INJAZ Tunisia (Oct 2022)" },
  "cv.lang1":        { fr: "<strong>Arabe</strong> — Langue maternelle", en: "<strong>Arabic</strong> — Native language" },
  "cv.lang2":        { fr: "<strong>Français</strong> — Bilingue / Courant", en: "<strong>French</strong> — Bilingual / Fluent" },
  "cv.lang3":        { fr: "<strong>Anglais</strong> — Courant (Professionnel)", en: "<strong>English</strong> — Fluent (Professional)" },
  "cv.lang4":        { fr: "<strong>Italien</strong> — Intermédiaire", en: "<strong>Italian</strong> — Intermediate" },

  /* ---- Footer ---- */
  "footer.copy":     { fr: "Tous droits réservés", en: "All rights reserved" },
};

/* ---- Typing text per language ---- */
const typingStrings = {
  fr: ["Développeuse Full-Stack", "Spécialiste Next.js & React", "Data Scientist & Ingénieure IA", "Conception d'Architectures Scalables"],
  en: ["Full-Stack Developer", "Next.js & React Specialist", "Data Scientist & AI Engineer", "Scalable Architecture Design"]
};

/* ---- Engine ---- */
let currentLang = localStorage.getItem("lang") || "fr";

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem("lang", lang);
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    const t = translations[key];
    if (!t) return;
    if (el.children.length > 0 && el.querySelector("strong, a, i")) {
      el.innerHTML = t[lang];
    } else {
      el.textContent = t[lang];
    }
  });

  // Update typing text if present
  const typingEl = document.getElementById("typing-text");
  if (typingEl) {
    typingEl.setAttribute("data-strings", JSON.stringify(typingStrings[lang]));
    if (window._typingTimeout) clearTimeout(window._typingTimeout);
    startTyping(typingEl, typingStrings[lang]);
  }

  // Update toggle button label
  const btn = document.getElementById("lang-toggle");
  if (btn) {
    btn.innerHTML = lang === "fr"
      ? '<i class="bi bi-translate"></i> EN'
      : '<i class="bi bi-translate"></i> FR';
    btn.title = lang === "fr" ? "Switch to English" : "Passer en français";
  }
}

/* ---- Minimal typing effect ---- */
function startTyping(el, strings) {
  let strIdx = 0, charIdx = 0, deleting = false;

  function tick() {
    const current = strings[strIdx];
    if (!deleting) {
      charIdx++;
      el.textContent = current.substring(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        window._typingTimeout = setTimeout(tick, 1800);
        return;
      }
      window._typingTimeout = setTimeout(tick, 80);
    } else {
      charIdx--;
      el.textContent = current.substring(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        strIdx = (strIdx + 1) % strings.length;
      }
      window._typingTimeout = setTimeout(tick, 40);
    }
  }

  tick();
}

/* ---- Init on DOM ready ---- */
document.addEventListener("DOMContentLoaded", () => {
  applyLang(currentLang);
});
