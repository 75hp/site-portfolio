(function () {
  var root = document.documentElement;
  var modeBtn = document.getElementById('mode');
  var langBtn = document.getElementById('lang');
  var tag = document.getElementById('tag');

  try {
    history.scrollRestoration = 'manual';
  } catch (e) {}

  if (location.hash) {
    try {
      history.replaceState(null, '', location.pathname + location.search);
    } catch (e) {}
  }

  var scrollBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  window.scrollTo(0, 0);
  root.style.scrollBehavior = scrollBehavior;

  var i18n = {
    fr: {
      title: 'Nathan Canella - Réseaux, systèmes et cybersécurité',
      nav_about: '[à propos]',
      nav_projects: '[projets]',
      nav_skills: '[compétences]',
      nav_background: '[parcours]',
      nav_contact: '[contact]',
      lang_btn: '[ EN ]',
      theme_dark: 'Activer le mode sombre',
      theme_light: 'Activer le mode clair',
      cv_download: '[ ↓ télécharger mon cv ]',
      tag: 'Étudiant en réseaux, télécommunications et cybersécurité.',
      sec_about: 'à propos',
      about_p: 'Passionné d’informatique, je construis un parcours dans les métiers du numérique, entre réseaux et cybersécurité. J’aime comprendre comment les choses fonctionnent, les monter moi-même sur mon matériel, puis les mettre à l’épreuve en CTF. Je suis étudiant en BUT Réseaux et Télécommunications à l’IUT de Vitry (UPEC).',
      sec_projects: 'projets',
      dir_projects: 'projets/',
      proj1_t: 'Serveurs de messagerie et de vidéo',
      proj1_d: 'Mise en place d’un serveur de messagerie et d’un serveur vidéo sur un Raspberry Pi 5.',
      proj2_t: 'Chiffrement de Vigenère',
      proj2_d: 'Création d’un outil de chiffrement basé sur le chiffre de Vigenère.',
      proj3_t: 'Sensibilisation aux risques cyber',
      proj3_d: 'Mise en place d’une campagne de sensibilisation aux risques liés à la cybersécurité.',
      proj4_t: 'CTF « Passe ton hack d’abord »',
      proj4_d: 'Concours organisé par le ComCyber : 14<sup>e</sup> sur 1 000 équipes en 2024, 6<sup>e</sup> sur 1 100 en 2025.',
      sec_skills: 'compétences',
      dir_skills: 'competences/',
      skill1: '<b>programmation</b> : Python, C, JavaScript, Bash',
      skill2: '<b>systèmes</b> : Linux (Debian, Kali, Arch, Fedora, Ubuntu)',
      skill3: '<b>réseaux</b> : TCP/IP, DHCP, DNS, SNAT, DNAT, GNS3',
      skill4: '<b>cybersécurité</b> : Nmap, Wireshark, Exploit-DB, OSINT, hygiène numérique',
      skill5: '<b>données</b> : bases de données (DbVisualizer)',
      skill6: '<b>langues</b> : anglais C1, russe (bases)',
      sec_background: 'parcours',
      hop1: '<b>2024</b><small>CTF « Passe ton hack d’abord » : 14<sup>e</sup> sur 1 000 équipes.</small>',
      hop2: '<b>2025</b><small>Même CTF : 6<sup>e</sup> sur 1 100 équipes. Baccalauréat général, mention assez bien (spécialités NSI et LLCE, option mathématiques complémentaires).</small>',
      hop3: '<b>2025 - 2026</b><small>Bachelor Cybersécurité, 1<sup>re</sup> année, Epita.</small>',
      hop4: '<b>aujourd’hui</b><small>BUT Réseaux et Télécommunications, IUT de Vitry (UPEC).</small>',
      sec_contact: 'contact',
      contact_cv: 'cv en pdf'
    },
    en: {
      title: 'Nathan Canella - Networks, systems and cybersecurity',
      nav_about: '[about]',
      nav_projects: '[projects]',
      nav_skills: '[skills]',
      nav_background: '[background]',
      nav_contact: '[contact]',
      lang_btn: '[ FR ]',
      theme_dark: 'Switch to dark mode',
      theme_light: 'Switch to light mode',
      cv_download: '[ ↓ download my cv ]',
      tag: 'Student in networks, telecommunications and cybersecurity.',
      sec_about: 'about',
      about_p: 'Passionate about computing, I’m building a path in the digital professions, between networks and cybersecurity. I like understanding how things work, building them myself on my own hardware, then putting them to the test in CTFs. I’m studying Networks and Telecommunications at the IUT de Vitry (UPEC).',
      sec_projects: 'projects',
      dir_projects: 'projects/',
      proj1_t: 'Mail and video servers',
      proj1_d: 'Setting up a mail server and a video server on a Raspberry Pi 5.',
      proj2_t: 'Vigenère cipher',
      proj2_d: 'Building an encryption tool based on the Vigenère cipher.',
      proj3_t: 'Cybersecurity awareness',
      proj3_d: 'Running an awareness campaign on cybersecurity risks.',
      proj4_t: 'CTF “Passe ton hack d’abord”',
      proj4_d: 'Contest organised by ComCyber: 14<sup>th</sup> out of 1,000 teams in 2024, 6<sup>th</sup> out of 1,100 in 2025.',
      sec_skills: 'skills',
      dir_skills: 'skills/',
      skill1: '<b>programming</b>: Python, C, JavaScript, Bash',
      skill2: '<b>systems</b>: Linux (Debian, Kali, Arch, Fedora, Ubuntu)',
      skill3: '<b>networks</b>: TCP/IP, DHCP, DNS, SNAT, DNAT, GNS3',
      skill4: '<b>cybersecurity</b>: Nmap, Wireshark, Exploit-DB, OSINT, digital hygiene',
      skill5: '<b>data</b>: databases (DbVisualizer)',
      skill6: '<b>languages</b>: English C1, Russian (basics)',
      sec_background: 'background',
      hop1: '<b>2024</b><small>CTF “Passe ton hack d’abord”: 14<sup>th</sup> out of 1,000 teams.</small>',
      hop2: '<b>2025</b><small>Same CTF: 6<sup>th</sup> out of 1,100 teams. French baccalaureate, with honours (NSI and LLCE specialities, additional maths option).</small>',
      hop3: '<b>2025 - 2026</b><small>Cybersecurity Bachelor, 1<sup>st</sup> year, Epita.</small>',
      hop4: '<b>today</b><small>BUT Networks and Telecommunications, IUT de Vitry (UPEC).</small>',
      sec_contact: 'contact',
      contact_cv: 'cv (pdf)'
    }
  };

  var lang = 'fr';
  try {
    var savedLang = localStorage.getItem('lang');
    if (savedLang === 'fr' || savedLang === 'en') {
      lang = savedLang;
    }
  } catch (e) {}

  var theme = (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  try {
    var savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || savedTheme === 'light') {
      theme = savedTheme;
    }
  } catch (e) {}

  function applyTheme(value) {
    theme = value;
    root.setAttribute('data-theme', value);
    var actionLabel = value === 'dark' ? i18n[lang].theme_light : i18n[lang].theme_dark;
    modeBtn.setAttribute('aria-label', actionLabel);
    modeBtn.title = actionLabel;
  }

  var typeToken = 0;

  function renderTag(text, animate) {
    var token = ++typeToken;
    tag.setAttribute('data-text', text);
    tag.setAttribute('aria-label', text);
    tag.textContent = '';

    if (!animate) {
      tag.textContent = text;
      return;
    }

    var i = 0;
    (function step() {
      if (token !== typeToken) return;
      if (i < text.length) {
        tag.textContent = text.slice(0, ++i);
        setTimeout(step, 28);
      }
    })();
  }

  function applyLang(code) {
    lang = code;
    root.setAttribute('lang', code);
    document.title = i18n[code].title;
    langBtn.textContent = i18n[code].lang_btn;
    langBtn.setAttribute('aria-label', code === 'fr' ? 'Switch to English' : 'Passer en français');

    var textNodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < textNodes.length; i++) {
      var key = textNodes[i].getAttribute('data-i18n');
      if (i18n[code][key] != null) {
        textNodes[i].textContent = i18n[code][key];
      }
    }

    var htmlNodes = document.querySelectorAll('[data-i18n-html]');
    for (var j = 0; j < htmlNodes.length; j++) {
      var htmlKey = htmlNodes[j].getAttribute('data-i18n-html');
      if (i18n[code][htmlKey] != null) {
        htmlNodes[j].innerHTML = i18n[code][htmlKey];
      }
    }

    renderTag(i18n[code].tag, false);
    applyTheme(theme);

    try {
      localStorage.setItem('lang', code);
    } catch (e) {}
  }

  applyTheme(theme);
  applyLang(lang);

  var themeTimer;
  modeBtn.addEventListener('click', function () {
    root.classList.add('theme-anim');
    applyTheme(theme === 'dark' ? 'light' : 'dark');
    clearTimeout(themeTimer);
    themeTimer = setTimeout(function () {
      root.classList.remove('theme-anim');
    }, 320);

    try {
      localStorage.setItem('theme', theme);
    } catch (e) {}
  });

  langBtn.addEventListener('click', function () {
    applyLang(lang === 'fr' ? 'en' : 'fr');
  });

  document.getElementById('y').textContent = new Date().getFullYear();

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  if (!matchMedia('(pointer: coarse)').matches) {
    var gridStrength = 10;
    var gridBlurTimer;

    window.addEventListener('pointermove', function (event) {
      var x = (event.clientX / window.innerWidth - 0.5) * 2 * gridStrength;
      var y = (event.clientY / window.innerHeight - 0.5) * 2 * gridStrength;
      root.style.setProperty('--grid-x', x.toFixed(2) + 'px');
      root.style.setProperty('--grid-y', y.toFixed(2) + 'px');
      root.style.setProperty('--grid-blur', '0.6px');
      clearTimeout(gridBlurTimer);
      gridBlurTimer = setTimeout(function () {
        root.style.setProperty('--grid-blur', '0px');
      }, 140);
    }, { passive: true });

    document.addEventListener('mouseleave', function () {
      root.style.setProperty('--grid-x', '0px');
      root.style.setProperty('--grid-y', '0px');
      root.style.setProperty('--grid-blur', '0px');
      clearTimeout(gridBlurTimer);
    });
  }

  var lines = document.querySelectorAll('.banner .ln');
  lines.forEach(function (line) {
    line.style.visibility = 'hidden';
  });

  var token = ++typeToken;
  tag.textContent = '';
  tag.setAttribute('data-text', i18n[lang].tag);
  tag.setAttribute('aria-label', i18n[lang].tag);

  lines.forEach(function (line, index) {
    setTimeout(function () {
      line.style.visibility = 'visible';
    }, index * 85);
  });

  setTimeout(function () {
    if (token !== typeToken) return;

    var text = i18n[lang].tag;
    var i = 0;
    (function step() {
      if (token !== typeToken) return;
      if (i < text.length) {
        tag.textContent = text.slice(0, ++i);
        setTimeout(step, 28);
      }
    })();
  }, lines.length * 85 + 200);

  var net = document.getElementById('net');
  var base = net.textContent;
  var positions = [];

  for (var k = 0; k < base.length; k++) {
    if (base.charAt(k) === '─') {
      positions.push(k);
    }
  }

  var p = 0;
  setInterval(function () {
    var j = positions[p % positions.length];
    net.textContent = base.slice(0, j) + '●' + base.slice(j + 1);
    p++;
  }, 110);
})();
