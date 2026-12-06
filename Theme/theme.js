/* ═══════════════════════════════════════
   CNCS · theme.js · v1.0
   全站共用 — Theme sync + 監聽 localStorage 切換
   ═══════════════════════════════════════ */
(()=>{
  const apply=()=>{
    const t=localStorage.getItem('osb-theme')
      ||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
    document.documentElement.setAttribute('data-theme',t);
  };
  apply();
  window.addEventListener('storage',e=>{if(e.key==='osb-theme')apply();});
})();
