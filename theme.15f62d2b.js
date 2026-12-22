/* Eigene Designs: Form, Hintergrund und Schrift aus den zwölf Welten frei gemischt, dazu eine eigene Farbe.
   Die Helligkeit der Farbe wird ausgerechnet, damit Text darauf immer lesbar bleibt. */
const Theme = (() => {
  const HUES = [["Rot",25],["Orange",50],["Gelb",90],["Limette",125],["Grün",150],["Türkis",185],["Himmel",225],["Blau",262],["Violett",295],["Magenta",325],["Rosa",355]];
  const lin = v => v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055;
  function rgb(L,C,h) { // OKLCH nach sRGB; zu kräftige Farben werden so weit entsättigt, bis der Bildschirm sie zeigen kann
    const r = h*Math.PI/180;
    for (let c = C; ; c -= .004) { const a = Math.max(c,0)*Math.cos(r), b = Math.max(c,0)*Math.sin(r), l = (L+.3963377774*a+.2158037573*b)**3, m = (L-.1055613458*a-.0638541728*b)**3, s = (L-.0894841775*a-1.291485548*b)**3;
      const o = [4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s].map(lin);
      if (c<=0||o.every(v=>v>=-.001&&v<=1.001)) return o.map(v=>Math.min(1,Math.max(0,v))); } }
  const hex = c => "#"+c.map(v=>Math.round(v*255).toString(16).padStart(2,"0")).join("");
  const lum = c => { const [r,g,b] = c.map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4); return .2126*r+.7152*g+.0722*b; };
  const ratio = (a,b) => { const x = lum(a), y = lum(b); return (Math.max(x,y)+.05)/(Math.min(x,y)+.05); };
  // Gelb und Limette bleiben auf Knöpfen leuchtend, mit dunkler Schrift. Sonst: hellste (hell) oder dunkelste (dunkel) Stufe, die sich vom Grund genug abhebt
  function tone(h,C,dark) { const g = dark?[.24,.24,.24]:[.88,.88,.87]; if (dark) { for (let L = .7; L<.96; L += .01) { const c = rgb(L,C,h); if (ratio(c,g)>=4.7) return c; } return rgb(.95,C,h); } for (let L = .62; L>.2; L -= .01) { const c = rgb(L,C,h); if (ratio(c,g)>=4.8) return c; } return rgb(.2,C,h); }
  const on = c => ratio(c,[1,1,1])>=4.6?[1,1,1]:[.07,.07,.08], ld = (a,b) => `light-dark(${hex(a)},${hex(b)})`;
  const P = {}; function take(k,names) { let e = P[k]; if (!e) { e = P[k] = document.createElement("i"); e.dataset.look = k; e.hidden = true; document.body.append(e); } const s = getComputedStyle(e); return names.map(n=>`${n}:${s.getPropertyValue(n).trim()};`).join(""); }
  // Unbekannte oder kaputte Werte, etwa aus einer fremden Sicherung, fallen auf Klassik zurück
  const clean = (t,ok) => ({id:String(t?.id||"").slice(0,30),name:String(t?.name||"Mein Design").slice(0,24),f:ok(t?.f)?t.f:"klassik",b:ok(t?.b)?t.b:"klassik",s:ok(t?.s)?t.s:"klassik",h:((Math.round(+t?.h)||0)%360+360)%360,c:t?.c==="soft"?"soft":"full",t:!!t?.t});
  function vars(t) {
    const C = t.c==="soft"?.075:.2, a = tone(t.h,C,false), b = tone(t.h,C*.85,true), l2 = rgb(.82,C*.45,t.h), d2 = rgb(.46,C*.5,t.h), A = ld(a,b), O = ld(on(a),on(b)), sun = t.h>=65&&t.h<=130, y = sun?rgb(.84,C,t.h):a, B = ld(y,b), Q = ld(on(y),on(b)), mix = t.b!==t.f;
    return `--act:${B};--onact:${Q};--data:${A};--ondata:${O};--data2:${ld(l2,d2)};--wk:${A};--mark:${B};--onmark:${Q};`+
      (t.f==="klassik"?`--field:${t.b==="klassik"?ld(rgb(.87,C*.9,t.h),rgb(.27,C*.18,t.h)):"transparent"};--onfield:var(--ink);`:"")+
      take(t.b,["--page"])+take(t.s,["--fh","--fb","--hs","--hw","--bw","--ls"])+
      (mix?"--card:color-mix(in srgb,var(--solid) 93%,transparent);--bar:var(--solid);--heroChip:var(--solid);":"")+(mix&&t.f==="minimal"?"--cp:14px 16px;":"");
  }
  const tint = h => { const c = rgb(.7,.17,h), y = .299*c[0]+.587*c[1]+.114*c[2], v = c.map(x=>x-y), n = Math.hypot(...v)||1; return v.map(x=>x/n); };
  return {HUES,clean,vars,tint,swatch:(h,c)=>hex(rgb(h>=65&&h<=130?.84:.68,c==="soft"?.075:.19,h)),_:{tone,on,ratio}};
})();
