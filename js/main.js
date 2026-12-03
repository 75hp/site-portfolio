(function(){
  var root=document.documentElement,
      modeBtn=document.getElementById('mode'),
      langBtn=document.getElementById('lang'),
      tag=document.getElementById('tag');

  // toujours démarrer en haut, même après un ancien lien avec #ancre
  try{history.scrollRestoration='manual'}catch(e){}
  if(location.hash){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
  var sb=root.style.scrollBehavior;
  root.style.scrollBehavior='auto';
  window.scrollTo(0,0);
  root.style.scrollBehavior=sb;

  var i18n={
    fr:{
      title:'Nathan Canella - Réseaux, systèmes et cybersécurité',
      nav_about:'[à propos]',
      nav_projects:'[projets]',
      nav_skills:'[compétences]',
      nav_background:'[parcours]',
      nav_contact:'[contact]',
      lang_btn:'[ EN ]',
      theme_dark:'[ mode sombre ]',
      theme_light:'[ mode clair ]',
      cv_download:'[ ↓ télécharger mon cv ]',
      tag:'Étudiant en réseaux, systèmes et cybersécurité.',
      sec_about:'à propos',
      about_p:'Passionné d’informatique, je construis un parcours dans les métiers du numérique, entre réseaux et cybersécurité. J’aime comprendre comment les choses fonctionnent, les monter moi-même sur mon matériel, puis les mettre à l’épreuve en CTF. Je suis étudiant en BUT Réseaux et Télécommunications à l’IUT de Vitry (UPEC).',
      sec_projects:'projets',
      dir_projects:'projets/',
      proj1_t:'Serveurs de messagerie et de vidéo',
      proj1_d:'Mise en place d’un serveur de messagerie et d’un serveur vidéo sur un Raspberry Pi 5.',
      proj2_t:'Chiffrement de Vigenère',
      proj2_d:'Création d’un outil de chiffrement basé sur le chiffre de Vigenère.',
      proj3_t:'Sensibilisation aux risques cyber',
      proj3_d:'Mise en place d’une campagne de sensibilisation aux risques liés à la cybersécurité.',
      proj4_t:'CTF « Passe ton hack d’abord »',
      proj4_d:'Concours organisé par le ComCyber : 14<sup>e</sup> sur 1 000 équipes en 2024, 6<sup>e</sup> sur 1 100 en 2025.',
      projects_more:'Le reste de mon code est sur <a href="https://github.com/75hp" target="_blank" rel="noopener">mon GitHub</a>.',
      sec_skills:'compétences',
      dir_skills:'competences/',
      skill1:'<b>programmation</b> : Python, C, JavaScript, Bash',
      skill2:'<b>systèmes</b> : Linux (Debian, Kali, Arch, Fedora, Ubuntu)',
      skill3:'<b>réseaux</b> : TCP/IP, DHCP, DNS, SNAT, DNAT, GNS3',
      skill4:'<b>cybersécurité</b> : Nmap, Wireshark, Exploit-DB, OSINT, hygiène numérique',
      skill5:'<b>données</b> : bases de données (DbVisualizer)',
      skill6:'<b>langues</b> : anglais C1, russe (bases)',
      sec_background:'parcours',
      hop1:'<b>2024</b><small>CTF « Passe ton hack d’abord » : 14<sup>e</sup> sur 1 000 équipes.</small>',
      hop2:'<b>2025</b><small>Même CTF : 6<sup>e</sup> sur 1 100 équipes. Baccalauréat général, mention assez bien (spécialités NSI et LLCE, option mathématiques complémentaires).</small>',
      hop3:'<b>2025 - 2026</b><small>Bachelor Cybersécurité, 1<sup>re</sup> année, Epita.</small>',
      hop4:'<b>aujourd’hui</b><small>BUT Réseaux et Télécommunications, IUT de Vitry (UPEC).</small>',
      sec_contact:'contact',
      contact_cv:'cv en pdf',
      footer_made:'fait main en html + css'
    },
    en:{
      title:'Nathan Canella - Networks, systems and cybersecurity',
      nav_about:'[about]',
      nav_projects:'[projects]',
      nav_skills:'[skills]',
      nav_background:'[background]',
      nav_contact:'[contact]',
      lang_btn:'[ FR ]',
      theme_dark:'[ dark mode ]',
      theme_light:'[ light mode ]',
      cv_download:'[ ↓ download my cv ]',
      tag:'Student in networks, systems and cybersecurity.',
      sec_about:'about',
      about_p:'Passionate about computing, I’m building a path in the digital professions, between networks and cybersecurity. I like understanding how things work, building them myself on my own hardware, then putting them to the test in CTFs. I’m studying Networks and Telecommunications at the IUT de Vitry (UPEC).',
      sec_projects:'projects',
      dir_projects:'projects/',
      proj1_t:'Mail and video servers',
      proj1_d:'Setting up a mail server and a video server on a Raspberry Pi 5.',
      proj2_t:'Vigenère cipher',
      proj2_d:'Building an encryption tool based on the Vigenère cipher.',
      proj3_t:'Cybersecurity awareness',
      proj3_d:'Running an awareness campaign on cybersecurity risks.',
      proj4_t:'CTF “Passe ton hack d’abord”',
      proj4_d:'Contest organised by ComCyber: 14<sup>th</sup> out of 1,000 teams in 2024, 6<sup>th</sup> out of 1,100 in 2025.',
      projects_more:'The rest of my code is on <a href="https://github.com/75hp" target="_blank" rel="noopener">my GitHub</a>.',
      sec_skills:'skills',
      dir_skills:'skills/',
      skill1:'<b>programming</b>: Python, C, JavaScript, Bash',
      skill2:'<b>systems</b>: Linux (Debian, Kali, Arch, Fedora, Ubuntu)',
      skill3:'<b>networks</b>: TCP/IP, DHCP, DNS, SNAT, DNAT, GNS3',
      skill4:'<b>cybersecurity</b>: Nmap, Wireshark, Exploit-DB, OSINT, digital hygiene',
      skill5:'<b>data</b>: databases (DbVisualizer)',
      skill6:'<b>languages</b>: English C1, Russian (basics)',
      sec_background:'background',
      hop1:'<b>2024</b><small>CTF “Passe ton hack d’abord”: 14<sup>th</sup> out of 1,000 teams.</small>',
      hop2:'<b>2025</b><small>Same CTF: 6<sup>th</sup> out of 1,100 teams. French baccalaureate, with honours (NSI and LLCE specialities, additional maths option).</small>',
      hop3:'<b>2025 - 2026</b><small>Cybersecurity Bachelor, 1<sup>st</sup> year, Epita.</small>',
      hop4:'<b>today</b><small>BUT Networks and Telecommunications, IUT de Vitry (UPEC).</small>',
      sec_contact:'contact',
      contact_cv:'cv (pdf)',
      footer_made:'handmade in html + css'
    }
  };

  var lang='fr';
  try{var sl=localStorage.getItem('lang');if(sl==='fr'||sl==='en')lang=sl}catch(e){}

  var theme=(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light';
  try{var st=localStorage.getItem('theme');if(st==='dark'||st==='light')theme=st}catch(e){}

  function applyTheme(t){
    theme=t;
    root.setAttribute('data-theme',t);
    modeBtn.textContent=t==='dark'?i18n[lang].theme_light:i18n[lang].theme_dark;
    modeBtn.setAttribute('aria-pressed',t==='dark');
  }

  var typeToken=0;
  function renderTag(text,animate){
    var token=++typeToken;
    tag.setAttribute('data-text',text);
    tag.setAttribute('aria-label',text);
    tag.textContent='';
    if(!animate)tag.textContent=text;
    else{
      var i=0;(function step(){
        if(token!==typeToken)return;
        if(i<text.length){tag.textContent=text.slice(0,++i);setTimeout(step,28)}
      })();
    }
  }

  function applyLang(l){
    lang=l;
    root.setAttribute('lang',l);
    document.title=i18n[l].title;
    langBtn.textContent=i18n[l].lang_btn;
    langBtn.setAttribute('aria-label',l==='fr'?'Switch to English':'Passer en français');
    var nodes=document.querySelectorAll('[data-i18n]');
    for(var i=0;i<nodes.length;i++){var k=nodes[i].getAttribute('data-i18n');if(i18n[l][k]!=null)nodes[i].textContent=i18n[l][k]}
    var hn=document.querySelectorAll('[data-i18n-html]');
    for(var j=0;j<hn.length;j++){var hk=hn[j].getAttribute('data-i18n-html');if(i18n[l][hk]!=null)hn[j].innerHTML=i18n[l][hk]}
    renderTag(i18n[l].tag,false);
    applyTheme(theme);
    try{localStorage.setItem('lang',l)}catch(e){}
  }

  applyTheme(theme);
  applyLang(lang);

  modeBtn.addEventListener('click',function(){
    applyTheme(theme==='dark'?'light':'dark');
    try{localStorage.setItem('theme',theme)}catch(e){}
  });

  langBtn.addEventListener('click',function(){applyLang(lang==='fr'?'en':'fr')});

  document.getElementById('y').textContent=new Date().getFullYear();

  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;

  // 1. la bannière s'imprime ligne par ligne, puis la phrase s'écrit
  var lines=document.querySelectorAll('.banner .ln');
  lines.forEach(function(l){l.style.visibility='hidden'});
  var token=++typeToken;
  tag.textContent='';
  tag.setAttribute('data-text',i18n[lang].tag);
  tag.setAttribute('aria-label',i18n[lang].tag);
  lines.forEach(function(l,i){setTimeout(function(){l.style.visibility='visible'},i*85)});
  setTimeout(function(){
    if(token!==typeToken)return;
    var txt=i18n[lang].tag,i=0;(function step(){
      if(token!==typeToken)return;
      if(i<txt.length){tag.textContent=txt.slice(0,++i);setTimeout(step,28)}
    })();
  },lines.length*85+200);

  // 2. un paquet circule dans le schéma réseau
  var net=document.getElementById('net'),base=net.textContent,pos=[];
  for(var k=0;k<base.length;k++){if(base.charAt(k)==='─')pos.push(k)}
  var p=0;setInterval(function(){
    var j=pos[p%pos.length];
    net.textContent=base.slice(0,j)+'●'+base.slice(j+1);p++;
  },110);

  // 3. petit spinner en bas de page
  var sp=document.getElementById('spin'),f='|/-\\',s=0;
  setInterval(function(){sp.textContent=f.charAt(s++%4)},140);
})();
