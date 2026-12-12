// Light/dark follows the visitor's phone or browser setting. The moon/sun button overrides it
// for the rest of this visit only; a new visit, or a change in the device setting, follows the device again.
(()=>{const r=document.documentElement,m=matchMedia('(prefers-color-scheme: dark)');let o=null;try{o=sessionStorage.getItem('sf-theme-visit');localStorage.removeItem('sf-theme');}catch{}r.dataset.theme=(o==='dark'||o==='light')?o:(m.matches?'dark':'light');})();
