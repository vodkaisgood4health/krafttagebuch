// Fassung für die eigene Webadresse: Home-Bildschirm, Start ohne Internet, Daten möglichst dauerhaft behalten
self.KTB = (() => {
  const ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua)||/Macintosh/.test(ua)&&navigator.maxTouchPoints>1, android = /Android/.test(ua);
  // Nummer der iOS-Fassung steht nur in Safari verlässlich bei "Version/". Chrome meldet sie unter "OS"
  const ver = +(ua.match(/Version\/(\d+)/)||ua.match(/OS (\d+)_/)||[0,18])[1], chrome = /CriOS/.test(ua), other = /FxiOS|EdgiOS|DuckDuckGo/.test(ua);
  const k = {v:"bf92a88e", ios:ios&&ver, chrome, brave:!!navigator.brave, inapp:ios&&(!!navigator.brave||other)||ios&&!chrome&&!/Version\/\d+.*Safari\//.test(ua), phone:ios||android, app:matchMedia("(display-mode:standalone)").matches||navigator.standalone===true, ask:null,
    dev:(ios?"iPhone oder iPad":android?"Android":"Computer")+(ios||android?matchMedia("(display-mode:standalone)").matches||navigator.standalone===true?", als App":", im Browser":""),
    async install() { const e = k.ask; k.ask = null; if (!e) return; await e.prompt(); if ((await e.userChoice).outcome==="accepted") k.app = true; }};
  addEventListener("beforeinstallprompt",e=>{ e.preventDefault(); if (!ios) k.ask = e; });
  addEventListener("appinstalled",()=>{ k.app = true; k.ask = null; });
  // Bitte an den Browser, die Einträge nicht von selbst aufzuräumen
  addEventListener("pointerup",()=>{ navigator.storage?.persist?.().catch(()=>{}); },{once:true});
  if ("serviceWorker" in navigator) {
    const had = !!navigator.serviceWorker.controller; let told = false;
    navigator.serviceWorker.addEventListener("controllerchange",()=>{ if (had&&!told) { told = true; self.toast?.("Eine neue Version ist da.",()=>location.reload(),"Laden"); } });
    addEventListener("load",()=>navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(r=>{ let t = Date.now(); document.addEventListener("visibilitychange",()=>{ if (!document.hidden&&Date.now()-t>6e5) { t = Date.now(); r.update().catch(()=>{}); } }); }).catch(()=>{}));
  }
  return k;
})();
