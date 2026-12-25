/*
  SITE LINKS AND LOGOS: edit this file to change the footer links. Use double quotes "..." and keep the commas.
  A logo is shown when a file for it exists in the logos folder (see LOGOS below), otherwise just the text.
*/
window.SITE = {
  socials: [
    { label: "LinkedIn", url: "https://linkedin.com/in/yuridazani" },
    { label: "GitHub", url: "https://github.com/yuridazani" },
    { label: "Medium", url: "https://medium.com/@yuridzn" },
    { label: "Instagram", url: "https://instagram.com/saturdayyuri" }
  ],
  freelanceTitle: "Freelance, data entry",
  freelance: [
    { label: "Fiverr", url: "https://www.fiverr.com/s/qbjgAG9" },
    { label: "Fastwork", url: "https://fastwork.id/user/yuridazn" },
    { label: "Freelancer", url: "https://www.freelancer.com/u/yuridazani" }
  ]
};
/* key -> [name shown on hover, file in /logos]. Add a line here when you add a new logo file. */
window.LOGOS = {
  "figma": ["Figma", "Figma-logo.svg"],
  "google-docs": ["Google Docs", "Google_Docs_icon_(2026).svg"],
  "excel": ["Excel", "Microsoft_Office_Excel_(2025–present).svg"],
  "word": ["Word", "Microsoft_Office_Word_(2025–present).svg"],
  "outlook": ["Outlook", "Microsoft_Outlook_Icon_(2025–present).svg"],
  "canva": ["Canva", "canva-svg-logo_svgstack_com_28031797908787.svg"],
  "cpanel": ["cPanel", "cpanel-svgrepo-com.svg"],
  "drawio": ["Draw.io", "drawio-svgrepo-com.svg"],
  "fiverr": ["Fiverr", "fiverr-svgrepo-com.svg"],
  "freelancer": ["Freelancer", "freelancer-svgrepo-com.svg"],
  "git": ["Git", "git-svgrepo-com.svg"],
  "github": ["GitHub", "github-svgrepo-com.svg"],
  "google-drive": ["Google Drive", "google-drive-svgrepo-com.svg"],
  "google-sheets": ["Google Sheets", "google-sheets.svg"],
  "insomnia": ["Insomnia", "insomnia-svgrepo-com.svg"],
  "instagram": ["Instagram", "instagram-svgrepo-com.svg"],
  "linkedin": ["LinkedIn", "linkedin-svgrepo-com.svg"],
  "medium": ["Medium", "medium-svgrepo-com.svg"],
  "plantuml": ["PlantUML", "plantuml-svgrepo-com.svg"],
  "sap": ["SAP", "sap-svgrepo-com.svg"],
  "vscode": ["VS Code", "visual-studio-code-svgrepo-com.svg"],
  "xampp": ["XAMPP", "xampp-svgrepo-com.svg"],
  "claude": ["Claude", "claude.svg"],
  "laravel": ["Laravel", "laravel.svg"],
  "react": ["React", "react.svg"],
  "vite": ["Vite", "vite.svg"],
  "tailwindcss": ["Tailwind CSS", "tailwindcss.svg"],
  "php": ["PHP", "php.svg"],
  "mysql": ["MySQL", "mysql.svg"],
  "mariadb": ["MariaDB", "mariadb.svg"],
  "brevo": ["Brevo", "brevo.svg"],
  "fastwork": ["Fastwork", "fastwork.svg"],
  "powerpoint": ["PowerPoint", "powerpoint.svg"]
};
(function(){
  var S=window.SITE||{},L=window.LOGOS||{};
  function src(k){return L[k]?'/logos/'+encodeURIComponent(L[k][1]):null;}
  function item(x){
    var li=document.createElement('li'),a=document.createElement('a'),k=String(x.label||'').toLowerCase();
    a.href=x.url;a.rel='noopener';a.className='fl';
    var s=src(k);
    if(s){var b=document.createElement('span');b.className='fbadge';var im=new Image();im.alt='';im.src=s;im.onerror=function(){im.remove();b.textContent=(x.label||'?').charAt(0);};b.appendChild(im);a.appendChild(b);}else{var b2=document.createElement('span');b2.className='fbadge';b2.textContent=(x.label||'?').charAt(0);a.appendChild(b2);}
    var t=document.createElement('span');t.className='txt';t.textContent=x.label;a.appendChild(t);li.appendChild(a);return li;
  }
  function fill(ul,list){ul.textContent='';list.forEach(function(x){if(x&&/^https:\/\//.test(x.url||''))ul.appendChild(item(x));});}
  window.enhanceLogos=function(root){
    (root||document).querySelectorAll('.tool[data-logo]:not(.on)').forEach(function(el){
      var k=el.getAttribute('data-logo'),s=src(k);if(!s)return;
      var im=new Image();im.alt='';im.onload=function(){el.insertBefore(im,el.firstChild);el.classList.add('on');el.title=L[k][0];};im.src=s;
    });
  };
  function go(){
    document.querySelectorAll('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear();});
    document.querySelectorAll('ul[data-socials]').forEach(function(u){if(S.socials&&S.socials.length)fill(u,S.socials);});
    var f=(S.freelance||[]).filter(function(x){return x&&/^https:\/\//.test(x.url||'');});
    if(f.length)document.querySelectorAll('[data-freelance]').forEach(function(b){fill(b.querySelector('ul'),f);if(S.freelanceTitle)b.querySelector('h3').textContent=S.freelanceTitle;b.hidden=false;});
    window.enhanceLogos();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
