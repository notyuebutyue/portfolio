/*
  SITE LINKS: edit this file to change the social links in every footer.
  Use double quotes "..." and keep the commas.
  freelance: add the sites where you offer freelance work, for example:
    { label: "Upwork", url: "https://www.upwork.com/freelancers/..." }
  The Freelance column only appears once there is at least one entry.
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
(function(){
  var S=window.SITE||{};
  function fill(ul,list){
    ul.textContent='';
    list.forEach(function(x){
      if(!x||!/^https:\/\//.test(x.url||''))return;
      var li=document.createElement('li'),a=document.createElement('a');
      a.href=x.url;a.textContent=x.label;a.rel='noopener';li.appendChild(a);ul.appendChild(li);
    });
  }
  function go(){
    document.querySelectorAll('ul[data-socials]').forEach(function(u){if(S.socials&&S.socials.length)fill(u,S.socials);});
    var f=(S.freelance||[]).filter(function(x){return x&&/^https:\/\//.test(x.url||'');});
    if(f.length)document.querySelectorAll('[data-freelance]').forEach(function(b){fill(b.querySelector('ul'),f);if(S.freelanceTitle)b.querySelector('h3').textContent=S.freelanceTitle;b.hidden=false;});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
