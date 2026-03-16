import React, { useState, useEffect } from "react";

// ─── DATA ───────────────────────────────────────────────────────────────────

const AI_MODELS = [
  { id:"chatgpt",    name:"ChatGPT",    company:"OpenAI",        color:"#10a37f", icon:"🤖", badge:"GPT-4o",     strengths:["Araştırma","Yazı","Kod","Analiz","Matematik"] },
  { id:"claude",     name:"Claude",     company:"Anthropic",     color:"#cc785c", icon:"🧠", badge:"Sonnet 4.6", strengths:["Kod","Analiz","Yaratıcı Yazı","Araştırma"] },
  { id:"gemini",     name:"Gemini",     company:"Google",        color:"#4285f4", icon:"✨", badge:"1.5 Pro",    strengths:["Görsel Analiz","Multimodal","Kod","Veri"] },
  { id:"midjourney", name:"Midjourney", company:"Midjourney",    color:"#ff6b35", icon:"🎨", badge:"v7",         strengths:["Görsel Üretim","Sanat","Konsept","Karakter"] },
  { id:"dalle",      name:"DALL-E",     company:"OpenAI",        color:"#7c3aed", icon:"🖼️", badge:"DALL-E 3",  strengths:["Görsel","İllüstrasyon","Logo","Ürün"] },
  { id:"llama",      name:"Llama",      company:"Meta",          color:"#0064e0", icon:"🦙", badge:"3.1",        strengths:["Açık Kaynak","Kod","Çok Dilli"] },
  { id:"grok",       name:"Grok",       company:"xAI",           color:"#e7e7e7", icon:"⚡", badge:"3",          strengths:["Gerçek Zamanlı","Haber","Analiz"] },
  { id:"perplexity", name:"Perplexity", company:"Perplexity AI", color:"#20b2aa", icon:"🔍", badge:"Pro",        strengths:["Web Araştırma","Kaynak","Güncel"] },
];

const USE_CASES = [
  { id:"kod",       label:"Kod Yazma",      icon:"💻", color:"#00d4ff" },
  { id:"arastirma", label:"Araştırma",       icon:"🔬", color:"#00ff88" },
  { id:"gorsel",    label:"Görsel Üretim",   icon:"🎨", color:"#ff6b35" },
  { id:"yazi",      label:"Yaratıcı Yazı",   icon:"✍️", color:"#ff4fc8" },
  { id:"analiz",    label:"Veri Analizi",    icon:"📊", color:"#ffd700" },
  { id:"ceviri",    label:"Çeviri & Dil",    icon:"🌐", color:"#4fc3f7" },
  { id:"pazarlama", label:"Pazarlama",       icon:"📣", color:"#ff9f43" },
  { id:"egitim",    label:"Eğitim",          icon:"📚", color:"#a29bfe" },
  { id:"is",        label:"İş & Strateji",   icon:"💼", color:"#fd79a8" },
  { id:"diger",     label:"Diğer",           icon:"⚡", color:"#b2bec3" },
];

const TONES = [
  { id:"profesyonel",  label:"Profesyonel",   icon:"👔", desc:"Resmi ve ciddi" },
  { id:"akademik",     label:"Akademik",       icon:"🎓", desc:"Bilimsel, kaynaklı" },
  { id:"yaratici",     label:"Yaratıcı",       icon:"🌈", desc:"Özgün, ilham verici" },
  { id:"teknik",       label:"Teknik",         icon:"⚙️", desc:"Detaylı, sistemli" },
  { id:"samimi",       label:"Samimi",         icon:"😊", desc:"Sıcak ve doğal" },
  { id:"resmi",        label:"Resmi",          icon:"📋", desc:"Protokol odaklı" },
  { id:"ikna_edici",   label:"İkna Edici",     icon:"🎯", desc:"Argümanlı, etkileyici" },
  { id:"analitik",     label:"Analitik",       icon:"🔍", desc:"Veri ve mantık odaklı" },
  { id:"eglenceli",    label:"Eğlenceli",      icon:"🎉", desc:"Hafif ve esprili" },
  { id:"empatik",      label:"Empatik",        icon:"💙", desc:"Anlayışlı, destekleyici" },
  { id:"eleştirel",    label:"Eleştirel",      icon:"⚡", desc:"Sorgulayan, derin" },
  { id:"minimal",      label:"Minimal",        icon:"◾", desc:"Öz ve net" },
  { id:"hikaye",       label:"Hikaye Anlatıcı",icon:"📖", desc:"Anlatı odaklı" },
  { id:"motivasyon",   label:"Motivasyonel",   icon:"🔥", desc:"İlham veren, enerji dolu" },
];

const LANGUAGES = [
  { id:"tr", label:"Türkçe",    flag:"🇹🇷" },
  { id:"en", label:"English",   flag:"🇬🇧" },
  { id:"de", label:"Deutsch",   flag:"🇩🇪" },
  { id:"fr", label:"Français",  flag:"🇫🇷" },
  { id:"es", label:"Español",   flag:"🇪🇸" },
  { id:"ar", label:"العربية",   flag:"🇸🇦" },
  { id:"ja", label:"日本語",     flag:"🇯🇵" },
  { id:"zh", label:"中文",       flag:"🇨🇳" },
];

const OUTPUT_FORMATS = [
  { id:"default",    label:"Varsayılan",        icon:"✦",  desc:"AI'ın en uygun formatı seçmesi" },
  { id:"adimlar",    label:"Adım Adım",          icon:"📋", desc:"Numaralı, sıralı talimatlar" },
  { id:"liste",      label:"Madde Listesi",      icon:"•",  desc:"Bullet point formatı" },
  { id:"tablo",      label:"Tablo",              icon:"⊞",  desc:"Karşılaştırmalı tablo formatı" },
  { id:"essay",      label:"Makale / Essay",     icon:"📄", desc:"Uzun paragraf formatı" },
  { id:"kod",        label:"Kod Blokları",       icon:"</>",desc:"Teknik kod odaklı" },
  { id:"soru_cevap", label:"Soru-Cevap",         icon:"❓", desc:"Q&A formatı" },
  { id:"ozet",       label:"Özet / TL;DR",       icon:"⚡", desc:"Kısa ve öz özetleme" },
  { id:"karsilast",  label:"Karşılaştırma",      icon:"⚖️", desc:"Pros/cons, fark analizi" },
  { id:"slayt",      label:"Slayt Yapısı",       icon:"🎞️", desc:"Başlık + madde formatı" },
  { id:"zihin",      label:"Zihin Haritası",     icon:"🧠", desc:"Hiyerarşik, dallanan yapı" },
  { id:"rapor",      label:"Profesyonel Rapor",  icon:"📊", desc:"Başlık, içerik, sonuç" },
];

const STUDY_OUTPUT_TYPES = [
  { id:"ozet_not",    label:"Ders Notu / Özet",       icon:"📝", color:"#00d4ff",
    desc:"Konunun tüm önemli noktalarını kapsayan yapılandırılmış özet" },
  { id:"sinav_soru",  label:"Sınav Soruları",          icon:"🎯", color:"#ff6b35",
    desc:"Çoktan seçmeli, klasik, doğru/yanlış soru setleri" },
  { id:"slayt",       label:"Slayt İçeriği",           icon:"🖥️", color:"#7c5af6",
    desc:"Sunum için başlık + madde + açıklama yapısı" },
  { id:"tablo_sema",  label:"Tablo / Şema",            icon:"📊", color:"#ffd700",
    desc:"Karşılaştırma, sınıflandırma, süreç tablosu" },
  { id:"zihin_harita",label:"Zihin Haritası",          icon:"🧠", color:"#ff4fc8",
    desc:"Ana konu ve alt dallara göre hiyerarşik yapı" },
  { id:"calisma_plan",label:"Çalışma Planı / Takvim", icon:"📅", color:"#00ff88",
    desc:"Sınava kadar konu bazlı günlük program" },
  { id:"flashcard",   label:"Flash Kartlar",           icon:"🃏", color:"#4fc3f7",
    desc:"Soru-cevap formatında ezberleme kartları" },
  { id:"aciklama",    label:"Konu Açıklaması",         icon:"💡", color:"#fd79a8",
    desc:"Anlaşılır, örnekli konu anlatımı" },
];

const STUDY_AI_TARGETS = [
  { id:"chatgpt",    name:"ChatGPT",    icon:"🤖", color:"#10a37f",
    best:"Soru üretimi, plan, genel anlatım" },
  { id:"claude",     name:"Claude",     icon:"🧠", color:"#cc785c",
    best:"Derin analiz, özet, akademik yazı" },
  { id:"gemini",     name:"Gemini",     icon:"✨", color:"#4285f4",
    best:"Multimodal, tablo, şema" },
  { id:"perplexity", name:"Perplexity", icon:"🔍", color:"#20b2aa",
    best:"Güncel kaynak, araştırma" },
  { id:"midjourney", name:"Midjourney", icon:"🎨", color:"#ff6b35",
    best:"Görsel şema, infografik" },
];

const STUDY_LEVELS = [
  { id:"lise",      label:"Lise" },
  { id:"on_lisans", label:"Ön Lisans" },
  { id:"lisans",    label:"Lisans" },
  { id:"yuksek",    label:"Yüksek Lisans" },
  { id:"doktora",   label:"Doktora" },
];

const STUDY_EXAM_TYPES = [
  { id:"vize",      label:"Vize",        icon:"📝" },
  { id:"final",     label:"Final",       icon:"🎓" },
  { id:"buton",     label:"Bütünleme",   icon:"🔄" },
  { id:"quiz",      label:"Quiz / Kısa", icon:"⚡" },
  { id:"odev",      label:"Ödev",        icon:"📋" },
  { id:"proje",     label:"Proje",       icon:"💡" },
];

const VISUAL_STYLES   = ["Photorealistic","Cinematic","Anime","Oil Painting","Watercolor","Digital Art","Sketch","3D Render","Pixel Art","Concept Art","Impressionist","Minimalist"];
const VISUAL_MOODS    = ["Dramatic","Peaceful","Mysterious","Energetic","Melancholic","Epic","Whimsical","Dark","Bright","Nostalgic"];
const VISUAL_LIGHTING = ["Golden Hour","Neon Lights","Studio Light","Candlelight","Moonlight","Sunrise","Dramatic Shadows","Soft Diffuse","Backlit","Cinematic"];
const VISUAL_CAMERAS  = ["Close-up","Wide Shot","Bird's Eye","Low Angle","Portrait","Panoramic","Macro","Drone View"];
const VISUAL_COLORS   = ["Vibrant","Monochrome","Pastel","Dark Tones","Warm","Cool","Neon","Earth Tones","Black & White","Duotone"];
const VISUAL_ARTISTS  = ["Greg Rutkowski","Artgerm","WLOP","Studio Ghibli","Makoto Shinkai","Pixar","Zdzisław Beksiński","Simon Stålenhag","Craig Mullins","Monet"];

const LIBRARY_TEMPLATES = [
  { id:1,  category:"Kod",       ai:"claude",     title:"Senior Geliştirici", icon:"💻", text:"Deneyimli bir backend geliştirici gibi düşünerek bu problemi çöz", useCase:"kod",       tone:"teknik",      lang:"tr" },
  { id:2,  category:"Kod",       ai:"chatgpt",    title:"Kod Review",         icon:"🔍", text:"Bu kodu incele, iyileştirme öner ve açıkla",                     useCase:"kod",       tone:"teknik",      lang:"tr" },
  { id:3,  category:"Görsel",    ai:"midjourney", title:"Epic Karakter",      icon:"🧙", text:"fantasy warrior character in epic battle",                       useCase:"gorsel",    tone:"yaratici",    lang:"en" },
  { id:4,  category:"Görsel",    ai:"dalle",      title:"Ürün Fotoğrafı",     icon:"📦", text:"professional product photography white background",              useCase:"gorsel",    tone:"profesyonel", lang:"en" },
  { id:5,  category:"Araştırma", ai:"perplexity", title:"Akademik Özet",      icon:"📚", text:"Bu konuyu akademik kaynaklara dayanarak analiz et",              useCase:"arastirma", tone:"akademik",    lang:"tr" },
  { id:6,  category:"Yazı",      ai:"chatgpt",    title:"Blog Yazısı",        icon:"✍️", text:"SEO uyumlu, ilgi çekici blog yazısı yaz",                       useCase:"yazi",      tone:"samimi",      lang:"tr" },
  { id:7,  category:"Pazarlama", ai:"chatgpt",    title:"Reklam Metni",       icon:"📣", text:"Dikkat çeken ve dönüşüm odaklı reklam metni oluştur",            useCase:"pazarlama", tone:"yaratici",    lang:"tr" },
  { id:8,  category:"Analiz",    ai:"gemini",     title:"Veri Yorumlama",     icon:"📊", text:"Bu verileri analiz et, trendleri ve çıkarımları açıkla",         useCase:"analiz",    tone:"profesyonel", lang:"tr" },
  { id:9,  category:"Eğitim",    ai:"claude",     title:"Ders Anlatımı",      icon:"🎓", text:"Bu konuyu başlangıç seviyesinde, örneklerle açıkla",             useCase:"egitim",    tone:"samimi",      lang:"tr" },
  { id:10, category:"İş",        ai:"chatgpt",    title:"İş Planı",           icon:"💼", text:"Kapsamlı ve uygulanabilir bir iş planı hazırla",                 useCase:"is",        tone:"profesyonel", lang:"tr" },
];

// ─── HELPERS ────────────────────────────────────────────────────────────────

function TypingEffect({ text, speed = 13 }) {
  const [shown, setShown] = useState("");
  const [done,  setDone]  = useState(false);
  useEffect(() => {
    setShown(""); setDone(false);
    if (!text) return;
    let i = 0;
    const iv = setInterval(() => {
      if (i < text.length) { setShown(text.slice(0, i+1)); i++; }
      else { setDone(true); clearInterval(iv); }
    }, speed);
    return () => clearInterval(iv);
  }, [text]);
  return <span>{shown}{!done && text && <span style={{color:"#7c5af6",animation:"blink .7s infinite"}}>|</span>}</span>;
}

function ScoreRing({ score, label, color }) {
  const r = 26, circ = 2*Math.PI*r;
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
      <svg width={68} height={68} viewBox="0 0 68 68">
        <circle cx={34} cy={34} r={r} fill="none" stroke="rgba(255,255,255,.06)" strokeWidth={7}/>
        <circle cx={34} cy={34} r={r} fill="none" stroke={color} strokeWidth={7}
          strokeDasharray={circ} strokeDashoffset={circ-(score/100)*circ}
          strokeLinecap="round" transform="rotate(-90 34 34)"
          style={{transition:"stroke-dashoffset 1s ease"}}/>
        <text x={34} y={39} textAnchor="middle" fill={color} fontSize={13} fontWeight={800} fontFamily="Syne,sans-serif">{score}</text>
      </svg>
      <span style={{fontSize:10,color:"rgba(240,240,248,.5)",fontWeight:700,letterSpacing:.5}}>{label}</span>
    </div>
  );
}

// ─── CSS ────────────────────────────────────────────────────────────────────

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;600;700;800&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg:#06060a;--s1:#0d0d14;--s2:#12121c;--s3:#16161f;
  --b:rgba(255,255,255,.07);--b2:rgba(255,255,255,.13);
  --t:rgb(240,240,248);--m:rgba(240,240,248,.44);
  --a:#7c5af6;--a2:#00d4ff;--a3:#ff6b35;--a4:#00ff88;
}
body{background:var(--bg);font-family:'Syne',sans-serif;color:var(--t)}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
@keyframes shimmer{0%{transform:translateX(-100%)}100%{transform:translateX(100%)}}
@keyframes fadeIn{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.8)}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
@keyframes glow{0%,100%{box-shadow:0 0 20px rgba(124,90,246,.2)}50%{box-shadow:0 0 40px rgba(124,90,246,.4)}}

.app{min-height:100vh;background:var(--bg);overflow-x:hidden;position:relative}
.grid-bg{position:fixed;inset:0;background-image:linear-gradient(rgba(124,90,246,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(124,90,246,.04) 1px,transparent 1px);background-size:48px 48px;pointer-events:none;z-index:0}
.orb{position:fixed;border-radius:50%;filter:blur(140px);pointer-events:none;z-index:0}
.o1{width:600px;height:600px;background:rgba(124,90,246,.1);top:-200px;left:-150px}
.o2{width:400px;height:400px;background:rgba(0,212,255,.07);bottom:0;right:-100px}
.o3{width:280px;height:280px;background:rgba(255,107,53,.06);top:50%;left:50%;transform:translate(-50%,-50%)}
.wrap{max-width:1280px;margin:0 auto;padding:0 24px;position:relative;z-index:1}

/* HEADER */
.hdr{display:flex;align-items:center;justify-content:space-between;padding:22px 0 18px;border-bottom:1px solid var(--b)}
.logo{display:flex;align-items:center;gap:10px}
.logo-ic{width:37px;height:37px;background:linear-gradient(135deg,var(--a),var(--a2));border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:18px}
.logo-tx{font-size:20px;font-weight:800;letter-spacing:-.5px}
.logo-tx span{color:var(--a)}
.hdr-b{background:rgba(124,90,246,.15);border:1px solid rgba(124,90,246,.3);color:var(--a);padding:4px 11px;border-radius:100px;font-size:10px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase}

/* NAV */
.nav{display:flex;gap:1px;padding:14px 0 0;border-bottom:1px solid var(--b);margin-bottom:26px;overflow-x:auto}
.nav::-webkit-scrollbar{display:none}
.nb{display:flex;align-items:center;gap:6px;padding:9px 17px;background:transparent;border:none;color:var(--m);font-family:'Syne',sans-serif;font-size:12px;font-weight:700;cursor:pointer;border-bottom:2px solid transparent;margin-bottom:-1px;white-space:nowrap;transition:all .2s;letter-spacing:.2px}
.nb.on{color:var(--t);border-bottom-color:var(--a)}
.nb:hover:not(.on){color:rgba(240,240,248,.7)}
.nb .badge{background:var(--a);color:#fff;border-radius:100px;font-size:8px;padding:1px 5px;font-weight:900}
.nb .badge-green{background:#00ff88;color:#06060a}
.nb .badge-orange{background:var(--a3);color:#fff}

/* SECTION */
.sec{background:var(--s1);border:1px solid var(--b);border-radius:18px;padding:20px}
.stl{font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--m);margin-bottom:13px;display:flex;align-items:center;gap:7px}
.stl::after{content:'';flex:1;height:1px;background:var(--b)}

/* GRID */
.g2{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-bottom:18px}
@media(max-width:820px){.g2{grid-template-columns:1fr}}

/* AI CARDS */
.ai-g{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
@media(max-width:480px){.ai-g{grid-template-columns:repeat(2,1fr)}}
.aic{padding:10px 7px;background:var(--s2);border:2px solid var(--b);border-radius:12px;cursor:pointer;text-align:center;transition:all .2s}
.aic:hover{border-color:rgba(124,90,246,.4);transform:translateY(-1px)}
.aic.on{border-color:var(--a);background:rgba(124,90,246,.1);box-shadow:0 0 16px rgba(124,90,246,.2)}
.aic .i{font-size:19px;margin-bottom:3px}
.aic .n{font-size:10px;font-weight:700}
.aic .bv{font-size:9px;color:var(--m);font-family:'Space Mono',monospace}

/* UC CARDS */
.uc-g{display:grid;grid-template-columns:repeat(2,1fr);gap:6px}
.ucc{display:flex;align-items:center;gap:7px;padding:8px 10px;background:var(--s2);border:2px solid var(--b);border-radius:10px;cursor:pointer;transition:all .2s}
.ucc:hover{border-color:rgba(255,255,255,.14)}
.ucc.on{border-color:var(--uc);background:rgba(255,255,255,.03)}
.ucc-lb{font-size:11px;font-weight:700}

/* TONE GRID */
.tone-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:6px}
.tone-c{padding:9px 11px;background:var(--s2);border:2px solid var(--b);border-radius:10px;cursor:pointer;transition:all .2s}
.tone-c:hover{border-color:rgba(255,255,255,.15)}
.tone-c.on{border-color:var(--a);background:rgba(124,90,246,.1)}
.tone-top{display:flex;align-items:center;gap:6px;margin-bottom:2px}
.tone-icon{font-size:14px}
.tone-lb{font-size:11px;font-weight:800}
.tone-ds{font-size:9px;color:var(--m)}

/* FORMAT GRID */
.fmt-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:6px}
.fmt-c{padding:9px 11px;background:var(--s2);border:2px solid var(--b);border-radius:10px;cursor:pointer;transition:all .2s}
.fmt-c:hover{border-color:rgba(255,255,255,.15)}
.fmt-c.on{border-color:var(--a2);background:rgba(0,212,255,.07)}
.fmt-top{display:flex;align-items:center;gap:6px;margin-bottom:2px}
.fmt-icon{font-size:12px;font-weight:800;font-family:'Space Mono',monospace;color:var(--a2);min-width:20px}
.fmt-lb{font-size:11px;font-weight:800}
.fmt-ds{font-size:9px;color:var(--m)}

/* SELECT / TEXTAREA */
.sel-r{display:flex;gap:8px;flex-wrap:wrap}
.sg{flex:1;min-width:100px}
.sg label{display:block;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:var(--m);margin-bottom:5px}
select,input{background:var(--s2);border:1px solid var(--b);border-radius:9px;color:var(--t);font-family:'Syne',sans-serif;font-size:13px;padding:8px 11px;outline:none;transition:border-color .2s}
select{width:100%;appearance:none;cursor:pointer}
select:focus,input:focus{border-color:var(--a)}
input{width:100%}
.pta{width:100%;min-height:110px;background:var(--s2);border:2px solid var(--b);border-radius:12px;color:var(--t);font-family:'Space Mono',monospace;font-size:13px;line-height:1.7;padding:14px;resize:vertical;outline:none;transition:border-color .2s}
.pta:focus{border-color:var(--a)}
.pta::placeholder{color:var(--m)}

/* STR */
.str-r{display:flex;justify-content:space-between;align-items:center;margin-top:7px}
.dots{display:flex;gap:3px}
.dot{width:21px;height:4px;border-radius:2px;background:var(--b);transition:background .3s}
.cc{font-size:11px;color:var(--m);font-family:'Space Mono',monospace}

/* BUTTONS */
.btn{width:100%;padding:14px;background:linear-gradient(135deg,var(--a),#5b3fd4);border:none;border-radius:12px;color:#fff;font-family:'Syne',sans-serif;font-size:14px;font-weight:800;cursor:pointer;transition:all .2s;letter-spacing:.3px;position:relative;overflow:hidden;margin-top:13px}
.btn:hover:not(:disabled){transform:translateY(-1px);box-shadow:0 8px 26px rgba(124,90,246,.4)}
.btn:disabled{opacity:.45;cursor:not-allowed}
.btn.loading::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.1),transparent);animation:shimmer 1.1s infinite}
.btn-study{background:linear-gradient(135deg,#7c3aed,#1e40af)}
.btn-study:hover:not(:disabled){box-shadow:0 8px 26px rgba(124,58,237,.5)}
.bsm{padding:5px 12px;background:var(--s2);border:1px solid var(--b);border-radius:8px;color:var(--t);font-family:'Syne',sans-serif;font-size:11px;font-weight:700;cursor:pointer;transition:all .2s;white-space:nowrap}
.bsm:hover{border-color:var(--a);color:var(--a)}
.bsm.ok{border-color:var(--a4);color:var(--a4)}
.bsm.danger{border-color:#ff4757;color:#ff4757}

/* OUTPUT */
.out{font-family:'Space Mono',monospace;font-size:12px;line-height:1.85;color:var(--t);background:var(--s2);border:1px solid var(--b);border-radius:12px;padding:16px;min-height:80px;white-space:pre-wrap;word-break:break-word}
.oh{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;flex-wrap:wrap;gap:8px}
.ot{display:flex;align-items:center;gap:7px;font-weight:700;font-size:13px}
.ld{width:8px;height:8px;background:var(--a4);border-radius:50%;animation:pulse 1.4s infinite}
.oact{display:flex;gap:6px;flex-wrap:wrap}

/* STUDY CARDS */
.sot-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:9px}
.sot-c{padding:14px;background:var(--s2);border:2px solid var(--b);border-radius:13px;cursor:pointer;transition:all .2s}
.sot-c:hover{transform:translateY(-2px);border-color:rgba(255,255,255,.14)}
.sot-c.on{border-color:var(--soc);background:rgba(255,255,255,.04);box-shadow:0 0 18px rgba(0,0,0,.3)}
.sot-ic{font-size:24px;margin-bottom:7px}
.sot-lb{font-size:12px;font-weight:800;margin-bottom:3px}
.sot-ds{font-size:10px;color:var(--m);line-height:1.5}

/* STUDY AI TARGETS */
.sat-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px}
.sat-c{padding:11px;background:var(--s2);border:2px solid var(--b);border-radius:12px;cursor:pointer;transition:all .2s;text-align:center}
.sat-c:hover{border-color:rgba(255,255,255,.15);transform:translateY(-1px)}
.sat-c.on{border-color:var(--sac);background:rgba(255,255,255,.04)}
.sat-ic{font-size:20px;margin-bottom:5px}
.sat-nm{font-size:11px;font-weight:800;margin-bottom:3px}
.sat-bs{font-size:9px;color:var(--m);line-height:1.4}

/* MULTI PROMPT OUTPUT */
.mp-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:14px;margin-bottom:20px}
.mp-c{background:var(--s1);border:1px solid var(--b);border-radius:15px;padding:16px;animation:fadeIn .35s ease}
.mp-h{display:flex;align-items:center;gap:8px;margin-bottom:11px}
.mp-badge{font-size:11px;font-weight:800;padding:3px 10px;border-radius:100px}
.mp-out{font-family:'Space Mono',monospace;font-size:11px;line-height:1.8;color:var(--t);white-space:pre-wrap;word-break:break-word}
.spinner{width:15px;height:15px;border:2px solid var(--b2);border-top-color:var(--a);border-radius:50%;animation:spin .8s linear infinite}

/* SCORE */
.sc-g{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:14px}
@media(max-width:560px){.sc-g{grid-template-columns:repeat(2,1fr)}}
.sf{background:var(--s2);border:1px solid var(--b);border-radius:12px;padding:14px}
.si{display:flex;align-items:flex-start;gap:9px;padding:7px 0;border-bottom:1px solid var(--b)}
.si:last-child{border-bottom:none}
.sd{width:6px;height:6px;border-radius:50%;flex-shrink:0;margin-top:5px}

/* COMPARE */
.cmp-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:14px}
.cmp-c{background:var(--s1);border:1px solid var(--b);border-radius:15px;padding:16px;animation:fadeIn .4s ease}
.cmp-h{display:flex;align-items:center;gap:7px;margin-bottom:11px}

/* LIBRARY */
.lib-cats{display:flex;gap:5px;flex-wrap:wrap;margin-bottom:16px}
.lcb{padding:5px 12px;background:var(--s2);border:1px solid var(--b);border-radius:100px;color:var(--m);font-size:11px;font-weight:700;cursor:pointer;transition:all .2s}
.lcb.on{background:rgba(124,90,246,.15);border-color:var(--a);color:var(--a)}
.lib-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px}
.lib-c{background:var(--s2);border:2px solid var(--b);border-radius:13px;padding:14px;cursor:pointer;transition:all .2s;animation:fadeIn .3s ease}
.lib-c:hover{border-color:rgba(124,90,246,.4);transform:translateY(-2px);box-shadow:0 8px 22px rgba(0,0,0,.3)}
.lib-c.fav{border-color:rgba(255,215,0,.25)}

/* VISUAL BUILDER */
.vb-s{margin-bottom:16px}
.vb-t{font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:var(--m);margin-bottom:8px;display:flex;align-items:center;gap:6px}
.chips{display:flex;flex-wrap:wrap;gap:5px}
.chip{padding:4px 10px;background:var(--s2);border:1px solid var(--b);border-radius:100px;font-size:11px;font-weight:600;cursor:pointer;transition:all .2s;color:var(--m)}
.chip:hover{border-color:rgba(255,255,255,.2);color:var(--t)}
.cv  {background:rgba(124,90,246,.15);border-color:var(--a);color:var(--a)}
.co  {background:rgba(255,107,53,.15);border-color:var(--a3);color:var(--a3)}
.cc2 {background:rgba(0,212,255,.12);border-color:var(--a2);color:var(--a2)}
.cg  {background:rgba(255,215,0,.1);border-color:#ffd700;color:#ffd700}
.cp  {background:rgba(255,79,200,.1);border-color:#ff4fc8;color:#ff4fc8}
.cgr {background:rgba(0,255,136,.1);border-color:var(--a4);color:var(--a4)}

/* MISC */
.empty{text-align:center;padding:36px;color:var(--m)}
.ei{font-size:36px;margin-bottom:10px;animation:float 3s ease-in-out infinite}
.err{background:rgba(255,71,87,.1);border:1px solid rgba(255,71,87,.3);color:#ff4757;border-radius:10px;padding:10px 14px;font-size:12px;margin-bottom:12px}
.hist-c{background:var(--s2);border:1px solid var(--b);border-radius:12px;padding:12px;cursor:pointer;transition:border-color .2s;animation:fadeIn .3s ease}
.hist-c:hover{border-color:rgba(124,90,246,.3)}
.tag{font-size:10px;font-weight:700;padding:2px 7px;border-radius:5px;background:rgba(124,90,246,.15);color:var(--a)}
.tag2{background:rgba(0,212,255,.1);color:var(--a2)}
.tagp{background:rgba(124,58,237,.15);color:#a78bfa}
.ai-inf{background:var(--s2);border:1px solid var(--b);border-radius:10px;padding:9px 13px;display:flex;align-items:center;gap:8px;margin-bottom:13px}
.pills{display:flex;gap:4px;flex-wrap:wrap}
.pill{font-size:9px;padding:2px 6px;border-radius:100px;background:rgba(255,255,255,.07);color:var(--m);font-weight:600}
.divider{height:1px;background:var(--b);margin:16px 0}
.info-box{background:rgba(124,90,246,.07);border:1px solid rgba(124,90,246,.2);border-radius:11px;padding:12px 15px;font-size:12px;color:rgba(240,240,248,.7);line-height:1.6;margin-bottom:14px}
`;

// ─── COMPONENT ───────────────────────────────────────────────────────────────

export default function App() {
  // Generator
  const [selAI,   setSelAI]   = useState(null);
  const [selUC,   setSelUC]   = useState(null);
  const [selTone, setSelTone] = useState("profesyonel");
  const [selLang, setSelLang] = useState("tr");
  const [selFmt,  setSelFmt]  = useState("default");
  const [raw,     setRaw]     = useState("");
  const [enh,     setEnh]     = useState("");
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");
  const [copied,  setCopied]  = useState(false);
  const [history, setHistory] = useState([]);

  // Score
  const [scoreData, setScoreData] = useState(null);
  const [scoreLoad, setScoreLoad] = useState(false);

  // Compare
  const [cmpAIs,    setCmpAIs]    = useState(["chatgpt","claude","gemini"]);
  const [cmpRes,    setCmpRes]    = useState({});
  const [cmpLoad,   setCmpLoad]   = useState({});

  // Library
  const [libCat, setLibCat] = useState("Tümü");
  const [favs,   setFavs]   = useState([]);

  // Visual
  const [vbStyle,   setVbStyle]   = useState([]);
  const [vbMood,    setVbMood]    = useState([]);
  const [vbLight,   setVbLight]   = useState([]);
  const [vbCamera,  setVbCamera]  = useState([]);
  const [vbColor,   setVbColor]   = useState([]);
  const [vbArtist,  setVbArtist]  = useState([]);
  const [vbSubject, setVbSubject] = useState("");
  const [vbTarget,  setVbTarget]  = useState("midjourney");

  // Study
  const [studyTopic,    setStudyTopic]    = useState("");
  const [studyContent,  setStudyContent]  = useState("");
  const [studyLevel,    setStudyLevel]    = useState("lisans");
  const [studyExam,     setStudyExam]     = useState("vize");
  const [studyOutputs,  setStudyOutputs]  = useState(["ozet_not"]);
  const [studyAIs,      setStudyAIs]      = useState(["chatgpt","claude"]);
  const [studyLang,     setStudyLang]     = useState("tr");
  const [studyDifficulty, setStudyDifficulty] = useState("orta");
  const [studyResults,  setStudyResults]  = useState([]);
  const [studyLoading,  setStudyLoading]  = useState({});
  const [studyCopied,   setStudyCopied]   = useState(null);

  const [tab, setTab] = useState("generator");

  const currentAI = AI_MODELS.find(m => m.id === selAI);

  // ── Build general system prompt ──
  const buildSys = (aiId, ucId, tone, lang, fmt, prompt) => {
    const ai = AI_MODELS.find(m => m.id === aiId);
    const uc = USE_CASES.find(u => u.id === ucId);
    const tn = TONES.find(t => t.id === tone);
    const ln = LANGUAGES.find(l => l.id === lang);
    const fm = OUTPUT_FORMATS.find(f => f.id === fmt);
    return `Sen dünyanın en iyi prompt mühendisisin. Ham promptu güçlendirerek mükemmel hale getir.

HEDEF AI: ${ai ? `${ai.name} (${ai.company}, ${ai.badge})` : "Genel"}
AMAÇ: ${uc ? uc.label : "Genel"}
TON: ${tn?.label || "Profesyonel"} — ${tn?.desc || ""}
DİL: ${ln?.label || "Türkçe"}
FORMAT: ${fm?.label || "Varsayılan"} — ${fm?.desc || ""}

KURALLAR:
1. ${(aiId === "midjourney"||aiId === "dalle") ? "Görsel AI için: stil, ışık, renk, kamera açısı, sanatçı referansı ve kalite parametreleri (--ar 16:9 --v 6 --style raw) ekle" : "Bağlam, hedef kitle ve spesifik kısıtlamalar ekle"}
2. ${ln?.id === "tr" ? "Türkçe yanıt ver" : ln?.label + " dilinde yanıt ver"}
3. SADECE güçlendirilmiş promptu yaz — açıklama, başlık, yorum yapma
4. ${fmt === "adimlar" ? "Adım adım düşünmesini iste" : fmt === "tablo" ? "Tablo formatında çıktı istemesini sağla" : fmt === "slayt" ? "Slayt başlık+madde yapısında çıktı ver" : fmt === "zihin" ? "Zihin haritası formatında çıktı iste" : fmt === "ozet" ? "Kısa ve öz TL;DR formatında iste" : ""}
5. 3-6 cümle uzunluğunda olsun. Belirsizlikleri gider, örnekler ver.

Ham prompt: "${prompt}"

Güçlendirilmiş prompt:`;
  };

  // ── Build STUDY prompt for specific output type + AI ──
  const buildStudyPrompt = (outputTypeId, aiId) => {
    const ai  = AI_MODELS.find(m => m.id === aiId);
    const ot  = STUDY_OUTPUT_TYPES.find(o => o.id === outputTypeId);
    const lvl = STUDY_LEVELS.find(l => l.id === studyLevel);
    const ex  = STUDY_EXAM_TYPES.find(e => e.id === studyExam);
    const isVisual = aiId === "midjourney";

    if (isVisual) {
      return `Sen bir eğitim görseli uzmanısın. Aşağıdaki ders konusu için Midjourney'de kullanılabilecek eğitici, sade ve anlaşılır bir infografik / görsel şema promptu yaz.

Ders Konusu: ${studyTopic}
${studyContent ? `Kapsam: ${studyContent}` : ""}
Seviye: ${lvl?.label || "Lisans"}

Midjourney prompt kuralları:
- Eğitici infografik tarzında, temiz ve profesyonel görsel
- Metin okunabilirliği yüksek olsun (clean typography)
- --ar 16:9 --v 6 --style raw parametrelerini ekle
- İngilizce yaz

Sadece Midjourney promptunu yaz:`;
    }

    const outputGuide = {
      ozet_not: `Profesyonel, yapılandırılmış bir ders notu / özet hazırlama promptu oluştur. Prompt şunları içermeli: ana başlıklar, alt başlıklar, tanımlar, önemli kavramlar, örnekler ve hatırlatıcı notlar. Markdown başlık formatı kullansın.`,
      sinav_soru: `Çoktan seçmeli (5 şıklı, cevap anahtarlı), klasik açık uçlu ve doğru/yanlış sorularından oluşan kapsamlı sınav soruları hazırlama promptu oluştur. Zorluk: ${studyDifficulty}. Her soru tipinden en az 5 soru olsun. Cevaplar ve açıklamalar da bulunsun.`,
      slayt: `PowerPoint/sunum için slayt içeriği hazırlama promptu oluştur. Her slayt: başlık, 4-6 madde nokta, kısa açıklama notları içersin. En az 10 slayt olsun. Görsel öneri de eklesin (hangi slaytta ne tür görsel kullanılabilir).`,
      tablo_sema: `Konuyu karşılaştırmalı tablolar, sınıflandırma şemaları ve süreç diyagramları şeklinde görselleştiren içerik hazırlama promptu oluştur. Markdown tablo formatı kullansın. Renk kodlaması ve simge önerileri de eklesin.`,
      zihin_harita: `Ana konudan alt dallara yayılan, hiyerarşik zihin haritası içeriği oluşturma promptu yaz. Ana dal → Alt dal → Yaprak node yapısında, her kavram kısa ve belirgin olsun. Bağlantılar ve ilişkiler de belirtilsin.`,
      calisma_plan: `${studyExam === "vize" ? "Vize" : studyExam === "final" ? "Final" : "Sınav"} için günlük, konu bazlı çalışma takvimi ve plan hazırlama promptu oluştur. Her gün için hangi konunun ne kadar süre çalışılacağı, tekrar planı ve dinlenme araları da olsun.`,
      flashcard: `Konuyu ezberlemeye ve hızlı tekrara yönelik flash kart (ön yüz: soru/kavram, arka yüz: cevap/açıklama) seti hazırlama promptu oluştur. En az 20 kart olsun. Anki veya quizlet formatına uygun.`,
      aciklama: `Konuyu sıfırdan, adım adım, gerçek hayat örnekleriyle, sade bir dille açıklayan kapsamlı konu anlatımı hazırlama promptu oluştur. Analojiler, grafiksel açıklamalar ve "önemli not" kutuları içersin.`,
    };

    return `Sen bir üniversite eğitimi uzmanı ve akademik içerik tasarımcısısın. Aşağıdaki bilgilere göre ${ai?.name} için optimize edilmiş, öğrencinin yüksek not almasını sağlayacak bir akademik çalışma promptu yaz.

Ders / Konu: ${studyTopic}
${studyContent ? `İçerik / Notlar: ${studyContent}` : ""}
Eğitim Seviyesi: ${lvl?.label || "Lisans"}
Sınav Türü: ${ex?.label || "Vize"}
Çıktı Türü: ${ot?.label}
Hedef AI: ${ai?.name} (${ai?.company})
Dil: ${studyLang === "tr" ? "Türkçe" : "İngilizce"}
Zorluk: ${studyDifficulty === "kolay" ? "Temel seviye, net tanımlar" : studyDifficulty === "orta" ? "Orta seviye, analitik sorular" : "İleri seviye, derinlemesine analiz"}

GÖREV: ${outputGuide[outputTypeId] || "Akademik içerik hazırlama promptu yaz."}

Özel talimatlar:
- ${ai?.id === "claude" ? "Claude'un uzun, yapılandırılmış yanıtlar verebileceğini kullan. XML/Markdown başlık formatı iste." : ""}
- ${ai?.id === "chatgpt" ? "ChatGPT'nin konuşma tarzından yararlan. Soru-cevap diyalog formatını kullanabilirsin." : ""}
- ${ai?.id === "gemini" ? "Gemini'nin multimodal kapasitesini kullan. Tablo ve görsel öneriler iste." : ""}
- ${ai?.id === "perplexity" ? "Perplexity'nin web kaynaklarına erişimini kullan. Güncel kaynak ve referans iste." : ""}
- Prompt öğrencinin direkt kullanabileceği, copy-paste hazır olsun
- SADECE promptu yaz, açıklama veya başlık ekleme

Akademik prompt:`;
  };

  // ── Enhance ──
  const enhance = async () => {
    if (!raw.trim()) return;
    setLoading(true); setError(""); setEnh("");
    try {
      const res  = await fetch("https://api.anthropic.com/v1/messages", { method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ model:"claude-sonnet-4-20250514", max_tokens:1000,
          messages:[{ role:"user", content:buildSys(selAI, selUC, selTone, selLang, selFmt, raw) }] }) });
      const data = await res.json();
      const r = data.content?.[0]?.text || "";
      if (!r) throw new Error();
      setEnh(r);
      setHistory(p => [{ id:Date.now(), raw, enhanced:r, ai:selAI, useCase:selUC, tone:selTone, lang:selLang, time:new Date().toLocaleTimeString("tr-TR") }, ...p.slice(0,9)]);
    } catch { setError("Bir hata oluştu. Lütfen tekrar deneyin."); }
    finally { setLoading(false); }
  };

  // ── Score ──
  const doScore = async (txt) => {
    if (!txt) return;
    setScoreLoad(true); setScoreData(null);
    try {
      const sys = `Prompt kalite uzmanısın. Sadece JSON döndür, başka hiçbir şey yazma:
{"clarity":<0-100>,"specificity":<0-100>,"context":<0-100>,"effectiveness":<0-100>,"overall":<0-100>,"feedback":[{"type":"strength","text":"..."},{"type":"weakness","text":"..."},{"type":"tip","text":"..."}],"summary":"..."}

Prompt: "${txt}"`;
      const res  = await fetch("https://api.anthropic.com/v1/messages", { method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ model:"claude-sonnet-4-20250514", max_tokens:500, messages:[{role:"user",content:sys}] }) });
      const data = await res.json();
      const clean = (data.content?.[0]?.text||"{}").replace(/```json|```/g,"").trim();
      setScoreData(JSON.parse(clean));
    } catch { setScoreData(null); }
    finally { setScoreLoad(false); }
  };

  // ── Compare ──
  const runCompare = async () => {
    if (!raw.trim()) return;
    const list = cmpAIs.filter(Boolean);
    const nl = {}; list.forEach(a => nl[a]=true);
    setCmpLoad(nl); setCmpRes({});
    await Promise.all(list.map(async aiId => {
      try {
        const res  = await fetch("https://api.anthropic.com/v1/messages", { method:"POST", headers:{"Content-Type":"application/json"},
          body: JSON.stringify({ model:"claude-sonnet-4-20250514", max_tokens:800, messages:[{role:"user",content:buildSys(aiId,selUC,selTone,selLang,selFmt,raw)}] }) });
        const data = await res.json();
        setCmpRes(p => ({ ...p, [aiId]: data.content?.[0]?.text||"" }));
      } catch { setCmpRes(p => ({ ...p, [aiId]: "Hata." })); }
      finally { setCmpLoad(p => ({ ...p, [aiId]:false })); }
    }));
  };

  // ── Study Generate ──
  const runStudy = async () => {
    if (!studyTopic.trim()) return;
    if (!studyOutputs.length || !studyAIs.length) return;
    const tasks = [];
    studyOutputs.forEach(ot => studyAIs.forEach(ai => tasks.push({ ot, ai, key:`${ot}_${ai}` })));
    const nl = {}; tasks.forEach(t => nl[t.key]=true);
    setStudyLoading(nl); setStudyResults([]);
    await Promise.all(tasks.map(async ({ ot, ai, key }) => {
      try {
        const prompt = buildStudyPrompt(ot, ai);
        const res  = await fetch("https://api.anthropic.com/v1/messages", { method:"POST", headers:{"Content-Type":"application/json"},
          body: JSON.stringify({ model:"claude-sonnet-4-20250514", max_tokens:900, messages:[{role:"user",content:prompt}] }) });
        const data = await res.json();
        const result = data.content?.[0]?.text || "";
        setStudyResults(p => [...p, { key, ot, ai, result }]);
      } catch { setStudyResults(p => [...p, { key, ot, ai, result:"Hata oluştu." }]); }
      finally { setStudyLoading(p => ({ ...p, [key]:false })); }
    }));
  };

  const copy = async (txt, id = "main") => {
    await navigator.clipboard.writeText(txt);
    if (id === "main") { setCopied(true); setTimeout(()=>setCopied(false),2000); }
    else { setStudyCopied(id); setTimeout(()=>setStudyCopied(null),2000); }
  };

  const chip = (v, arr, set, max=3) => arr.includes(v) ? set(arr.filter(x=>x!==v)) : arr.length < max && set([...arr, v]);
  const cc = (v,arr,cls="cv") => arr.includes(v) ? `chip ${cls}` : "chip";
  const toggleStudyOutput = (id) => setStudyOutputs(p => p.includes(id) ? p.filter(x=>x!==id) : [...p, id]);
  const toggleStudyAI    = (id) => setStudyAIs(p => p.includes(id) ? p.filter(x=>x!==id) : [...p, id]);

  const libCats = ["Tümü", ...new Set(LIBRARY_TEMPLATES.map(t=>t.category))];
  const filtLib = libCat==="Tümü" ? LIBRARY_TEMPLATES : LIBRARY_TEMPLATES.filter(t=>t.category===libCat);

  const strC = ["","#ff4757","#ff6b35","#ffd700","#00d4ff","#00ff88"];
  const strL = ["","Zayıf","Orta","İyi","Güçlü","Mükemmel"];
  const charN = raw.length;
  let str=0; if(charN>10)str++; if(charN>30)str++; if(selAI)str++; if(selUC)str++; if(charN>80)str++;

  const vbPrompt = () => {
    const p=[];
    if(vbSubject)p.push(vbSubject);
    if(vbStyle.length)p.push(vbStyle.join(", "));
    if(vbMood.length)p.push(vbMood.join(", ")+" mood");
    if(vbLight.length)p.push(vbLight.join(", ")+" lighting");
    if(vbCamera.length)p.push(vbCamera.join(", "));
    if(vbColor.length)p.push(vbColor.join(", ")+" colors");
    if(vbArtist.length)p.push("by "+vbArtist.join(", "));
    if(vbTarget==="midjourney")p.push("--ar 16:9 --v 6 --style raw --q 2");
    else if(vbTarget==="dalle")p.push("high quality, detailed, 4K");
    return p.join(", ");
  };

  const TABS = [
    { id:"generator", label:"⚡ Oluşturucu" },
    { id:"study",     label:"🎓 Ders Asistanı", badge:"YENİ", badgeCls:"badge-green" },
    { id:"compare",   label:"🔄 Karşılaştır" },
    { id:"score",     label:"🧪 Analiz" },
    { id:"visual",    label:"🎨 Görsel Builder" },
    { id:"library",   label:"📚 Kütüphane" },
    { id:"history",   label:"📋 Geçmiş" },
  ];

  const studyTasksDone  = studyResults.length;
  const studyTasksTotal = studyOutputs.length * studyAIs.length;
  const studyBusy = Object.values(studyLoading).some(Boolean);

  return (
    <div className="app">
      <style>{CSS}</style>
      <div className="grid-bg"/>
      <div className="orb o1"/><div className="orb o2"/><div className="orb o3"/>
      <div className="wrap">

        {/* HEADER */}
        <div className="hdr">
          <div className="logo">
            <div className="logo-ic">⚡</div>
            <div className="logo-tx">Prompt<span>Forge</span></div>
          </div>
          <div className="hdr-b">v3.0 Pro</div>
        </div>

        {/* NAV */}
        <div className="nav">
          {TABS.map(t=>(
            <button key={t.id} className={`nb${tab===t.id?" on":""}`} onClick={()=>setTab(t.id)}>
              {t.label}
              {t.badge && <span className={`badge ${t.badgeCls||""}`}>{t.badge}</span>}
            </button>
          ))}
        </div>

        {/* ══════════════════════════════════════════════
            GENERATOR
        ══════════════════════════════════════════════ */}
        {tab==="generator" && (
          <>
            <div style={{textAlign:"center",padding:"36px 0 28px"}}>
              <h1 style={{fontSize:"clamp(28px,4.5vw,50px)",fontWeight:800,letterSpacing:-1.5,lineHeight:1.1,marginBottom:12}}>
                Her AI için<br/>
                <span style={{background:"linear-gradient(90deg,var(--a),var(--a2))",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Mükemmel Prompt</span>
              </h1>
              <p style={{color:"var(--m)",fontSize:15,maxWidth:480,margin:"0 auto 20px",lineHeight:1.65}}>
                AI seç, ton & format ayarla, promptunu güçlendir.
              </p>
              <div className="chips" style={{justifyContent:"center",marginBottom:30}}>
                {LIBRARY_TEMPLATES.slice(0,5).map(t=>{const ai=AI_MODELS.find(m=>m.id===t.ai);return(
                  <span key={t.id} className="chip" onClick={()=>{setSelAI(t.ai);setSelUC(t.useCase);setSelTone(t.tone);setSelLang(t.lang);setRaw(t.text);setEnh("");}}>
                    {ai?.icon} {t.title}
                  </span>
                );})}
              </div>
            </div>

            <div className="g2">
              {/* AI */}
              <div className="sec">
                <div className="stl">🤖 Yapay Zeka Seç</div>
                <div className="ai-g">
                  {AI_MODELS.map(ai=>(
                    <div key={ai.id} className={`aic${selAI===ai.id?" on":""}`} onClick={()=>setSelAI(ai.id)}>
                      <div className="i">{ai.icon}</div>
                      <div className="n">{ai.name}</div>
                      <div className="bv">{ai.badge}</div>
                    </div>
                  ))}
                </div>
                {currentAI && (
                  <div className="ai-inf" style={{marginTop:12}}>
                    <span style={{fontSize:18}}>{currentAI.icon}</span>
                    <div>
                      <div style={{fontSize:11,fontWeight:800,marginBottom:4}}>{currentAI.name} — {currentAI.company}</div>
                      <div className="pills">{currentAI.strengths.map(s=><span key={s} className="pill">{s}</span>)}</div>
                    </div>
                  </div>
                )}
              </div>

              {/* UC */}
              <div className="sec">
                <div className="stl">🎯 Kullanım Amacı</div>
                <div className="uc-g">
                  {USE_CASES.map(uc=>(
                    <div key={uc.id} className={`ucc${selUC===uc.id?" on":""}`} style={{"--uc":uc.color}} onClick={()=>setSelUC(uc.id)}>
                      <span style={{fontSize:16}}>{uc.icon}</span>
                      <span className="ucc-lb">{uc.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* TONE */}
            <div className="sec" style={{marginBottom:18}}>
              <div className="stl">🎭 Ton Seç <span style={{fontSize:9,color:"var(--m)",letterSpacing:0,textTransform:"none",fontWeight:400}}>{TONES.length} seçenek</span></div>
              <div className="tone-g">
                {TONES.map(t=>(
                  <div key={t.id} className={`tone-c${selTone===t.id?" on":""}`} onClick={()=>setSelTone(t.id)}>
                    <div className="tone-top"><span className="tone-icon">{t.icon}</span><span className="tone-lb">{t.label}</span></div>
                    <div className="tone-ds">{t.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* FORMAT */}
            <div className="sec" style={{marginBottom:18}}>
              <div className="stl">📐 Çıktı Formatı <span style={{fontSize:9,color:"var(--m)",letterSpacing:0,textTransform:"none",fontWeight:400}}>{OUTPUT_FORMATS.length} seçenek</span></div>
              <div className="fmt-g">
                {OUTPUT_FORMATS.map(f=>(
                  <div key={f.id} className={`fmt-c${selFmt===f.id?" on":""}`} onClick={()=>setSelFmt(f.id)}>
                    <div className="fmt-top"><span className="fmt-icon">{f.icon}</span><span className="fmt-lb">{f.label}</span></div>
                    <div className="fmt-ds">{f.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* SETTINGS ROW */}
            <div className="sec" style={{marginBottom:18}}>
              <div className="stl">⚙️ Ek Ayarlar</div>
              <div className="sel-r">
                <div className="sg"><label>Dil</label>
                  <select value={selLang} onChange={e=>setSelLang(e.target.value)}>
                    {LANGUAGES.map(l=><option key={l.id} value={l.id}>{l.flag} {l.label}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* TEXTAREA */}
            <div className="sec" style={{marginBottom:18}}>
              <div className="stl">✏️ Ham Promptunu Yaz</div>
              <textarea className="pta" placeholder={"Fikrini yaz...\nörn: \"React ile todo uygulaması yap\"\n\"futuristic robot in a city\"\n\"yapay zekanın geleceği hakkında makale\""} value={raw} onChange={e=>setRaw(e.target.value)}/>
              <div className="str-r">
                <div style={{display:"flex",alignItems:"center",gap:7}}>
                  <div className="dots">{[1,2,3,4,5].map(i=><div key={i} className="dot" style={{background:i<=str?strC[str]:"var(--b)"}}/>)}</div>
                  <span style={{fontSize:11,fontWeight:700,color:strC[str]||"var(--m)"}}>{strL[str]}</span>
                </div>
                <span className="cc">{charN} karakter</span>
              </div>
              <button className={`btn${loading?" loading":""}`} onClick={enhance} disabled={loading||!raw.trim()}>
                {loading?"⚡ Güçlendiriliyor...":"🚀 Promptu Güçlendir"}
              </button>
            </div>

            {error && <div className="err">❌ {error}</div>}

            {(enh||loading) && (
              <div className="sec" style={{marginBottom:18}}>
                <div className="oh">
                  <div className="ot">{loading?<><div className="ld"/>Güçlendiriliyor...</>:"✅ Güçlendirilmiş Prompt"}</div>
                  {enh&&!loading&&(
                    <div className="oact">
                      <button className={`bsm${copied?" ok":""}`} onClick={()=>copy(enh)}>{copied?"✓ Kopyalandı":"📋 Kopyala"}</button>
                      <button className="bsm" onClick={()=>doScore(enh)}>🧪 Analiz</button>
                      <button className="bsm" onClick={()=>{setRaw(enh);setEnh("");}}>🔄 Tekrar</button>
                    </div>
                  )}
                </div>
                <div className="out">{loading?<span style={{color:"var(--m)"}}><span style={{animation:"blink .7s infinite",color:"var(--a)"}}>|</span></span>:<TypingEffect text={enh}/>}</div>
              </div>
            )}

            {scoreData&&!scoreLoad&&(
              <div className="sec" style={{marginBottom:18,animation:"fadeIn .4s ease"}}>
                <div className="stl">🧪 Anlık Analiz</div>
                <div className="sc-g">
                  <ScoreRing score={scoreData.clarity}       label="Netlik"   color="#00d4ff"/>
                  <ScoreRing score={scoreData.specificity}   label="Özgüllük" color="#7c5af6"/>
                  <ScoreRing score={scoreData.context}       label="Bağlam"   color="#ff6b35"/>
                  <ScoreRing score={scoreData.effectiveness} label="Etkinlik" color="#00ff88"/>
                </div>
                <div style={{textAlign:"center",fontSize:12,color:"var(--m)",marginBottom:12}}>
                  Genel: <strong style={{color:"#ffd700",fontSize:18}}>{scoreData.overall}</strong>/100
                  {scoreData.summary && <span style={{marginLeft:10,fontStyle:"italic"}}>{scoreData.summary}</span>}
                </div>
                <div className="sf">{scoreData.feedback?.map((fb,i)=>(
                  <div key={i} className="si">
                    <div className="sd" style={{background:fb.type==="strength"?"#00ff88":fb.type==="weakness"?"#ff4757":"#ffd700"}}/>
                    <span style={{fontSize:11,color:"var(--t)"}}>{fb.text}</span>
                  </div>
                ))}</div>
              </div>
            )}

            {!enh&&!loading&&(
              <div className="sec" style={{marginBottom:18}}>
                <div className="empty"><div className="ei">✨</div>
                  <div style={{fontSize:13,color:"var(--m)"}}>AI seç, ton & format belirle, promptunu yaz.<br/><span style={{color:"var(--a)",fontWeight:700}}>Güçlendir</span>'e tıkla.</div>
                </div>
              </div>
            )}
          </>
        )}

        {/* ══════════════════════════════════════════════
            STUDY ASSISTANT
        ══════════════════════════════════════════════ */}
        {tab==="study" && (
          <>
            {/* HERO */}
            <div style={{background:"linear-gradient(135deg,rgba(124,58,237,.12),rgba(30,64,175,.12))",border:"1px solid rgba(124,58,237,.2)",borderRadius:18,padding:"24px 24px 20px",marginBottom:20,animation:"fadeIn .4s ease"}}>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
                <span style={{fontSize:28}}>🎓</span>
                <div>
                  <div style={{fontSize:18,fontWeight:800,letterSpacing:-.5}}>Ders Asistanı</div>
                  <div style={{fontSize:12,color:"var(--m)"}}>Vize · Final · Ödev · Proje — Her sınava hazırlan</div>
                </div>
              </div>
              <p style={{fontSize:12,color:"rgba(240,240,248,.6)",lineHeight:1.65}}>
                Ders konunu gir, çıktı türlerini ve AI'ları seç. Her AI için optimize edilmiş, copy-paste hazır akademik promptlar üret. Slayt içeriği, sınav soruları, özet notlar, flash kartlar ve daha fazlası.
              </p>
            </div>

            {/* KONU & İÇERİK */}
            <div className="sec" style={{marginBottom:18}}>
              <div className="stl">📚 Ders Bilgileri</div>
              <div className="sel-r" style={{marginBottom:14}}>
                <div className="sg" style={{flex:2}}>
                  <label>Ders / Konu Adı *</label>
                  <input placeholder="örn: Veri Yapıları — Ağaç Veri Yapıları, Termodinamik 2. Yasa, Osmanlı Dönemi Ekonomisi..." value={studyTopic} onChange={e=>setStudyTopic(e.target.value)}/>
                </div>
                <div className="sg">
                  <label>Eğitim Seviyesi</label>
                  <select value={studyLevel} onChange={e=>setStudyLevel(e.target.value)}>
                    {STUDY_LEVELS.map(l=><option key={l.id} value={l.id}>{l.label}</option>)}
                  </select>
                </div>
                <div className="sg">
                  <label>Sınav Türü</label>
                  <select value={studyExam} onChange={e=>setStudyExam(e.target.value)}>
                    {STUDY_EXAM_TYPES.map(e=><option key={e.id} value={e.id}>{e.icon} {e.label}</option>)}
                  </select>
                </div>
                <div className="sg">
                  <label>Zorluk</label>
                  <select value={studyDifficulty} onChange={e=>setStudyDifficulty(e.target.value)}>
                    <option value="kolay">🟢 Kolay</option>
                    <option value="orta">🟡 Orta</option>
                    <option value="zor">🔴 Zor</option>
                  </select>
                </div>
              </div>
              <div className="sg">
                <label>Konu Kapsamı / Notların (İsteğe bağlı)</label>
                <textarea className="pta" style={{minHeight:80}} placeholder="Varsa ders notlarını, konuların başlıklarını veya odaklanmak istediğin alanları buraya yapıştır. AI buna göre daha spesifik promptlar üretir..." value={studyContent} onChange={e=>setStudyContent(e.target.value)}/>
              </div>
              <div className="sel-r" style={{marginTop:12}}>
                <div className="sg">
                  <label>Çıktı Dili</label>
                  <select value={studyLang} onChange={e=>setStudyLang(e.target.value)}>
                    <option value="tr">🇹🇷 Türkçe</option>
                    <option value="en">🇬🇧 İngilizce</option>
                  </select>
                </div>
              </div>
            </div>

            {/* ÇIKTI TÜRLERİ */}
            <div className="sec" style={{marginBottom:18}}>
              <div className="stl">📋 Ne Üreteyim? <span style={{fontSize:9,color:"var(--m)",textTransform:"none",letterSpacing:0,fontWeight:400}}>Birden fazla seçebilirsin</span></div>
              <div className="sot-g">
                {STUDY_OUTPUT_TYPES.map(ot=>(
                  <div key={ot.id}
                    className={`sot-c${studyOutputs.includes(ot.id)?" on":""}`}
                    style={{"--soc":ot.color}}
                    onClick={()=>toggleStudyOutput(ot.id)}>
                    <div className="sot-ic">{ot.icon}</div>
                    <div className="sot-lb" style={{color:studyOutputs.includes(ot.id)?ot.color:"var(--t)"}}>{ot.label}</div>
                    <div className="sot-ds">{ot.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* HEDEF AI'LAR */}
            <div className="sec" style={{marginBottom:18}}>
              <div className="stl">🤖 Hangi AI için prompt üreteyim? <span style={{fontSize:9,color:"var(--m)",textTransform:"none",letterSpacing:0,fontWeight:400}}>Birden fazla seçebilirsin</span></div>
              <div className="sat-g">
                {STUDY_AI_TARGETS.map(a=>(
                  <div key={a.id}
                    className={`sat-c${studyAIs.includes(a.id)?" on":""}`}
                    style={{"--sac":a.color}}
                    onClick={()=>toggleStudyAI(a.id)}>
                    <div className="sat-ic">{a.icon}</div>
                    <div className="sat-nm" style={{color:studyAIs.includes(a.id)?a.color:"var(--t)"}}>{a.name}</div>
                    <div className="sat-bs">{a.best}</div>
                  </div>
                ))}
              </div>

              {studyOutputs.length>0 && studyAIs.length>0 && (
                <div className="info-box" style={{marginTop:14,marginBottom:0}}>
                  <strong style={{color:"var(--a)"}}>
                    {studyOutputs.length * studyAIs.length} prompt
                  </strong> üretilecek:
                  {studyOutputs.map(ot=>{
                    const o=STUDY_OUTPUT_TYPES.find(x=>x.id===ot);
                    return studyAIs.map(ai=>{
                      const a=AI_MODELS.find(x=>x.id===ai);
                      return <span key={`${ot}_${ai}`} style={{marginLeft:8,fontSize:11}}>{o?.icon}{a?.icon}</span>;
                    });
                  })}
                </div>
              )}

              <button
                className={`btn btn-study${studyBusy?" loading":""}`}
                onClick={runStudy}
                disabled={studyBusy||!studyTopic.trim()||!studyOutputs.length||!studyAIs.length}>
                {studyBusy
                  ? `⚡ Üretiliyor... (${studyTasksDone}/${studyTasksTotal})`
                  : `🎓 ${studyOutputs.length * studyAIs.length} Prompt Üret`}
              </button>
            </div>

            {/* RESULTS */}
            {(studyResults.length>0 || studyBusy) && (
              <div style={{marginBottom:20}}>
                <div className="mp-g">
                  {/* Loading placeholders */}
                  {Object.entries(studyLoading).filter(([,v])=>v).map(([key])=>{
                    const [ot,ai]=key.split("_");
                    const o=STUDY_OUTPUT_TYPES.find(x=>x.id===ot);
                    const a=AI_MODELS.find(x=>x.id===ai);
                    return(
                      <div key={key} className="mp-c">
                        <div className="mp-h">
                          <span style={{fontSize:16}}>{o?.icon}</span>
                          <span className="mp-badge" style={{background:`${a?.color}22`,color:a?.color,border:`1px solid ${a?.color}44`}}>{a?.name}</span>
                          <span style={{fontSize:11,color:"var(--m)"}}>{o?.label}</span>
                        </div>
                        <div style={{display:"flex",alignItems:"center",gap:8,color:"var(--m)",fontSize:12,padding:"8px 0"}}>
                          <div className="spinner"/>Prompt hazırlanıyor...
                        </div>
                      </div>
                    );
                  })}
                  {/* Results */}
                  {studyResults.map(({key,ot,ai,result})=>{
                    const o=STUDY_OUTPUT_TYPES.find(x=>x.id===ot);
                    const a=AI_MODELS.find(x=>x.id===ai);
                    return(
                      <div key={key} className="mp-c" style={{border:`1px solid ${a?.color}33`}}>
                        <div className="mp-h">
                          <span style={{fontSize:16}}>{o?.icon}</span>
                          <span className="mp-badge" style={{background:`${a?.color}22`,color:a?.color,border:`1px solid ${a?.color}44`}}>{a?.name}</span>
                          <span style={{fontSize:11,color:"var(--m)",flex:1}}>{o?.label}</span>
                          <button
                            className={`bsm${studyCopied===key?" ok":""}`}
                            style={{fontSize:10,padding:"3px 8px"}}
                            onClick={()=>copy(result,key)}>
                            {studyCopied===key?"✓":"📋"}
                          </button>
                        </div>
                        <div className="mp-out"><TypingEffect text={result} speed={8}/></div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {!studyBusy && studyResults.length===0 && (
              <div className="sec" style={{marginBottom:20}}>
                <div className="empty">
                  <div className="ei">🎓</div>
                  <div style={{fontSize:13,color:"var(--m)"}}>Ders konunu gir, çıktı türlerini ve AI'ları seç.<br/><span style={{color:"#a78bfa",fontWeight:700}}>Prompt Üret</span>'e tıkla.</div>
                </div>
              </div>
            )}
          </>
        )}

        {/* ══════════════════════════════════════════════
            COMPARE
        ══════════════════════════════════════════════ */}
        {tab==="compare" && (
          <>
            <div className="sec" style={{marginBottom:18}}>
              <div className="stl">🔄 Aynı prompt — farklı AI'lar</div>
              <p style={{fontSize:13,color:"var(--m)",marginBottom:16,lineHeight:1.6}}>Aynı promptu birden fazla AI için optimize et ve sonuçları yan yana karşılaştır.</p>
              <div className="stl" style={{marginBottom:10}}>AI Seç (maks. 4)</div>
              <div className="ai-g" style={{marginBottom:16}}>
                {AI_MODELS.map(ai=>(
                  <div key={ai.id} className={`aic${cmpAIs.includes(ai.id)?" on":""}`}
                    onClick={()=>setCmpAIs(p=>p.includes(ai.id)?p.filter(a=>a!==ai.id):p.length<4?[...p,ai.id]:p)}>
                    <div className="i">{ai.icon}</div><div className="n">{ai.name}</div><div className="bv">{ai.badge}</div>
                  </div>
                ))}
              </div>
              <textarea className="pta" style={{minHeight:80}} placeholder="Karşılaştırmak istediğin promptu yaz..." value={raw} onChange={e=>setRaw(e.target.value)}/>
              <button className="btn" onClick={runCompare} disabled={!raw.trim()||cmpAIs.length===0||Object.values(cmpLoad).some(Boolean)}>
                {Object.values(cmpLoad).some(Boolean)?"⚡ Üretiliyor...":`🔄 ${cmpAIs.length} AI için Üret`}
              </button>
            </div>
            {(Object.keys(cmpRes).length>0||Object.values(cmpLoad).some(Boolean)) && (
              <div className="cmp-g" style={{marginBottom:20}}>
                {cmpAIs.map(aiId=>{
                  const ai=AI_MODELS.find(m=>m.id===aiId);
                  const res=cmpRes[aiId]; const isL=cmpLoad[aiId];
                  return(
                    <div key={aiId} className="cmp-c">
                      <div className="cmp-h">
                        <span style={{fontSize:19}}>{ai?.icon}</span>
                        <span className="mp-badge" style={{background:`${ai?.color}22`,color:ai?.color,border:`1px solid ${ai?.color}44`}}>{ai?.name}</span>
                        {res&&<button className="bsm" style={{marginLeft:"auto",fontSize:10,padding:"3px 8px"}} onClick={()=>copy(res)}>📋</button>}
                      </div>
                      {isL?<div style={{display:"flex",alignItems:"center",gap:8,color:"var(--m)",fontSize:12}}><div className="spinner"/>Üretiliyor...</div>
                        :res?<div className="mp-out"><TypingEffect text={res} speed={9}/></div>:null}
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}

        {/* ══════════════════════════════════════════════
            SCORE
        ══════════════════════════════════════════════ */}
        {tab==="score" && (
          <>
            <div className="sec" style={{marginBottom:18}}>
              <div className="stl">🧪 Prompt Kalite Analizi</div>
              <p style={{fontSize:13,color:"var(--m)",marginBottom:14,lineHeight:1.6}}>Promptunu 4 boyutta puanla: Netlik, Özgüllük, Bağlam, Etkinlik.</p>
              <textarea className="pta" style={{minHeight:100}} placeholder="Analiz edilecek promptu yaz..." value={raw} onChange={e=>setRaw(e.target.value)}/>
              <button className={`btn${scoreLoad?" loading":""}`} onClick={()=>doScore(raw)} disabled={scoreLoad||!raw.trim()}>
                {scoreLoad?"🔍 Analiz ediliyor...":"🧪 Analiz Et"}
              </button>
            </div>
            {scoreData&&!scoreLoad&&(
              <div className="sec" style={{marginBottom:18,animation:"fadeIn .4s ease"}}>
                <div className="sc-g">
                  <ScoreRing score={scoreData.clarity}       label="Netlik"   color="#00d4ff"/>
                  <ScoreRing score={scoreData.specificity}   label="Özgüllük" color="#7c5af6"/>
                  <ScoreRing score={scoreData.context}       label="Bağlam"   color="#ff6b35"/>
                  <ScoreRing score={scoreData.effectiveness} label="Etkinlik" color="#00ff88"/>
                </div>
                <div style={{textAlign:"center",padding:"10px 0 18px",fontSize:12,color:"var(--m)"}}>
                  Genel Puan: <strong style={{color:"#ffd700",fontSize:22}}>{scoreData.overall}</strong>/100
                  {scoreData.summary&&<div style={{marginTop:6,fontSize:12,fontStyle:"italic"}}>{scoreData.summary}</div>}
                </div>
                <div className="sf">
                  {scoreData.feedback?.map((fb,i)=>(
                    <div key={i} className="si">
                      <div className="sd" style={{background:fb.type==="strength"?"#00ff88":fb.type==="weakness"?"#ff4757":"#ffd700"}}/>
                      <div>
                        <div style={{fontSize:9,fontWeight:800,color:fb.type==="strength"?"#00ff88":fb.type==="weakness"?"#ff4757":"#ffd700",marginBottom:2,letterSpacing:.5}}>
                          {fb.type==="strength"?"💪 GÜÇLÜ YÖN":fb.type==="weakness"?"⚠️ ZAYİF YÖN":"💡 İPUCU"}
                        </div>
                        <div style={{fontSize:11,color:"var(--t)"}}>{fb.text}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="btn" style={{background:"linear-gradient(135deg,#00d4ff,#0064e0)"}} onClick={enhance} disabled={loading||!raw.trim()}>
                  🚀 Bu Promptu Güçlendir
                </button>
              </div>
            )}
            {!scoreData&&!scoreLoad&&(
              <div className="sec" style={{marginBottom:18}}>
                <div className="empty"><div className="ei">🔬</div>
                  <div style={{fontSize:13,color:"var(--m)"}}>Promptunu yaz ve analiz et.</div>
                </div>
              </div>
            )}
          </>
        )}

        {/* ══════════════════════════════════════════════
            VISUAL BUILDER
        ══════════════════════════════════════════════ */}
        {tab==="visual" && (
          <div className="sec" style={{marginBottom:20}}>
            <div className="stl">🎨 Görsel Prompt Builder</div>
            <p style={{fontSize:13,color:"var(--m)",marginBottom:18,lineHeight:1.6}}>Midjourney & DALL-E için stil, atmosfer ve parametreler seç. Prompt otomatik oluşsun.</p>
            <div className="vb-s">
              <div className="vb-t">🎯 Hedef AI</div>
              <div className="chips">{["midjourney","dalle","gemini"].map(id=>{const ai=AI_MODELS.find(m=>m.id===id);return<span key={id} className={vbTarget===id?"chip cv":"chip"} onClick={()=>setVbTarget(id)}>{ai?.icon} {ai?.name}</span>;})}</div>
            </div>
            <div className="vb-s">
              <div className="vb-t">✏️ Konu</div>
              <input placeholder="örn: a lone warrior, futuristic city, magical forest..." value={vbSubject} onChange={e=>setVbSubject(e.target.value)}/>
            </div>
            <div className="vb-s"><div className="vb-t">🖼️ Stil (maks 3)</div><div className="chips">{VISUAL_STYLES.map(s=><span key={s} className={cc(s,vbStyle)} onClick={()=>chip(s,vbStyle,setVbStyle)}>{s}</span>)}</div></div>
            <div className="vb-s"><div className="vb-t">💫 Atmosfer (2)</div><div className="chips">{VISUAL_MOODS.map(s=><span key={s} className={cc(s,vbMood,"co")} onClick={()=>chip(s,vbMood,setVbMood,2)}>{s}</span>)}</div></div>
            <div className="g2" style={{margin:"0 0 16px"}}>
              <div><div className="vb-t">💡 Işık (2)</div><div className="chips">{VISUAL_LIGHTING.map(s=><span key={s} className={cc(s,vbLight,"cc2")} onClick={()=>chip(s,vbLight,setVbLight,2)}>{s}</span>)}</div></div>
              <div><div className="vb-t">📷 Kamera (2)</div><div className="chips">{VISUAL_CAMERAS.map(s=><span key={s} className={cc(s,vbCamera,"cg")} onClick={()=>chip(s,vbCamera,setVbCamera,2)}>{s}</span>)}</div></div>
            </div>
            <div className="g2" style={{margin:"0 0 16px"}}>
              <div><div className="vb-t">🎨 Renk (2)</div><div className="chips">{VISUAL_COLORS.map(s=><span key={s} className={cc(s,vbColor,"cp")} onClick={()=>chip(s,vbColor,setVbColor,2)}>{s}</span>)}</div></div>
              <div><div className="vb-t">🧑‍🎨 Sanatçı (2)</div><div className="chips">{VISUAL_ARTISTS.map(s=><span key={s} className={cc(s,vbArtist,"cgr")} onClick={()=>chip(s,vbArtist,setVbArtist,2)}>{s}</span>)}</div></div>
            </div>
            {vbPrompt()?(
              <>
                <div className="stl">👁️ Önizleme</div>
                <div className="out" style={{marginBottom:10}}>{vbPrompt()}</div>
                <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                  <button className={`bsm${copied?" ok":""}`} onClick={()=>copy(vbPrompt())}>{copied?"✓ Kopyalandı":"📋 Kopyala"}</button>
                  <button className="bsm" onClick={()=>{setRaw(vbPrompt());setSelAI(vbTarget);setSelUC("gorsel");setTab("generator");}}>⚡ Daha Güçlendir</button>
                </div>
              </>
            ):(
              <div className="empty"><div className="ei">🎨</div><div style={{fontSize:13,color:"var(--m)"}}>Konu gir ve seçim yap.</div></div>
            )}
          </div>
        )}

        {/* ══════════════════════════════════════════════
            LIBRARY
        ══════════════════════════════════════════════ */}
        {tab==="library" && (
          <div className="sec" style={{marginBottom:20}}>
            <div className="stl">📚 Prompt Kütüphanesi</div>
            <div className="lib-cats">
              {libCats.map(c=><button key={c} className={`lcb${libCat===c?" on":""}`} onClick={()=>setLibCat(c)}>{c}</button>)}
            </div>
            <div className="lib-g">
              {filtLib.map(tpl=>{
                const ai=AI_MODELS.find(m=>m.id===tpl.ai); const isFav=favs.includes(tpl.id);
                return(
                  <div key={tpl.id} className={`lib-c${isFav?" fav":""}`}>
                    <div style={{fontSize:26,marginBottom:8}}>{tpl.icon}</div>
                    <div style={{fontSize:12,fontWeight:800,marginBottom:3}}>{tpl.title}</div>
                    <div style={{fontSize:10,color:"var(--m)",display:"flex",alignItems:"center",gap:4}}>{ai?.icon} {ai?.name} · <span style={{color:"var(--a)"}}>{tpl.category}</span></div>
                    <div style={{fontSize:10,color:"var(--m)",marginTop:7,lineHeight:1.5,display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"}}>"{tpl.text}"</div>
                    <div style={{display:"flex",gap:6,marginTop:10}}>
                      <button className="bsm" style={{flex:1,fontSize:10}} onClick={()=>{setSelAI(tpl.ai);setSelUC(tpl.useCase);setSelTone(tpl.tone);setSelLang(tpl.lang);setRaw(tpl.text);setEnh("");setTab("generator");}}>⚡ Kullan</button>
                      <button style={{background:"none",border:"none",cursor:"pointer",fontSize:16,transition:"transform .2s"}} onClick={()=>setFavs(p=>isFav?p.filter(id=>id!==tpl.id):[...p,tpl.id])}>{isFav?"⭐":"☆"}</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════
            HISTORY
        ══════════════════════════════════════════════ */}
        {tab==="history" && (
          <div className="sec" style={{marginBottom:20}}>
            <div className="oh" style={{marginBottom:14}}>
              <div className="stl" style={{marginBottom:0}}>📋 Prompt Geçmişi</div>
              {history.length>0&&<button className="bsm danger" onClick={()=>setHistory([])}>Temizle</button>}
            </div>
            {history.length===0?(
              <div className="empty"><div className="ei">📭</div><div style={{fontSize:13,color:"var(--m)"}}>Henüz geçmiş yok.</div></div>
            ):(
              <div style={{display:"flex",flexDirection:"column",gap:9}}>
                {history.map(e=>{
                  const ai=AI_MODELS.find(m=>m.id===e.ai); const uc=USE_CASES.find(u=>u.id===e.useCase);
                  return(
                    <div key={e.id} className="hist-c" onClick={()=>{setRaw(e.raw);setEnh(e.enhanced);setSelAI(e.ai);setSelUC(e.useCase);setSelTone(e.tone);setSelLang(e.lang);setTab("generator");}}>
                      <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:6,flexWrap:"wrap"}}>
                        {ai&&<span className="tag">{ai.icon} {ai.name}</span>}
                        {uc&&<span className="tag tag2">{uc.label}</span>}
                        <span style={{fontSize:10,color:"var(--m)",marginLeft:"auto",fontFamily:"'Space Mono',monospace"}}>{e.time}</span>
                      </div>
                      <div style={{fontSize:11,color:"var(--m)",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>"{e.raw}"</div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* FOOTER */}
        <div style={{textAlign:"center",padding:"20px 0",borderTop:"1px solid var(--b)"}}>
          <div style={{fontSize:10,color:"var(--m)",letterSpacing:1.2,textTransform:"uppercase",fontWeight:700}}>
            PromptForge v3.0 Pro — 7 Sekme · 8 AI · 14 Ton · 12 Format · Ders Asistanı
          </div>
        </div>
      </div>
    </div>
  );
}
