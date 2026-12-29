/**
 * Vitrin motoru: salıncak raflar, gündüz/akşam, çalınan ipler, su püskürtme, ürün penceresi, fanus ve logo girişi.
 * MAHAL vitrininden uyarlandı; kütüphane kullanmaz. React tarafı Vitrin.tsx, ürün sahneleme ayarları katalog.ts içindedir.
 * Ürün bilgisi, fiyat ve ayarlar "kopru" ile mağazanın kendi verisinden gelir.
 */
import { formatCurrency } from '../utils/format';
import { ACILIS, HEDIYELER, ODALAR, RAF, boyOku } from './katalog';

/* arka plansız görsellerin ölçüleri (genişlik, yükseklik) */
const OLCU={"10":[595,1049],"11":[666,1100],"12":[811,766],"13":[871,785],"14":[782,701],"15":[843,730],"16":[532,1100],"17":[732,1100],"18":[464,1038],"19":[732,1100],"20":[692,1100],"21":[361,1100],"22":[372,1100],"02":[1102,1022],"f-kirmizi":[1000,1096],"f-pembe":[608,511],"f-ginseng":[577,859],"f-zeytin":[464,765],"f-kiraz":[778,836],"f-vanda":[412,569],"f-top":[417,636],"f-yosun":[253,111],"f-kase":[702,540],"01":[1000,1020],"04":[584,1100],"04a":[525,972],"06":[825,873],"06a":[825,873],"07":[778,1100],"07a":[778,1100],"08":[550,1100],"08a":[550,1100],"09":[367,1100],"09a":[367,1100],"10a":[595,1049],"11a":[666,1100],"21a":[361,1100],"22a":[372,1100],"03":[724,909],"03a":[724,909],"05":[547,1100],"05_top":[547,1100],"05a":[547,1100],"05a_top":[547,1100],"08_krem":[275,555],"08_bordo":[246,556],"08_bal":[271,629],"04_yesil":[584,1100],"cicek":[961,1100],"04_yesila":[525,972]};

export function vitrinBaslat(kok, kopru) {
/* sayfadan çıkınca bütün dinleyiciler ve döngüler durur */
let canli = true; const kes = new AbortController();
const dinle = (h, t, f, o) => h.addEventListener(t, f, { ...(typeof o === 'object' ? o : {}), signal: kes.signal });
const addEventListener = (t, f, o) => dinle(window, t, f, o);
const requestAnimationFrame = f => window.requestAnimationFrame(t => { if (canli) f(t); });
const setTimeout = (f, n) => window.setTimeout(() => { if (canli) f(); }, n);
const $ = s => kok.querySelector(s), para = formatCurrency, ayar = kopru.settings;
const kac = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/* mağazanın ürünleri + raf ayarları. Paneldeki ana fotoğraf değiştirilmişse arka plansız görsel yerine o fotoğraf çerçeveyle asılır. */
const MARKA = ayar.brandName;
const URUN = kopru.products.filter(p => p.variants.length).map(p => {
  const r = p.image.startsWith('/products/') && RAF[p.id] || { zemin: '#e6dccb' }, b = boyOku(p), [kad, tur] = p.name.split(' — ');
  return { ...r, id: p.id, p, ad: p.name, kad, tur: tur || '', bol: p.category, cm: b?.cm || r.cm || 30, boy: b?.yazi || '', fiyat: para(p.variants[0].price), foto: p.images.length ? p.images : [p.image] };
});
const bolum = k => URUN.filter(u => u.bol === k).map(u => u.id), varmi = i => URUN.some(u => u.id === i);
const ODA = { acilis: [MARKA, [...ACILIS.filter(varmi), ...URUN.map(u => u.id).filter(i => !ACILIS.includes(i))].slice(0, 6), '#f1e6da', '#dcc7b2', '#2e211b', '#46342b'], ...Object.fromEntries(Object.entries(ODALAR).map(([k, [ad, ...r]]) => [k, [ad, bolum(k), ...r]])) };
const HEDIYE = Object.fromEntries(Object.entries(HEDIYELER).map(([k, [ad, oda, L]]) => [k, [ad, L.filter(varmi), oda]]));
const bolumler = Object.entries(ODALAR).filter(([k]) => ODA[k][1].length).map(([k, [ad]]) => `<a href="#${k}">${kac(ad)}</a>`).join('');
const ucretsiz = ayar.freeCourierThreshold > 0 ? ` ${para(ayar.freeCourierThreshold)} üzeri kurye ücretsiz.` : '';

document.documentElement.classList.add('vitrinde');
kok.innerHTML = `<div class="duvar" aria-hidden="true"><img class="dal" src="/vitrin/u/golge.webp?v=8" alt=""><img class="dal iki" src="/vitrin/u/golge.webp?v=8" alt=""></div>
<header class="ust">
  <a class="marka" href="#"><img src="/vitrin/logo/amblem-k.webp" alt="" width="264" height="167"><span></span></a>
  <nav aria-label="Bölümler">${bolumler}<a href="#atolye">Atölye</a></nav>
  <div class="sag"><form class="ara" role="search"><label for="ara">Ara</label><input id="ara" type="search" autocomplete="off" placeholder="Limon, abajur, bonsai" enterkeyhint="search"></form><button type="button" id="ses" aria-pressed="false">Ses kapalı</button><a class="genis" href="#sectiklerim">Seçtiklerim<span id="say" hidden></span></a><button type="button" id="sepet" aria-label="Sepeti aç">Sepet<span id="sepet-say" hidden></span></button></div>
</header>
<button type="button" class="anahtar" id="anahtar" aria-pressed="false"><i class="kordon"></i><i class="topuz"></i><span>Akşam</span></button>
<div class="karart" aria-hidden="true"></div>
<main id="sergi"></main>
<nav class="kat" aria-label="Hediye"><span>Hediye için</span><a href="#yeni-ev">Yeni ev</a><a href="#yeni-is">Yeni iş</a><a href="#sevgililer-gunu">Sevgililer Günü</a><a href="#dogum-gunu">Doğum günü</a><a href="#kendime">Kendime</a><a class="dar" href="#sectiklerim">Seçtiklerim</a></nav>
<button type="button" class="puskurt" id="puskurt" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 10h7v2.2l2 3.3V21H6v-5.5l2-3.3zM8 10V6h8l3 2.5M8 6 5.5 7.5M4 4.2h.01M3 7h.01M4 10h.01"/></svg><span>Su püskürt</span></button>
<button type="button" class="puskurt fkur" id="f-ac"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20V11a7 7 0 0 1 14 0v9M3.500 20h17M12 4V2.500M12 20v-6M12 16c-2.500 0-3.500-1.400-3.500-3.200 2.200 0 3.500 1 3.500 3.200zM12 14c0-2 1.200-3 3.200-3 0 2-1.200 3-3.200 3z"/></svg><span>Fanusunu kur</span></button>
<p class="fisilti" id="fisilti" role="status"></p>
<canvas id="zerre" aria-hidden="true"></canvas>
<dialog id="pencere" aria-labelledby="p-ad">
  <div class="kagitlar" aria-hidden="true"></div>
  <div class="sahne" id="sahne">
    <div class="gor urunlu" data-gor="urun"><div class="kaide"><div id="p-urun"></div><i class="masa"></i></div><div class="damla" id="mercek" aria-hidden="true"></div></div>
    <div class="gor" data-gor="foto" hidden><img id="p-foto" alt=""><div class="serit" id="s-foto"></div></div>
    <div class="gor" data-gor="boy" hidden><div class="olcek" id="p-olcek"></div></div>
    <div class="gor" data-gor="su" hidden><video id="p-video" muted loop playsinline controls preload="none"></video></div>
  </div>
  <div class="sekme" role="group" aria-label="Görünüm" id="sekme"></div>
  <section class="bilgi">
    <p class="alt-ad" id="p-alt"></p>
    <h2 id="p-ad" tabindex="-1" autofocus></h2>
    <p class="ikinci-ad" id="p-tur"></p>
    <p class="fiyat" id="p-fiyat" aria-live="polite"></p>
    <p class="anlat" id="p-kisa"></p>
    <div class="beden" id="p-beden" role="radiogroup" aria-label="Seçenek"></div>
    <button type="button" class="ana" id="p-ekle"></button>
    <button type="button" class="duz" id="p-sec"></button>
    <ul class="bakim" id="p-olcu"></ul>
    <details id="p-ozellik"><summary>Özellikleri</summary><ul></ul></details>
    <details id="p-rehber"><summary>Bakım rehberi</summary><dl></dl><button type="button" class="duz" id="p-takvim">Sulama gününü takvime ekle</button></details>
    <details id="p-hikaye"><summary>Hikâyesi</summary><p></p></details>
  </section>
  <button class="kapat" type="button" data-kapat>Kapat</button><button class="kapat p-sepet" type="button" data-sepet hidden></button>
  <div class="gez"><button type="button" data-gez="-1">Önceki</button><button type="button" data-gez="1">Sonraki</button></div>
</dialog>
<dialog id="fanus" aria-labelledby="f-ad">
  <canvas id="f-cv" aria-label="Kurduğun fanus" role="img"></canvas>
  <div class="f-ust"><h2 id="f-ad" tabindex="-1" autofocus>Fanusunu kur</h2><p id="f-yaz" role="status"></p></div>
  <div class="f-tepsi" id="f-tepsi" role="group" aria-label="Bitkiler"></div>
  <div class="f-is"><label for="f-not">Etiketine yaz</label><input id="f-not" maxlength="34" autocomplete="off" placeholder="Küçük ormanım"><button type="button" id="f-geri">Geri al</button><button type="button" id="f-isik">Işığı yak</button><button type="button" class="ana" id="f-indir">Resmini indir</button></div>
  <button class="kapat" type="button" data-fkapat>Kapat</button>
</dialog>
<section class="atolye" id="atolye" data-k="atolye" aria-label="Atölye ve teslimat">
  <h2>Özenle hazırlanır, tam vaktinde ulaşır.</h2>
  <p class="a-ust">${kac(ayar.city)} içi aynı gün özenli kurye teslimatı · 17:00’ye kadar verilen siparişlerde.${ucretsiz}</p>
  <div class="a-uc"><div><h3>Sabah Mezattan Taze Seçim</h3><p>Tüm buketlerimiz sipariş üzerine günlük kesim çiçeklerle hazırlanır; su kapsüllü koruma ile tazeliğini korur.</p></div><div><h3>İlçe Bazlı Özenli Kurye</h3><p>İstanbul içi seçtiğiniz saat aralığında araçlı özel kuryemizle veya Teşvikiye atölyemizden elden teslim.</p></div><div><h3>Kişiye Özel Kart & Fotoğraf Onayı</h3><p>Hediye kart notunuz dokulu zarfta bukete eklenir; kuryeye çıkmadan önce hazırlanan buketin fotoğrafı paylaşılır.</p></div></div>
  <address><img src="/vitrin/logo/amblem-k.webp" alt="" width="264" height="167"><p><b>${kac(ayar.brandName)}</b><br>${kac(ayar.tagline)}</p><p>${kac(ayar.pickupAddress)}<br>${kac(ayar.workingHours)}</p><p>${kac(ayar.displayPhone)}<br><button type="button" class="duz" id="yonetim">Yönetim paneli</button></p></address>
  <p class="a-son">© ${new Date().getFullYear()} ${kac(ayar.brandName)}. Tüm hakları saklıdır.</p>
</section>
<div class="giris logolu" id="giris" hidden><canvas aria-hidden="true"></canvas><div class="g-is"><button type="button" id="g-ses">Sesli izle</button><button type="button" id="g-gec">Geç</button></div></div>`;

/* Ses tasarımı: tarayıcıda üretilir, hazır dosya yok. Bütün sesler aynı dizide (Re majör pentatonik), aynı odanın yankısında; tiz ve sert tını yok. */
const SES = (() => {
  const DIZI = [146.83, 164.81, 185, 220, 246.94, 293.66], K = {};
  /* on tını: naylon, çelik, arp, bas, flajole, susturulmuş, on iki telli hissi, sitar, ukulele, koto */
  const TINI = [{ ad: 'Naylon gitar', par: .55, vur: .45, yer: .22, sus: 2.6, on: .6, gov: 190, sn: 2.6, v: .34 }, { ad: 'Çelik gitar', par: .93, vur: .85, yer: .13, sus: 3.6, on: .9, gov: 210, sn: 3, v: .26 }, { ad: 'Arp', par: .72, vur: .3, yer: .48, sus: 3.4, on: .55, gov: 320, sn: 3, v: .34 }, { ad: 'Bas', par: .35, vur: .25, yer: .3, sus: 2.8, on: .35, gov: 110, sn: 2.4, v: .44, kat: .5 }, { ad: 'Flajole', par: .9, vur: .5, yer: .5, sus: 3, on: .8, gov: 600, sn: 2.6, v: .20, kat: 2 }, { ad: 'Susturulmuş', par: .3, vur: .7, yer: .16, sus: .42, on: .7, gov: 240, sn: .7, v: .44 }, { ad: 'Rezonatör', par: .97, vur: 1, yer: .07, sus: 2.4, on: .8, gov: 780, sn: 2.4, v: .20 }, { ad: 'Sitar', par: .96, vur: .8, yer: .1, sus: 3, on: .75, gov: 900, sn: 2.8, v: .20, zil: .32 }, { ad: 'Ukulele', par: .5, vur: .6, yer: .26, sus: 1.2, on: .7, gov: 420, sn: 1.5, v: .36 }, { ad: 'Koto', par: .82, vur: .95, yer: .09, sus: 1.8, on: .85, gov: 520, sn: 2, v: .24 }];
  let hz = null; const AKOR = [[73.42, 110, 146.83, 220, 293.66, 369.99], [98, 123.47, 146.83, 196, 246.94, 392], [110, 164.81, 220, 277.18, 329.63, 440], [82.41, 123.47, 164.81, 196, 246.94, 329.63]];
  const kur = c => {
    const ana = c.createGain(), kuru = c.createGain(), yan = c.createConvolver(), yg = c.createGain(), lp = c.createBiquadFilter(), hp = c.createBiquadFilter(), sik = c.createDynamicsCompressor(), sr = c.sampleRate, uz = Math.floor(sr * 2.1), ir = c.createBuffer(2, uz, sr);
    for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); let y = 0; for (let i = 0; i < uz; i++) { const t = i / uz; y += ((Math.random() * 2 - 1) - y) * (.42 - .34 * t); d[i] = y * Math.pow(1 - t, 3.2) * (i < sr * .012 ? i / (sr * .012) : 1); } }
    yan.buffer = ir; yg.gain.value = .34; lp.type = 'lowpass'; lp.frequency.value = 6200; lp.Q.value = .4; hp.type = 'highpass'; hp.frequency.value = 38; sik.threshold.value = -16; sik.ratio.value = 3; sik.attack.value = .012; sik.release.value = .22; ana.gain.value = .9;
    kuru.connect(lp); kuru.connect(yan); yan.connect(yg); yg.connect(lp); lp.connect(hp); hp.connect(sik); sik.connect(ana); ana.connect(c.destination);
    const pembe = c.createBuffer(1, sr * 3, sr), p = pembe.getChannelData(0); let a = 0, b = 0, e = 0; for (let i = 0; i < p.length; i++) { const w = Math.random() * 2 - 1; a = .997 * a + w * .03; b = .963 * b + w * .075; e = .57 * e + w * .15; p[i] = (a + b + e) * .9; }
    const yer = x => { const n = c.createStereoPanner ? c.createStereoPanner() : c.createGain(); if (n.pan) n.pan.value = x; n.connect(kuru); return n; };
    // keçe tokmak: yumuşak vuruş, hızla sönen üst doğuşkanlar
    const tokmak = (f, t, v, s = 1.1, x = 0) => { const o = yer(x); for (const [m, w, d] of [[1, 1, 1], [2, .16, .5], [3.93, .10, .16]]) { const q = c.createOscillator(), g = c.createGain(); q.frequency.value = f * m; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * w, t + .009); g.gain.setTargetAtTime(0, t + .012, s * d / 4.2); q.connect(g); g.connect(o); q.start(t); q.stop(t + s * d * 1.6 + .1); } };
    // geniş, ağır açılan akor
    const ped = (F, t, v, gel, dur, git) => F.forEach((f, i) => { const o = yer((i / Math.max(1, F.length - 1) - .5) * .9), s = c.createBiquadFilter(), g = c.createGain(); s.type = 'lowpass'; s.Q.value = .5; s.frequency.setValueAtTime(260, t); s.frequency.linearRampToValueAtTime(1250, t + gel + dur * .7); s.frequency.linearRampToValueAtTime(320, t + gel + dur + git); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + gel); g.gain.setValueAtTime(v, t + gel + dur); g.gain.setTargetAtTime(0, t + gel + dur, git / 4); s.connect(g); g.connect(o); for (const [tip, de, w] of [['triangle', -4, .7], ['triangle', 5, .7], ['sine', 0, .8]]) { const q = c.createOscillator(), w1 = c.createGain(); q.type = tip; q.frequency.value = f; q.detune.value = de; w1.gain.value = w; q.connect(w1); w1.connect(s); q.start(t); q.stop(t + gel + dur + git * 1.6); } });
    // kumaş hışırtısı: düzensiz, çan biçimli zarf
    const kumas = (t, s, v, f1, f2, x1 = 0, x2 = 0) => { const n = c.createBufferSource(), b = c.createBiquadFilter(), l = c.createBiquadFilter(), g = c.createGain(), o = yer(x1), N = 48, E = new Float32Array(N); let r = 1; for (let i = 0; i < N; i++) { const u = i / (N - 1); r += (.72 + Math.random() * .56 - r) * .5; E[i] = v * Math.pow(Math.sin(Math.PI * Math.pow(u, .62)), 1.7) * r; } E[0] = E[N - 1] = 0; n.buffer = pembe; n.loop = true; b.type = 'bandpass'; b.Q.value = .55; b.frequency.setValueAtTime(f1, t); b.frequency.exponentialRampToValueAtTime(f2, t + s); l.type = 'lowpass'; l.frequency.value = 3600; g.gain.setValueAtTime(0, t); g.gain.setValueCurveAtTime(E, t, s); if (o.pan) { o.pan.setValueAtTime(x1, t); o.pan.linearRampToValueAtTime(x2, t + s); } n.connect(b); b.connect(l); l.connect(g); g.connect(o); n.start(t, Math.random() * 1.5); n.stop(t + s + .05); };
    const derin = (t, v, s = .7) => { const q = c.createOscillator(), g = c.createGain(); q.frequency.setValueAtTime(82, t); q.frequency.exponentialRampToValueAtTime(48, t + .22); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .014); g.gain.setTargetAtTime(0, t + .03, s / 4); q.connect(g); g.connect(kuru); q.start(t); q.stop(t + s * 1.7); };
    /* çekilen tel: gerçek tel gibi hesaplanır (uçtan uca giden titreşim, her turda biraz tiz kaybı). Tını: parlaklık, sönüm, parmağın yeri, gövde. */
    const TEL = {}, telKur = (f, s) => { const k = TINI[s], n = f.toFixed(1) + s; if (TEL[n]) return TEL[n]; const f0 = f * (k.kat || 1), per = sr / f0 - .5 - (1 - k.par) * .0, N = Math.floor(per), fr = per - N, al = (1 - fr) / (1 + fr), L = Math.floor(sr * k.sn), B = c.createBuffer(1, L, sr), d = B.getChannelData(0), h = new Float32Array(N); let y = 0, m = 0; for (let i = 0; i < N; i++) { y += ((Math.random() * 2 - 1) - y) * k.vur; h[i] = y; } const yer_ = Math.max(1, Math.floor(N * k.yer)), h0 = h.slice(); for (let i = 0; i < N; i++) { h[i] = h0[i] - h0[(i + N - yer_) % N]; m += h[i] / N; } let e = 0; for (let i = 0; i < N; i++) { h[i] -= m; e = Math.max(e, Math.abs(h[i])); } for (let i = 0; i < N; i++) h[i] /= e || 1;
      const son = Math.pow(.001, 1 / (f0 * k.sus)); let p = 0, o = 0, z = 0, a1 = 0; for (let i = 0; i < L; i++) { const j = i % N, x = h[j], lp = (x * (.5 + k.par * .5) + p * (.5 - k.par * .5)) * son; p = x; o = al * (lp - o) + z; z = lp; h[j] = k.zil ? o - Math.max(0, o - k.zil) * .45 : o; a1 += (x - a1) * k.on; d[i] = a1; } let T = 0; for (let i = 0; i < L; i++) T = Math.max(T, Math.abs(d[i])); const g = 1 / (T || 1), kes = L - sr * .12; for (let i = 0; i < L; i++) d[i] *= g * (i < 40 ? i / 40 : 1) * (i > kes ? (L - i) / (L - kes) : 1); return TEL[n] = B; };
    const cek = (f, t, v, s, x, bend) => { const n = c.createBufferSource(), k = TINI[s], g = c.createGain(), a = c.createBiquadFilter(), b = c.createBiquadFilter(), o = yer(Math.max(-1, Math.min(1, x))); n.buffer = telKur(f, s); if (bend) { n.playbackRate.setValueAtTime(1 + bend, t); n.playbackRate.exponentialRampToValueAtTime(1, t + .09); } a.type = 'peaking'; a.frequency.value = k.gov; a.Q.value = 1.1; a.gain.value = 4.5; b.type = 'highpass'; b.frequency.value = 70; g.gain.value = v * k.v; n.connect(a); a.connect(b); b.connect(g); g.connect(o); n.start(t); };
    /* sesleri çalmadan önce hesapla: animasyon ya da oyun sırasında takılma olmasın */
    hz = L => L.forEach(([ad, o]) => { if (ad === 'tel') telKur(o.f || 220, o.s || 0); if (ad === 'tara') AKOR[o % AKOR.length].forEach(f => telKur(f, [1, 0, 4][o % 3])); });
    let sira = 0, tk = 0; const M = [0, 3, 1, 4, 2, 5];
    return {
      damla: (t, v = .12) => { const q = c.createOscillator(), g = c.createGain(), f = 620 + Math.random() * 520; q.frequency.setValueAtTime(f, t); q.frequency.exponentialRampToValueAtTime(f * 1.9, t + .07); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .006); g.gain.setTargetAtTime(0, t + .02, .035); q.connect(g); g.connect(yer(Math.random() * .8 - .4)); q.start(t); q.stop(t + .4); },
      sis: t => { kumas(t, .30, .34, 2300, 3400, -.1, .2); kumas(t + .02, .5, .10, 1500, 2600, 0, .3); },
      salter: t => { derin(t, .20, .2); tokmak(880, t, .05, .12); tokmak(1320, t + .055, .04, .16); ped([146.83, 220, 293.66], t + .08, .034, .5, .3, 1.8); },
      su: (t, s = 2.2) => { kumas(t, s, .06, 900, 760, -.2, .2); for (let i = 0; i < 9; i++) E.damla(t + Math.random() * s, .03 + Math.random() * .035); },
      neon: t => { const f = DIZI[M[sira++ % 6]]; kumas(t, .34, .13, 700, 1500, -.2, .2); tokmak(f * 2, t + .03, .085, 1.3); },
      gez: t => { kumas(t, .26, .09, 700, 1300, -.15, .15); tokmak(DIZI[M[sira++ % 6]], t + .02, .05, .9); },
      tel: (t, o = {}) => cek(o.f || 220, t, o.g || .5, o.s || 0, o.x || 0, o.b),
      tara: (t, n = 0) => AKOR[n % AKOR.length].forEach((f, i) => cek(f, t + i * .062 + i * i * .002, .42 - i * .02, [1, 0, 4][n % 3], i * .22 - .55)),
      fon: t => { kumas(t, 1.15, .24, 1500, 480, -.1, -.3); derin(t + 1.12, .16, .4); tokmak(146.83, t + 1.1, .05, .8); },
      acil: t => { derin(t, .42, .9); kumas(t, .75, .26, 420, 1700, -.45, .25); ped([146.83, 220, 329.63], t + .05, .045, .28, .15, 1.5); tokmak(293.66, t + .2, .08, 1.6, .15); },
      kapan: t => { kumas(t, .55, .22, 1500, 420, .25, -.35); tokmak(146.83, t + .16, .13, 1.1); },
      renk: (t, h = 0) => { const i = Math.floor(((h % 360) + 360) % 360 / 72), f = DIZI[i]; ped([f, f * 1.5, f * 2], t, .050, .42, .25, 1.7); kumas(t, 1.15, .10, 500, 1500, -.5, .5); tokmak(f * 2, t + .10, .07, 1.7, -.1); },
      beden: t => { tokmak(220, t, .16, .32); tokmak(587.33, t + .004, .05, .22); kumas(t, .09, .16, 900, 700); },
      ekle: t => { tokmak(293.66, t, .15, 1.2, -.15); tokmak(440, t + .12, .14, 1.6, .15); ped([146.83, 220], t + .06, .035, .2, .1, 1.1); },
      cikar: t => { tokmak(293.66, t, .12, .8, .1); tokmak(220, t + .13, .12, 1.1, -.1); },
      gec: t => { kumas(t, .5, .22, 520, 1350, -.5, .5); tokmak(220, t + .1, .06, .9); },
      dokuma: (t, p = 0) => { const i = tk++ % 4, x = i % 2 ? .35 : -.35; tokmak(DIZI[[0, 3, 1, 3][i]] * (p > .5 ? 2 : 1), t, i ? .032 : .05, .26, x); kumas(t, .085, i ? .10 : .14, 850, 1250, x, x); },
      zemin: (t, s = 6) => { ped([73.42, 146.83, 220, 329.63], t, .030, s * .55, s * .3, 2.4); }
    };
  };
  let c, E, son = 0, ac = false; /* ses ziyaretçi açmadan çalmaz */
  const basla = () => { if (!c) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return false; c = new A(); E = kur(c); } if (c.state === 'suspended') c.resume(); return true; };
  const cal = (n, x) => { if (!ac || !c || c.state !== 'running') return false; const s = performance.now(); if (n === 'gez') { if (s - son < 170) return false; son = s; } E[n](c.currentTime + .005, x); return true; };
  addEventListener('pointerdown', () => { if (ac) basla(); }, { capture: true }); addEventListener('keydown', () => { if (ac) basla(); }, { capture: true });
  // ölçüm: sesi hoparlöre vermeden hesaplar (tepe, ortalama, parlaklık, uzunluk)
  const olc = async (n, x) => { const o = new OfflineAudioContext(2, 44100 * 5, 44100), e = kur(o); e[n](.02, x); const d = (await o.startRendering()).getChannelData(0); let t = 0, q = 0, z = 0, b = 0, s = 0; for (let i = 1; i < d.length; i++) { const v = Math.abs(d[i]); if (v > t) t = v; if (v > .002) s = i; q += d[i] * d[i]; const f = d[i] - d[i - 1]; b += f * f; } return { tepe: +(20 * Math.log10(t)).toFixed(1), hz: Math.round(Math.sqrt(b / q) * 44100 / 6.283), sn: +(s / 44100).toFixed(2) }; };
  return { kapat: () => { ac = false; c?.close(); }, cal, olc, hazirla: L => hz?.(L),  TINI: TINI.map(x => x.ad), uyandir: async () => { if (basla()) await c.resume(); },  acik: () => ac, durum: () => c ? c.state : 'yok', degis: () => { ac = !ac; try { localStorage.setItem('cicek-mahal-vitrin-ses', ac ? '1' : '0'); } catch { } if (ac && basla()) c.resume().then(() => cal('ekle')); return ac; } };
})();

/* Teller: askı ipleri çalgı gibi çalınır. Soldan sağa nota yükselir, her ürünün teli ayrı bir tınıdadır, her odanın akoru farklıdır; hızlı geçince akor taranır. */
const TELLER = (() => {
  const cv = document.createElement('canvas'), g = cv.getContext('2d'), az = matchMedia('(prefers-reduced-motion:reduce)').matches; cv.className = 'teller'; cv.setAttribute('aria-hidden', 'true'); $('#sergi').before(cv); let L = [], raf = 0, o = 1, ox = null;
  const ODA = [[146.83, 164.81, 185, 220, 246.94], [146.83, 164.81, 196, 220, 261.63], [138.59, 164.81, 185, 207.65, 246.94], [130.81, 155.56, 174.61, 196, 233.08], [155.56, 174.61, 196, 233.08, 261.63]], SIRA = [0, 1, 2, 7, 8, 4, 9, 3, 6, 5], not = new WeakMap();
  const nota = (el, P, p) => { if (!not.has(el)) { const T = P.filter(q => q.oda === p.oda).sort((a, b) => a.x + a.w / 2 - b.x - b.w / 2), L = T.flatMap((q, j) => [...q.b.querySelectorAll('.tel')].map(e => [e, j])), on = [...p.oda.parentNode.children].indexOf(p.oda), D = ODA[on % ODA.length], n = L.length; L.forEach(([e, j], i) => { const k = Math.floor(i / Math.max(1, n - 1) * 13); not.set(e, { f: D[k % 5] * 2 ** Math.floor(k / 5) * 1, s: SIRA[(j + on * 3) % SIRA.length] }); }); } return not.get(el); };
  const boy = () => { o = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * o; cv.height = innerHeight * o; }; boy(); addEventListener('resize', boy);
  function kare(t) { raf = 0; g.setTransform(o, 0, 0, o, 0, 0); g.clearRect(0, 0, innerWidth, innerHeight); L = L.filter(s => { const z = (t - s.t0) / 1000, k = Math.exp(-2.3 * z); if (k < .03 || !s.el.isConnected) { s.el.style.opacity = ''; return false; } const d = s.g * k * Math.sin(z * s.f), dy = scrollY - s.sy, a = s.a - dy, y = s.y - dy; g.beginPath(); g.moveTo(s.x, 0); g.bezierCurveTo(s.x + d * .4, y * .5, s.x + d * 1.3, y, s.x + d * .9, y + (a - y) * .35); g.quadraticCurveTo(s.x + d * .5, y + (a - y) * .8, s.x, a); g.lineWidth = 1 + k * 1.1; g.strokeStyle = s.beyaz ? `rgba(${Math.round(60 + 195 * k)},${Math.round(56 + 192 * k)},${Math.round(52 + 178 * k)},${.5 + .45 * k})` : `rgba(${Math.round(60 + 140 * k)},${Math.round(56 + 96 * k)},${Math.round(52 + 22 * k)},${.5 + .45 * k})`; g.stroke(); return true; }); if (L.length) raf = requestAnimationFrame(kare); }
  /* parçalar: sergideki görünen ürünler; sal: ürünü de hafifçe sallar */
  function gec(P, e) { const x = e.clientX, y = e.clientY, x0 = ox; ox = x; if (az || x0 == null || Math.abs(x - x0) > 260 || x === x0) return; for (const p of P) { if (!p.on || x < p.x - 40 && x0 < p.x - 40 || x > p.x + p.w + 40 && x0 > p.x + p.w + 40) continue; p.b.querySelectorAll('.tel').forEach(el => { const r = el.getBoundingClientRect(), tx = r.left + r.width / 2; if ((x0 - tx) * (x - tx) > 0 || y > r.bottom - 6 || y < r.top || L.some(s => s.el === el && performance.now() - s.t0 < 160)) return; L = L.filter(s => s.el !== el); el.style.opacity = 0; L.push({ el, x: tx, a: r.bottom, y, sy: scrollY, t0: performance.now(), g: Math.sign(x - x0) * Math.min(15, 4 + Math.abs(x - x0) * .45), f: 46 + 26 * (1 - Math.min(1, r.bottom / innerHeight)) }); p.v += Math.sign(x - x0) * .5; const hiz = Math.min(1, Math.abs(x - x0) / 60), nt = nota(el, P, p); SES.cal('tel', { ...nt, g: .30 + .45 * hiz, x: tx / innerWidth * 1.4 - .7, b: hiz * .012 }); L.at(-1).f = 40 + 14 * Math.log2(nt.f / 130); L.at(-1).beyaz = nt.s % 2; }); } if (L.length && !raf) raf = requestAnimationFrame(kare); }
  return { gec, sus: () => ox = null };
})();

/* Vitrin: salıncak raflar, bölümler, gündüz ve akşam, arama, seçtiklerim. Kütüphane yok. */
const AZ = matchMedia('(prefers-reduced-motion:reduce)').matches, U = Object.fromEntries(URUN.map(u => [u.id, u]));
const DEPO = { al: (k, v) => { try { return JSON.parse(localStorage.getItem('cicek-mahal-vitrin-' + k)) ?? v; } catch { return v; } }, koy: (k, v) => { try { localStorage.setItem('cicek-mahal-vitrin-' + k, JSON.stringify(v)); } catch { } } };
const sade = s => s.toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
/* bir ürünün katmanları: gündüz, akşam, varsa sallanan yosun topu */
const katman = (u, gorsel) => { const g = gorsel || u.g, lit = !gorsel || gorsel === u.g ? u.lit : null, im = (n, c) => `<img class="${c}" alt="" draggable="false" src="/vitrin/u/${n}.webp?v=8">`;
  if (!u.g) return `<span class="urun cerceve"><img class="gun" alt="" draggable="false" src="${kac(u.p.image)}"></span>`;
  return `<span class="urun${lit && !u.karanlik ? ' isikli' : ''}">${im(g, 'gun' + (lit ? ' var' : ''))}${u.asili ? im(g + '_top', 'gun var top') : ''}${lit ? im(lit, 'lit') + (u.asili ? im(lit + '_top', 'lit top') : '') : ''}</span>`; };
const VITRIN = (() => {
  const sergi = $('#sergi'), kok = document.documentElement; let P = [], gorunen = [], secili = DEPO.al('secili', []).filter(i => U[i]), aksam = false, acikOda = null, sira = 0, odak = null, oz = 0, hizir = true;
  const duvar = o => { if (!o) return; acikOda = o; const c = o.renk; kok.style.setProperty('--duvar', c[aksam ? 2 : 0]);  };
  const oran = (u, g) => { const [w, h] = OLCU[g || u.g] || [800, 1000]; return w / h; };
  /* yerleşim: ölçülere bağlı boy (küçükler kaybolmasın diye yumuşatılmış), satıra sığan en büyük ölçek, üst üste binme yok */
  function odaKur(baslik, ids, renk, no, tek) {
    const W = innerWidth, H = innerHeight, dar = W < 760, orta = W < 1100, o = document.createElement('section'); o.className = 'oda'; o.renk = renk; o.setAttribute('aria-label', baslik); o.style.setProperty('--gun-dev', renk[1]);
    o.renkle = () => o.style.setProperty('--dev-r', renk[aksam ? 3 : 1]); o.renkle(); sergi.append(o);
    const h = document.createElement(no ? 'h2' : 'h1'), sp = document.createElement('span'); h.className = 'dev'; h.setAttribute('aria-label', baslik); sp.setAttribute('aria-hidden', 'true'); sp.innerHTML = [...baslik].map((c, i) => `<i style="--n:${i}">${c === ' ' ? '&nbsp;' : c}</i>`).join(''); h.append(sp); o.append(h);
    const n0 = ids.length, kol = dar ? 2 : orta ? 3 : n0 <= 6 ? 6 : n0 <= 8 ? Math.ceil(n0 / 2) : 5, sat = []; for (let i = 0; i < ids.length; i += kol) sat.push(ids.slice(i, i + kol));
    const f = Math.min(300 * W * (dar ? .75 : .94) / sp.getBoundingClientRect().width, H * (dar ? .17 : tek ? .66 : .56)); h.style.fontSize = f + 'px';
    const ust = dar ? 74 + f * 1.02 : 84, alt = dar ? 124 : 118, oh = sat.length > 1 ? ust + alt + sat.length * H * (dar ? .42 : .56) : H; o.style.height = oh + 'px'; h.style.top = (dar ? 66 : sat.length > 1 ? H * .16 : (oh - f) * (tek ? .43 : .42)) + 'px';
    const bant = (oh - ust - alt) / Math.max(1, sat.length); let n = 0;
    sat.forEach((s, r) => {
      const boy = i => Math.pow(U[i].cm, .62), ek = Math.max(dar ? 9 : 16, W * .011), ara0 = W * (dar ? .05 : .022), en = W - 2 * Math.max(12, W * (dar ? .035 : .05)), adY = dar ? 128 : 134;
      const top = s.reduce((t, i) => t + boy(i) * oran(U[i]), 0), k = Math.min((en - ara0 * (s.length - 1) - 2 * ek * s.length) / top, (bant - adY) * (dar ? .92 : .87) / Math.max(...s.map(boy))), ger = top * k + 2 * ek * s.length, ara = Math.min((en - ger) / Math.max(1, s.length - 1), W * (s.length < 4 ? .12 : .075)); let x = (W - ger - ara * Math.max(0, s.length - 1)) / 2;
      s.forEach((id, j) => {
        const u = U[id], ph = boy(id) * k, pw = ph * oran(u), w = pw + 2 * ek, pay = Math.max(0, bant - adY - ph), y = ust + r * bant + pay * (dar ? [.75, 1][j % 2] : [.82, .30, .96, .52, .88, .40][(j + no * 2) % 6]);
        const b = document.createElement('button'); b.type = 'button'; b.className = 'parca'; b.dataset.id = id; b.setAttribute('aria-label', `${u.vip ? 'VIP. ' : ''}${u.ad}. ${u.fiyat}. Aç`); b.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${ph}px;--s:${n++};--p:${ek}px;--e:${Math.round(Math.min(dar ? 132 : 148, w + ara - 10))}px;--ip:${Math.round(bant * .46)}px`;
        const tel = ['left:2.5%', 'left:97.5%'].map(c => `<i class="tel${r ? ' kisa' : ''}" style="${c}"></i>`).join('');
        b.innerHTML = `<span class="in"><span class="sal">${u.lit && !u.karanlik || u.hale ? `<i class="hale" style="--h:${u.hale || '255,190,104'}${u.hale ? ';--g:.22' : ''}"></i>` : ''}${tel}<i class="raf"></i><i class="temas"></i>${katman(u)}<span class="ad${u.vip ? ' vip' : ''}"><span class="kagit">${u.vip ? '<i>VIP</i>' : ''}<em>${kac(u.kad)}</em>${u.tur ? `<small>${kac(u.tur)}</small>` : ''}<b>${u.fiyat.replace('₺', '').trim()}<u>₺</u></b></span></span></span></span>`;
        o.append(b); P.push({ b, id, u, oda: o, x, y, w, hh: ph, sal: b.querySelector('.sal'), top: [...b.querySelectorAll('.top')], a: 0, v: 0, ta: 0, tv: 0, f: Math.random() * 6.3, on: false }); x += w + ara;
      });
    });
    /* uzun adlı etiketler: kart alttaki ürüne değecekse alt satırlar gerektiği kadar aşağı iner */
    const S = P.filter(p => p.oda === o), kart = p => { const a = p.b.querySelector('.ad'); return { alt: p.y + p.hh + 19 + a.offsetHeight, en: a.offsetWidth }; }; let kay = 0;
    for (let r = 1; r < sat.length; r++) {
      const once = S.slice((r - 1) * kol, r * kol), bu = S.slice(r * kol, (r + 1) * kol); bu.forEach(p => p.y += kay); let ek = 0;
      once.forEach(p => { const c = kart(p), m = p.x + p.w / 2; bu.forEach(q => { if (q.x < m + c.en / 2 && q.x + q.w > m - c.en / 2) ek = Math.max(ek, c.alt + 12 - q.y); }); });
      bu.forEach(p => { p.y += ek; p.b.style.top = p.y + 'px'; }); kay += ek;
    }
    if (kay) o.style.height = oh + kay + 'px';
    return o;
  }
  const goz = new IntersectionObserver(L => L.forEach(e => { if (e.isIntersecting && !hizir) e.target.classList.add('acik'); e.target.gorun = e.isIntersecting; P.forEach(p => { if (p.oda === e.target) p.on = e.isIntersecting; }); }), { rootMargin: '-8% 0px' });
  const renkG = new IntersectionObserver(L => L.forEach(e => { if (e.isIntersecting) { duvar(e.target); const k = e.target.dataset.k; if (k) isaretle(k); } }), { rootMargin: '-50% 0px -49% 0px' });
  const isaretle = k => document.querySelectorAll('.ust nav a,.kat a,.sag a').forEach(a => a.setAttribute('aria-current', a.hash === '#' + k));
  async function goster(k, sorgu) {
    const bu = ++sira; if (sergi.children.length && !AZ) { sergi.classList.add('gidiyor'); await new Promise(r => setTimeout(r, 560)); if (bu !== sira) return; }
    goz.disconnect(); renkG.disconnect(); sergi.classList.remove('gidiyor'); sergi.textContent = ''; P = []; odakla(null, true); const O = [];
    const tek = (ad, ids, r, bos) => { gorunen = ids; const o = odaKur(ad, ids, r, 0); if (!ids.length) o.insertAdjacentHTML('beforeend', `<p class="bos">${bos}</p>`); O.push(o); return o; };
    if (sorgu) { const s = sade(sorgu).split(/\s+/); tek(sorgu, URUN.filter(u => { const m = sade([u.ad, u.p.subtitle, u.p.badge, u.p.shortDescription, ODA[u.bol]?.[0]].join(' ')); return s.every(x => m.includes(x)); }).map(u => u.id), ODA['bonsai-agaclar'].slice(2), 'Bu aramaya uyan ürün yok. “Limon”, “abajur” ya da “bonsai” dene.'); }
    else if (k === 'sectiklerim') { const o = tek('Seçtiklerim', secili, ODA['cam-vazo-ozel-bitkiler'].slice(2), 'Henüz bir şey seçmedin. Bir bitkiyi aç, “Seçtiklerime ekle” de; burada yan yana dursunlar.'); if (secili.length) { o.insertAdjacentHTML('beforeend', '<p class="liste"><button type="button" class="duz" id="kopyala">Listeyi kopyala</button></p>'); } }
    else if (HEDIYE[k]) tek(HEDIYE[k][0], HEDIYE[k][1], ODA[HEDIYE[k][2]].slice(2));
    else { gorunen = URUN.map(u => u.id); Object.entries(ODA).filter(([, o]) => o[1].length).forEach(([a, [ad, ids, ...r]], i) => { const o = odaKur(ad, ids, r, i, !i); o.dataset.k = i ? a : ''; O.push(o); }); }
    const git = k === 'atolye' ? $('#atolye') : ODA[k] && k !== 'acilis' ? O.find(o => o.dataset.k === k) : null; scrollTo({ top: git ? git.offsetTop : 0, behavior: 'instant' }); isaretle(k); duvar(git?.renk ? git : O[0]); O.forEach(o => { goz.observe(o); renkG.observe(o); });
  }
  function yonel() { const k = decodeURIComponent(location.hash.slice(1)); if (k === 'admin') return; if (k === 'atolye') return $('#atolye').scrollIntoView({ behavior: AZ ? 'instant' : 'smooth' }); const hedef = sergi.querySelector(`.oda[data-k="${k}"]`); if (ODA[k] && hedef && !sergi.classList.contains('gidiyor')) hedef.scrollIntoView({ behavior: AZ ? 'instant' : 'smooth' }); else if (!k && sergi.querySelectorAll('.oda').length > 1) scrollTo({ top: 0, behavior: AZ ? 'instant' : 'smooth' }); else { SES.cal('gec'); goster(k); } }
  /* üzerine gelinen ürün öne çıkar */
  function odakla(p, hemen) { if (!p) { clearTimeout(oz); const f = () => { if (odak) odak.b.classList.remove('yan'); odak = null; document.body.classList.remove('odak'); }; hemen ? f() : odak && (oz = setTimeout(f, 130)); return; } clearTimeout(oz); if (p === odak) return; if (odak) odak.b.classList.remove('yan'); odak = p; SES.cal('gez'); p.b.classList.add('yan'); document.body.classList.add('odak'); const r = p.b.getBoundingClientRect(); $('.karart').style.cssText = `--x:${r.left + r.width / 2}px;--y:${r.top + r.height / 2}px`; p.tv += .8; }
  const bul = e => { const b = e.target.closest?.('.parca'); return b ? P.find(p => p.b === b) : null; }, pencereAcik = () => $('#pencere').open;
  let ox = null; sergi.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || pencereAcik()) return; odakla(bul(e)); const p = bul(e); if (p && ox != null && Math.abs(e.clientX - ox) < 200) { p.v += (e.clientX - ox) * .010; p.tv += (e.clientX - ox) * .10; } ox = e.clientX; });
  dinle(document, 'pointermove', e => { if (e.pointerType === 'mouse' && !pencereAcik()) TELLER.gec(P, e); }); sergi.addEventListener('mouseleave', () => { odakla(null); ox = null; TELLER.sus(); }); addEventListener('scroll', () => { if (odak && !odak.b.matches(':hover')) odakla(null); }, { passive: true });
  sergi.addEventListener('focusin', e => { const p = bul(e); if (p && p.b.matches(':focus-visible') && !pencereAcik()) odakla(p); }); sergi.addEventListener('focusout', () => odakla(null));
  sergi.addEventListener('click', e => { if (e.target.id === 'kopyala') return kopyala(e.target); const p = bul(e); if (!p) return; if (SU.acik()) return SU.sik(e, p.b.querySelector('.urun'), p.u); PENCERE.ac(p.id); });
  async function kopyala(b) { const t = secili.map(i => `${U[i].ad}, ${U[i].fiyat}`).join('\n'); try { await navigator.clipboard.writeText(t); b.textContent = 'Liste kopyalandı'; } catch { b.textContent = 'Kopyalanamadı'; } }
  /* salınım: hafif esinti, farenin dokunuşu, kaydırma */
  let son = 0, sy = scrollY; function kare(t) { requestAnimationFrame(kare); const dt = Math.min(.034, (t - son) / 1000 || .016); son = t; const kv = scrollY - sy; sy = scrollY; if (pencereAcik()) return; for (const p of P) { if (!p.on) continue; const es = Math.sin(t / 2300 + p.f) * .16 + Math.sin(t / 4100 + p.f * 2) * .10; p.v += (-(p.a - es) * 7 - p.v * 1.5 + kv * .012) * dt; p.a = Math.max(-2, Math.min(2, p.a + p.v * dt)); p.sal.style.transform = `rotate(${p.a.toFixed(3)}deg)`; if (p.top.length) { p.tv += (-p.ta * 26 - p.tv * 1.1 - p.v * 2 + Math.sin(t / 1500) * 1.4) * dt; p.ta = Math.max(-6, Math.min(6, p.ta + p.tv * dt)); p.top.forEach(x => x.style.transform = `rotate(${p.ta.toFixed(2)}deg)`); } } }
  if (!AZ) requestAnimationFrame(kare);
  /* gündüz ve akşam: ip çekilir */
  function gece(d) { aksam = d ?? !aksam; document.body.classList.toggle('aksam', aksam); const b = $('#anahtar'); b.setAttribute('aria-pressed', aksam); b.setAttribute('aria-label', aksam ? 'Gündüze geç' : 'Akşama geç'); b.lastElementChild.textContent = aksam ? 'Gündüz' : 'Akşam'; sergi.querySelectorAll('.oda').forEach(o => o.renkle()); duvar(acikOda); PENCERE?.yenile?.(); P.forEach(p => { if (p.on) p.v += Math.random() * .5 - .25; }); }
  { const b = $('#anahtar'); let y0 = null, d = 0, surdu = false; b.addEventListener('pointerdown', e => { y0 = e.clientY; d = 0; surdu = false; b.classList.add('tut'); b.setPointerCapture(e.pointerId); }); b.addEventListener('pointermove', e => { if (y0 == null) return; d = Math.max(0, Math.min(56, e.clientY - y0)); b.style.setProperty('--cek', d + 'px'); }); const bit = () => { if (y0 == null) return; y0 = null; b.classList.remove('tut'); if (d < 4) { b.style.setProperty('--cek', '26px'); setTimeout(() => b.style.setProperty('--cek', '0px'), AZ ? 0 : 190); } else b.style.setProperty('--cek', '0px'); }; b.addEventListener('pointerup', bit); b.addEventListener('pointercancel', bit); b.addEventListener('click', () => { SES.cal('salter'); gece(); }); }
  const say = () => { $('#say').textContent = secili.length; $('#say').hidden = !secili.length; };
  $('#ses').addEventListener('click', e => { const a = SES.degis(); e.currentTarget.setAttribute('aria-pressed', a); e.currentTarget.textContent = a ? 'Ses açık' : 'Ses kapalı'; if (a) SES.uyandir(); });
  $('.ara').addEventListener('submit', e => { e.preventDefault(); const q = $('#ara').value.trim(); if (q) { goster('', q); $('#ara').blur(); } }); let az = 0; $('#ara').addEventListener('input', () => { clearTimeout(az); az = setTimeout(() => { const q = $('#ara').value.trim(); q ? goster('', q) : goster(''); }, 380); });
  dinle(document, 'click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.hash === location.hash) { e.preventDefault(); yonel(); } }); addEventListener('hashchange', () => { $('#ara').value = ''; yonel(); });
  let gen = innerWidth, yuk = innerHeight, bz = 0; addEventListener('resize', () => { clearTimeout(bz); bz = setTimeout(() => { if (innerWidth === gen && (innerWidth < 760 || innerHeight === yuk)) return; gen = innerWidth; yuk = innerHeight; const y = scrollY / document.body.scrollHeight; goster(location.hash.slice(1), $('#ara').value.trim()).then(() => scrollTo(0, y * document.body.scrollHeight)); }, 220); });
  $('.marka span').textContent = MARKA; say();
  return { birak: () => { goz.disconnect(); renkG.disconnect(); }, goster, basla: () => { hizir = false; sergi.querySelectorAll('.oda').forEach(o => { if (o.gorun) o.classList.add('acik'); }); }, P: () => P, gorunen: () => gorunen, secili: () => secili, gece, aksamMi: () => aksam,
    sec(id) { const v = secili.includes(id); secili = v ? secili.filter(i => i !== id) : [...secili, id]; DEPO.koy('secili', secili); say(); if (location.hash === '#sectiklerim') goster('sectiklerim'); return !v; } };
})();
/* Su püskürtme: cam buğulanır, yaprağa damla düşer; fareyle silinir, sonra kendiliğinden açılır. */
const SU = (() => {
  const cv = $('#zerre'), g = cv.getContext('2d'), b = $('#puskurt'), f = $('#fisilti'); let ac = false, Z = [], raf = 0, fz = 0, o = 1;
  const boy = () => { o = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * o; cv.height = innerHeight * o; }; boy(); addEventListener('resize', boy);
  const fisilda = t => { f.textContent = t; f.classList.add('var'); clearTimeout(fz); fz = setTimeout(() => f.classList.remove('var'), 4200); };
  const kur = d => { ac = d; b.setAttribute('aria-pressed', ac); b.lastElementChild.textContent = ac ? 'Bitti' : 'Su püskürt'; document.body.classList.toggle('sulu', ac); if (ac) fisilda('Bir bitkiye dokun. Camı buğulanınca silebilirsin.'); };
  b.addEventListener('click', () => { kur(!ac); SES.cal('damla'); }); addEventListener('keydown', e => { if (e.key === 'Escape' && ac) kur(false); });
  function kare() { raf = 0; g.setTransform(o, 0, 0, o, 0, 0); g.clearRect(0, 0, innerWidth, innerHeight); Z = Z.filter(z => { z.x += z.vx; z.y += z.vy; z.vx *= .93; z.vy = z.vy * .93 + .10; z.t -= .022; if (z.t <= 0) return false; g.globalAlpha = Math.min(1, z.t * 1.4) * .8; g.fillStyle = z.r > 1.4 ? '#eef6f6' : '#fff'; g.beginPath(); g.arc(z.x, z.y, z.r, 0, 7); g.fill(); return true; }); if (Z.length) raf = requestAnimationFrame(kare); else g.clearRect(0, 0, innerWidth, innerHeight); }
  function tuval(el, u) { let k = el.querySelector('.bugu'); if (!k) { k = document.createElement('canvas'); k.className = 'bugu'; const w = el.offsetWidth, h = el.offsetHeight; k.width = Math.min(700, w * 1.5); k.height = k.width * h / w; const src = [...el.querySelectorAll('img')].find(i => i.classList.contains('gun')).src, m = `url(${src}) 50% 100%/contain no-repeat`; k.style.mask = m; k.style.webkitMask = m; el.append(k); k.g = k.getContext('2d'); k.addEventListener('transitionend', () => { if (k.style.opacity === '0') k.g.clearRect(0, 0, k.width, k.height); }); el.addEventListener('pointermove', e => { if (k.style.opacity !== '1' || !k.dolu) return; const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * k.width, y = (e.clientY - r.top) / r.height * k.height; if (performance.now() - k.son < 500) return; k.g.globalCompositeOperation = 'destination-out'; const R = k.width * .10, q = k.g.createRadialGradient(x, y, 0, x, y, R); q.addColorStop(0, 'rgba(0,0,0,.6)'); q.addColorStop(1, 'transparent'); k.g.fillStyle = q; k.g.fillRect(x - R, y - R, 2 * R, 2 * R); }); } return k; }
  function sik(e, el, u) {
    const r = el.getBoundingClientRect(), cx = e.clientX || r.left + r.width / 2, cy = e.clientY || r.top + r.height / 2; SES.cal('sis'); for (let i = 0; i < 3; i++) setTimeout(() => SES.cal('damla', .05), 260 + i * 170);
    if (!AZ) { for (let i = 0; i < 70; i++) { const a = -.15 + (Math.random() - .5) * 1.3, h = 2 + Math.random() * 7; Z.push({ x: cx - 34, y: cy - 6, vx: Math.cos(a) * h, vy: Math.sin(a) * h, r: .5 + Math.random() * 1.5, t: .5 + Math.random() * .5 }); } if (!raf) raf = requestAnimationFrame(kare); }
    const k = tuval(el, u), c = k.g, x = (cx - r.left) / r.width * k.width, y = (cy - r.top) / r.height * k.height, R = k.width * .42; k.style.transition = 'none'; k.style.opacity = 1; k.dolu = true; k.son = performance.now(); c.globalCompositeOperation = 'source-over';
    if (u.cam) { const q = c.createRadialGradient(x, y, 0, x, y, R); q.addColorStop(0, 'rgba(240,246,244,.52)'); q.addColorStop(.6, 'rgba(240,246,244,.26)'); q.addColorStop(1, 'rgba(240,246,244,0)'); c.fillStyle = q; c.fillRect(0, 0, k.width, k.height); }
    for (let i = 0; i < 90; i++) { const a = Math.random() * 6.3, d = Math.sqrt(Math.random()) * R, px = x + Math.cos(a) * d, py = y + Math.sin(a) * d, s = (.5 + Math.random() ** 3 * 2.6) * k.width / 260; const q = c.createRadialGradient(px - s * .3, py - s * .4, 0, px, py, s); q.addColorStop(0, 'rgba(255,255,255,.95)'); q.addColorStop(.35, 'rgba(255,255,255,.28)'); q.addColorStop(.8, 'rgba(40,60,50,.16)'); q.addColorStop(1, 'rgba(255,255,255,.35)'); c.fillStyle = q; c.beginPath(); c.arc(px, py, s, 0, 7); c.fill(); }
    clearTimeout(k.z); k.z = setTimeout(() => { k.style.transition = ''; k.style.opacity = 0; }, 4200); fisilda(u.sis || 'Yaprakları ferahladı.');
  }
  return { sik, acik: () => ac, kur, fisilda };
})();
/* Ürün penceresi: damla mercek, yakın çekim, evde görünüm, boy ölçüsü, su akışı, renk, bakım, hikâye, not. */
const PENCERE = (() => {
  const d = $('#pencere'), sahne = $('#sahne'), pu = $('#p-urun'), ms = $('#mercek'), vid = $('#p-video'); let u = null, bed = null, gor = 'urun', akis = 0, onceki = null;
  const IK = { su: '<path d="M12 3c3.6 4.6 5.6 7.6 5.6 10.4a5.6 5.6 0 0 1-11.2 0C6.400 10.600 8.400 7.600 12 3z"/>', isik: '<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2.500M12 19v2.500M2.500 12H5M19 12h2.500M5.300 5.300 7 7M17 17l1.700 1.700M18.700 5.300 17 7M7 17l-1.700 1.700"/>', isi: '<path d="M10 14.200V5a2 2 0 0 1 4 0v9.200a4 4 0 1 1-4 0zM12 9v8"/>' };
  const gorsel = () => u.g, AD = { urun: 'Ürün', foto: 'Fotoğraflar', boy: 'Boyunu gör', su: 'Video' };
  /* arkadaki kâğıt: ürün değişince yumuşak, renk seçilince yukarıdan iner */
  function kagit(r, in_) { const K = $('.kagitlar'), k = document.createElement('i'); k.style.setProperty('--r', r); d.style.setProperty('--kagit', r); K.append(k); const temiz = () => { while (k.previousElementSibling) k.previousElementSibling.remove(); }; if (AZ) return temiz(); k.animate(in_ ? [{ transform: 'translateY(-100%)' }, { transform: 'none' }] : [{ opacity: 0 }, { opacity: 1 }], { duration: in_ ? 1300 : 650, easing: in_ ? 'cubic-bezier(.62,.02,.18,1)' : 'ease' }).finished.then(temiz, () => { }); }
  function boyut() { const [w, h] = (OLCU[gorsel()] || [800, 1000]), W = sahne.clientWidth, H = sahne.clientHeight, dar = innerWidth <= 760, hh = Math.min(H * (dar ? .72 : .68), W * (dar ? .80 : .62) * h / w, h * 1.45); sahne.style.setProperty('--h', hh + 'px'); sahne.style.setProperty('--w', hh * w / h + 'px'); }
  function koy() {
    const eski = pu.lastElementChild; boyut(); pu.insertAdjacentHTML('beforeend', katman(u, gorsel())); const y = pu.lastElementChild;
    if (eski) eski.remove();
  }
  function foto(i) { const L = u.foto, im = $('#p-foto'), s = $('#s-foto'); im.src = L[i]; im.alt = `${u.p.imageAlt}, fotoğraf ${i + 1}`; if (s.dataset.id !== u.id) { s.dataset.id = u.id; s.innerHTML = L.length > 1 ? L.map((f, n) => `<button type="button" aria-label="Fotoğraf ${n + 1}" data-n="${n}"><img alt="" loading="lazy" src="${kac(f)}"></button>`).join('') : ''; } s.querySelectorAll('button').forEach((b, n) => b.setAttribute('aria-pressed', n === i)); if (!AZ) im.animate([{ opacity: 0, transform: 'scale(1.03)' }, { opacity: 1, transform: 'none' }], { duration: 900, easing: 'cubic-bezier(.16,1,.3,1)' }); }
  function goruntu(k) {
    gor = k; sahne.querySelectorAll('.gor').forEach(g => g.hidden = g.dataset.gor !== k); document.querySelectorAll('#sekme button').forEach(b => b.setAttribute('aria-pressed', b.dataset.g === k)); ms.classList.remove('var');  clearInterval(akis);
    if (k === 'foto') foto(0); if (k === 'boy') olcek();
    if (k === 'su') { vid.src = u.p.video + '#t=0.1'; vid.play().catch(() => { }); if (u.selale) { const c = () => SES.cal('su'); c(); akis = setInterval(c, 2000); } } else { vid.pause(); vid.removeAttribute('src'); vid.load(); }
  }
  /* cetvel ve fincan: hepsi aynı ölçekte */
  function olcek() {
    const W = sahne.clientWidth, H = sahne.clientHeight, dar = innerWidth <= 760, [w, h] = (OLCU[gorsel()] || [800, 1000]), en = w / h, alt = H - (dar ? 58 : 120), k = Math.min((alt - (dar ? 70 : 90)) / (u.cm * 1.12), (W - (dar ? 64 : 150)) / (u.cm * en + 26)), pw = u.cm * en * k, fw = 11 * k, tw = dar ? 30 : 44, ara = Math.max(12, 3.2 * k), top = tw + ara + pw + ara + fw; let x = (W - top) / 2; const say = Math.ceil(u.cm * 1.08 / 5) * 5, ch = say * k; let t = '';
    for (let i = 0; i <= say; i++) { const y = (1 - i / say) * 1000, b = i % 5 === 0; t += `<path d="M0 ${y}H${i % 10 === 0 ? 46 : b ? 34 : 18}" stroke="#4a3010" stroke-width="1" vector-effect="non-scaling-stroke"/>`; } let r = ''; for (let i = 10; i <= say; i += 10) r += `<span style="position:absolute;right:4px;top:${(1 - i / say) * ch - 8}px;font:500 ${dar ? 10 : 12}px/16px var(--duz);color:#4a3010">${i}</span>`;
    $('#p-olcek').innerHTML = `<div class="zem" style="top:${alt}px"></div><div class="cetvel" style="left:${x}px;top:${alt - ch}px;width:${tw}px;height:${ch}px"><svg viewBox="0 0 100 1000" preserveAspectRatio="none">${t}</svg>${r}</div><img alt="" src="${u.g ? `/vitrin/u/${VITRIN.aksamMi() && u.lit ? u.lit : u.g}.webp?v=8` : kac(u.p.image)}" style="left:${x + tw + ara}px;top:${alt - u.cm * k}px;height:${u.cm * k}px;width:${pw}px;object-fit:contain;object-position:50% 100%">${u.asili ? `<img alt="" src="/vitrin/u/${VITRIN.aksamMi() ? u.lit : u.g}_top.webp?v=8" style="left:${x + tw + ara}px;top:${alt - u.cm * k}px;height:${u.cm * k}px;width:${pw}px;object-fit:contain;object-position:50% 100%">` : ''}<div class="cizgi" style="left:${x + tw}px;top:${alt - u.cm * k}px;width:${ara * .8}px"></div><svg class="fincan" viewBox="0 0 110 70" style="left:${x + tw + ara * 2 + pw}px;top:${alt - 7 * k}px;width:${fw}px;height:${7 * k}px"><ellipse cx="48" cy="64" rx="46" ry="5.500" fill="#e9dfcd"/><ellipse cx="48" cy="62.500" rx="46" ry="5" fill="#fbf6ea"/><path d="M78 20c20-5 24 22-4 24" fill="none" stroke="#efe5d3" stroke-width="6"/><path d="M14 8h68c0 34-12 53-34 53S14 42 14 8z" fill="#fbf6ea"/><path d="M62 8h20c0 34-12 53-34 53 12-8 14-30 14-53z" fill="#d9ccb5" opacity=".55"/><ellipse cx="48" cy="8" rx="34" ry="5.500" fill="#e5d8c2"/><ellipse cx="48" cy="8.800" rx="30" ry="4.200" fill="#4b2c17"/></svg><p style="left:${x + tw + ara + pw / 2}px;top:${alt + 8}px">${kac(u.boy)}</p><p style="left:${x + tw + ara * 2 + pw + fw / 2}px;top:${alt + 8}px">Fincan, 7 cm</p>`;
  }
  function doldur(id) {
    u = U[id]; pu.textContent = ''; const p = u.p; $('#p-ad').textContent = u.kad; $('#p-tur').textContent = u.tur; $('#p-tur').hidden = !u.tur; $('#p-alt').textContent = p.subtitle; $('#p-kisa').textContent = p.shortDescription;
    $('#p-beden').hidden = p.variants.length < 2; $('#p-beden').innerHTML = p.variants.map(v => `<button type="button" role="radio" data-v="${kac(v.code)}"><b>${kac(v.label)}</b><small>${kac(v.detail)}</small><span>${para(v.price)}</span></button>`).join(''); beden(p.variants[0]);
    $('#p-olcu').innerHTML = (p.dimensions || []).map(t => `<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3h8v18H8zM8 7h3M8 11h4M8 15h3M8 19h4"/></svg><span>${kac(t)}</span></li>`).join('');
    const oz = p.features || [], bk = p.careTips || []; $('#p-ozellik').hidden = !oz.length; $('#p-ozellik ul').innerHTML = oz.map(t => `<li>${kac(t)}</li>`).join(''); $('#p-rehber').hidden = !bk.length; $('#p-rehber dl').innerHTML = bk.map(b => `<dt>${kac(b.label)}</dt><dd>${kac(b.text)}</dd>`).join(''); $('#p-takvim').hidden = !u.gun; $('#p-hikaye').hidden = !p.story; $('#p-hikaye p').textContent = p.story || '';
    $('#p-ozellik').open = $('#p-rehber').open = $('#p-hikaye').open = false; secYaz(); d.classList.toggle('var-foto', u.foto.length > 1);
    $('#sekme').innerHTML = ['urun', 'foto', ...(p.video ? ['su'] : []), ...(u.boy ? ['boy'] : [])].map(k => `<button type="button" data-g="${k}">${k === 'su' && u.selale ? 'Su akışı' : AD[k]}</button>`).join(''); kagit(u.zemin); goruntu('urun'); koy(); $('.bilgi').scrollTop = 0; d.scrollTop = 0;
  }
  function beden(v) { bed = v; $('#p-fiyat').textContent = para(v.price); $('#p-beden').querySelectorAll('button').forEach(b => b.setAttribute('aria-checked', b.dataset.v === v.code)); $('#p-ekle').textContent = 'Sepete ekle'; }
  let ez = 0; function ekle() { kopru.onAddToCart(u.p, bed.code); SES.cal('ekle'); const b = $('#p-ekle'); b.textContent = 'Sepete eklendi'; clearTimeout(ez); ez = setTimeout(() => b.textContent = 'Sepete ekle', 1600); }
  const secYaz = () => $('#p-sec').textContent = VITRIN.secili().includes(u.id) ? 'Seçtiklerimden çıkar' : 'Seçtiklerime ekle';
  /* açılış: raftaki ürün yerinden pencereye uçar */
  function uc(kaynak) { if (AZ || !kaynak) return; const a = kaynak.getBoundingClientRect(), b = pu.getBoundingClientRect(); if (!a.width || !b.width) return; pu.animate([{ transform: `translate(${a.left + a.width / 2 - b.left - b.width / 2}px,${a.bottom - b.bottom}px) scale(${a.height / b.height})` }, { transform: 'none' }], { duration: 950, easing: 'cubic-bezier(.3,.9,.2,1)' }); }
  function ac(id) { onceki = document.activeElement; const p = VITRIN.P().find(p => p.id === id); d.showModal(); doldur(id); uc(p?.b.querySelector('.urun')); if (!AZ) $('.bilgi').animate([{ opacity: 0, transform: 'translateX(24px)' }, { opacity: 1, transform: 'none' }], { duration: 800, delay: 250, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }); SES.cal('acil'); document.documentElement.style.overflow = 'hidden'; }
  function kapa() { if (!d.open) return; clearInterval(akis); vid.pause(); d.close(); }
  d.addEventListener('close', () => { if (!canli) return; clearInterval(akis); vid.pause(); document.documentElement.style.overflow = ''; $('.kagitlar').textContent = ''; SES.cal('kapan'); onceki?.focus?.({ preventScroll: true }); });
  const gez = n => { const L = VITRIN.gorunen().length ? VITRIN.gorunen() : URUN.map(x => x.id), i = L.indexOf(u.id); doldur(L[(i + n + L.length) % L.length]); if (!AZ) pu.animate([{ opacity: 0, transform: `translateX(${n * 60}px)` }, { opacity: 1, transform: 'none' }], { duration: 700, easing: 'cubic-bezier(.16,1,.3,1)' }); SES.cal('gec'); };
  d.addEventListener('click', e => { const t = e.target; if (t.closest('[data-kapat]')) return kapa(); const g = t.closest('[data-gez]'); if (g) return gez(+g.dataset.gez); const s = t.closest('[data-g]'); if (s) { SES.cal('beden'); return goruntu(s.dataset.g); }
    const v = t.closest('[data-v]'); if (v) { SES.cal('beden'); return beden(u.p.variants.find(x => x.code === v.dataset.v)); } const n = t.closest('[data-n]'); if (n) { SES.cal('gec'); return foto(+n.dataset.n); } if (t.closest('[data-sepet]')) { kapa(); return kopru.onOpenCart(); } if (t.id === 'p-ekle') return ekle(); if (t.id === 'p-sec') { const e2 = VITRIN.sec(u.id); SES.cal(e2 ? 'ekle' : 'cikar'); secYaz(); } if (t.id === 'p-takvim') takvim(); });
  d.addEventListener('keydown', e => { if (e.key === 'ArrowRight') gez(1); if (e.key === 'ArrowLeft') gez(-1); }); addEventListener('resize', () => { if (d.open) { boyut(); if (gor === 'boy') olcek(); } });
  /* sulama günü: telefonun ya da bilgisayarın kendi takvimine tekrarlayan hatırlatma */
  function takvim() { const n = new Date(), ay = n.getMonth(), g = u.gun[ay > 2 && ay < 9 ? 0 : 1], b = new Date(n.getTime() + g * 864e5), z = x => x.toISOString().slice(0, 10).replace(/-/g, ''), t = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//vitrin//TR', 'BEGIN:VEVENT', `UID:${u.id}-${n.getTime()}@vitrin`, `DTSTAMP:${n.toISOString().replace(/[-:]|\.\d+/g, '')}`, `DTSTART;VALUE=DATE:${z(b)}`, `RRULE:FREQ=DAILY;INTERVAL=${g}`, `SUMMARY:${u.ad}: suyuna bak`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n'), a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'text/calendar' })); a.download = `sulama-${u.id}.ics`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); $('#p-takvim').textContent = `${g} günde bir hatırlatma indi`; setTimeout(() => $('#p-takvim').textContent = 'Sulama gününü takvime ekle', 4000); }
  /* damla mercek */
  const urunlu = sahne.querySelector('.urunlu'); const tasi = e => { if (gor !== 'urun') return; const r = pu.getBoundingClientRect(), s = sahne.getBoundingClientRect(), x = e.clientX, y = e.clientY, ic = x > r.left - 10 && x < r.right + 10 && y > r.top - 10 && y < r.bottom + 10; ms.classList.toggle('var', ic); urunlu.style.cursor = ic ? 'none' : 'default'; if (!ic) return; const Z = 2.3, M = ms.offsetWidth, L = [...pu.lastElementChild.querySelectorAll('img')].filter(i => getComputedStyle(i).opacity > .5).reverse(); ms.style.left = x - s.left + 'px'; ms.style.top = y - s.top - (e.pointerType === 'touch' ? 90 : 0) + 'px'; const px = M / 2 - (x - r.left) * Z, py = M / 2 - (y - r.top) * Z; ms.style.backgroundColor = getComputedStyle(d).getPropertyValue('--kagit'); if (VITRIN.aksamMi()) ms.style.backgroundColor = '#2b241c'; ms.style.backgroundImage = L.map(i => `url(${i.src})`).join(','); ms.style.backgroundSize = `${r.width * Z}px ${r.height * Z}px`; ms.style.backgroundPosition = `${px}px ${py}px`; };
  urunlu.addEventListener('pointermove', tasi); urunlu.addEventListener('pointerdown', tasi); urunlu.addEventListener('pointerleave', () => ms.classList.remove('var')); urunlu.addEventListener('pointerup', e => { if (e.pointerType === 'touch') ms.classList.remove('var'); });
  return { ac, kapa, doldur, goruntu, yenile: () => { if (d.open && gor === 'boy') olcek(); } };
})();
/* Fanusunu kur: boş cam fanusa gerçek bitki fotoğrafları dikilir. Her bitki kökünden ucuna büyür, sürüklenerek taşınır, resmi indirilir. */
const FANUS = (() => {
  /* ad, görsel, boy (fanus boyuna oran), toprağa gömülme payı, sallanma */
  const T = { ginseng: ['Ginseng', 'f-ginseng', .53, .05], kirmizi: ['Kırmızı antoryum', 'f-kirmizi', .45, .07], pembe: ['Pembe antoryum', 'f-pembe', .38, .10], zeytin: ['Zeytin', 'f-zeytin', .56, .06], vanda: ['Vanda', 'f-vanda', .43, .10], kiraz: ['Ateş kirazı', 'f-kiraz', .43, .05], yosun: ['Yosun', 'f-yosun', .13, .30], top: ['Yosun topu', 'f-top', .46, 0] };
  const d = $('#fanus'), cv = $('#f-cv'), g = cv.getContext('2d'), SLOT = [0, -.44, .44, -.22, .24, -.60, .60], EN = 7, YAS = .70; let S = DEPO.al('fanus', []).filter(s => T[s.t]), V = {}, kase = null, raf = 0, B = null, W, H, o, tut = null, temiz = 0, isik = [];
  const yukle = async n => { const i = new Image(); i.src = `/vitrin/u/${n}.webp?v=8`; await i.decode(); return i; };
  /* büyüme haritası: kökten (yosun topunda zincirin ucundan) sap boyunca uzaklık */
  function harita(im, ust) {
    const w = 120, h = Math.max(20, Math.round(w * im.naturalHeight / im.naturalWidth)), N = w * h, c = document.createElement('canvas'); c.width = w; c.height = h; const z = c.getContext('2d', { willReadFrequently: true }); z.drawImage(im, 0, 0, w, h); const P = z.getImageData(0, 0, w, h).data, D = new Float32Array(N).fill(1e9), C = new Float32Array(N), y0 = ust ? 1 : h - 1;
    for (let i = 0; i < N; i++) { const r = P[i * 4], q = P[i * 4 + 1], b = P[i * 4 + 2]; C[i] = P[i * 4 + 3] < 60 ? 5 : r > q * 1.7 && r > b * 1.4 && r > 110 || b > q * 1.3 ? 2.2 : 1; } for (let x = 0; x < w; x++) D[y0 * w + x] = Math.abs(x - w / 2) * .5;
    for (let n = 0; n < 6; n++) for (let s = 0; s < 4; s++) { const dx = s & 1 ? -1 : 1, dy = s & 2 ? -1 : 1; for (let j = 0; j < h; j++) { const y = dy > 0 ? j : h - 1 - j; for (let i = 0; i < w; i++) { const x = dx > 0 ? i : w - 1 - i, k = y * w + x, a = x - dx >= 0 && x - dx < w, e = y - dy >= 0 && y - dy < h; let v = D[k]; if (a) v = Math.min(v, D[k - dx] + C[k]); if (e) v = Math.min(v, D[k - dy * w] + C[k]); if (a && e) v = Math.min(v, D[k - dy * w - dx] + C[k] * 1.41); D[k] = v; } } }
    let son = 0; for (let i = 0; i < N; i++) if (P[i * 4 + 3] > 60) son = Math.max(son, D[i]); return { w, h, D, son, id: z.createImageData(w, h), c, z };
  }
  /* yosunun üst kenarı: düz kesim yerine düzensiz, yuvarlak bir tepe */
  function kaseKur(im) { const w = im.naturalWidth, h = im.naturalHeight, c = document.createElement('canvas'), m = document.createElement('canvas'); c.width = m.width = w; c.height = m.height = h; const z = m.getContext('2d'); z.filter = 'blur(1.2px)'; z.beginPath(); z.moveTo(-9, h + 9); z.lineTo(-9, h * .27); for (let i = 0; i <= 150; i++) { const x = .03 + .94 * i / 150, u = (x - .5) / .475; z.lineTo(x * w, h * (.27 - .245 * Math.sqrt(Math.max(0, 1 - u * u)) + Math.random() * .022)); } z.lineTo(w + 9, h * .27); z.lineTo(w + 9, h + 9); z.fill(); const g = c.getContext('2d'); g.drawImage(im, 0, 0); g.globalCompositeOperation = 'destination-in'; g.drawImage(m, 0, 0); return c; }
  function buyuyen(v, p) { const m = v.h, X = p * (m.son + 12), q = m.id.data; for (let i = 0; i < m.D.length; i++) { const a = (X - m.D[i]) / 9; q[i * 4 + 3] = a <= 0 ? 0 : a >= 1 ? 255 : a * 255; } m.z.putImageData(m.id, 0, 0); const c = v.tmp ||= document.createElement('canvas'), w = Math.min(520, v.im.naturalWidth), h = Math.round(w * v.im.naturalHeight / v.im.naturalWidth); if (c.width !== w) { c.width = w; c.height = h; } const z = c.getContext('2d'); z.globalCompositeOperation = 'copy'; z.drawImage(v.im, 0, 0, w, h); z.globalCompositeOperation = 'destination-in'; z.drawImage(m.c, 0, 0, w, h); return c; }
  /* fanusun ölçüsü: r yarıçap, tb kasenin altı, ty toprak */
  const olc = (w, h, dar) => { const boy = Math.min(h - (dar ? 330 : 262), w * (dar ? 1.12 : .62)), r = boy / 2.72, kh = 2 * r * 1.04 * kase.height / kase.width * YAS, tb = (dar ? 92 : 40) + 14 + boy; return { r, cx: w / 2, tb, kh, ty: tb - kh * .90, ust: tb - boy, boy }; };
  const boyut = () => { W = d.clientWidth; H = d.clientHeight; o = Math.min(2, devicePixelRatio || 1); cv.width = W * o; cv.height = H * o; B = olc(W, H, W <= 760); };
  const yer = (s, b) => { const [, , k, gom] = T[s.t], v = V[s.t], h = b.boy * k * s.k, w = h * v.im.naturalWidth / v.im.naturalHeight; if (s.t === 'top') return { x: b.cx + s.x * b.r * .5, y: b.ust + b.r * .02, w, h }; return { x: b.cx + s.x * b.r, y: b.ty + b.r * (.10 - s.x * s.x * .02 + (s.on || 0) * .06) - h * (1 - gom), w, h }; };
  const yolu = b => { const { r, cx, ust } = b, a = b.tb - b.kh * .545; const p = new Path2D(); p.moveTo(cx - r, a); p.lineTo(cx - r, ust + r * .98); p.bezierCurveTo(cx - r, ust + r * .36, cx - r * .56, ust, cx, ust); p.bezierCurveTo(cx + r * .56, ust, cx + r, ust + r * .36, cx + r, ust + r * .98); p.lineTo(cx + r, a); return p; };
  function sahne(g, b, t, ak, son) {
    const { r, cx, tb, ust } = b; g.save(); const go = g.createRadialGradient(0, 0, 0, 0, 0, r * 1.2); g.translate(cx, tb); g.scale(1, .10); go.addColorStop(0, 'rgba(40,24,8,.46)'); go.addColorStop(1, 'rgba(40,24,8,0)'); g.fillStyle = go; g.fillRect(-r * 1.3, -r * 1.3, r * 2.6, r * 2.6); g.restore();
    if (ak) { const q = g.createRadialGradient(cx, ust + r * 1.2, 0, cx, ust + r * 1.2, r * 2.3); q.addColorStop(0, 'rgba(255,204,128,.30)'); q.addColorStop(1, 'rgba(255,204,128,0)'); g.fillStyle = q; g.fillRect(cx - r * 2.4, ust - r * 1.2, r * 4.8, r * 4.8); }
    const L = [...S].sort((a, c) => (a.t === 'yosun') - (c.t === 'yosun') || T[c.t][2] - T[a.t][2]);
    for (const s of L) { const v = V[s.t], p = son || AZ || !s.t0 ? 1 : Math.min(1, (t - s.t0) / (s.t === 'yosun' ? 900 : 2600)), e = p * p * (3 - 2 * p), q = yer(s, b), kay = p < 1 ? buyuyen(v, e) : v.im; if (p >= 1) s.t0 = 0; g.save();
      if (s.t === 'top') { g.translate(q.x, q.y); g.rotate(son ? 0 : Math.sin(t / 1100 + s.f) * .035 + (s.sal || 0)); g.scale(s.y, 1); g.drawImage(kay, -q.w / 2, 0, q.w, q.h); } else { g.translate(q.x, q.y + q.h); g.transform(s.y, 0, son ? 0 : Math.sin(t / 1700 + s.f) * .008 + (1 - e) * .06 + (s.sal || 0), 1, 0, 0); g.drawImage(kay, -q.w / 2, -q.h, q.w, q.h); } g.restore(); if (s.sal) s.sal *= .94; }
    g.drawImage(kase, cx - r * 1.04, tb - b.kh, r * 2.08, b.kh);
    for (const s of L) if (s.t === 'yosun' && !(s.t0 && t - s.t0 < 60)) { const v = V.yosun, q = yer(s, b), p = s.t0 && !son ? Math.min(1, (t - s.t0) / 900) : 1; g.globalAlpha = p; g.drawImage(v.im, q.x - q.w / 2, b.ty + r * .015 - q.h * .35, q.w, q.h); g.globalAlpha = 1; }
    const p = yolu(b), c = g.createLinearGradient(cx - r, 0, cx + r, 0); c.addColorStop(0, 'rgba(255,255,255,.34)'); c.addColorStop(.12, 'rgba(255,255,255,.05)'); c.addColorStop(.76, 'rgba(255,255,255,.01)'); c.addColorStop(1, 'rgba(255,255,255,.24)'); g.globalAlpha = ak ? .45 : 1; g.fillStyle = c; g.fill(p); g.lineCap = 'round'; g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = r * .022; g.beginPath(); g.arc(cx, ust + r * .98, r * .85, Math.PI * 1.06, Math.PI * 1.30); g.stroke(); g.globalAlpha = 1; g.strokeStyle = ak ? '#d9b878' : '#a98343'; g.lineWidth = Math.max(1.6, r * .008); g.stroke(p); g.beginPath(); g.arc(cx, ust - r * .045, r * .038, 0, 7); g.stroke();
    /* akşam: camın içinde ateş böcekleri */
    if (ak) for (const f of isik) { const x = cx + Math.sin(t / f.a + f.p) * r * f.x, y = ust + r * (f.y + Math.sin(t / f.b + f.p * 2) * .16), a = .35 + .65 * Math.max(0, Math.sin(t / f.c + f.p * 3)), R = r * .12, q = g.createRadialGradient(x, y, 0, x, y, R); q.addColorStop(0, `rgba(255,246,196,${a})`); q.addColorStop(.18, `rgba(255,220,120,${a * .7})`); q.addColorStop(1, 'rgba(255,200,90,0)'); g.fillStyle = q; g.fillRect(x - R, y - R, 2 * R, 2 * R); }
    /* kaseye asılı etiket */
    const y = $('#f-not').value.trim(); if (y) { const f = Math.max(12, r * .085); g.font = `italic 400 ${f}px ${getComputedStyle(document.documentElement).getPropertyValue('--serif')}`; const w = Math.min(r * 1.5, g.measureText(y).width + f * 2.2), hh = f * 2.1; g.save(); g.translate(cx, tb - b.kh * .30); g.rotate(-.025); g.shadowColor = 'rgba(40,24,8,.35)'; g.shadowBlur = f * .7; g.shadowOffsetY = f * .3; g.fillStyle = '#fbf6ea'; g.fillRect(-w / 2, -hh / 2, w, hh); g.shadowColor = 'transparent'; g.fillStyle = '#8d7044'; g.beginPath(); g.arc(-w / 2 + f * .55, 0, f * .14, 0, 7); g.fill(); g.fillStyle = '#2d2a22'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(y, f * .3, f * .06, w - f * 1.6); g.restore(); }
  }
  function kare(t) { raf = 0; if (!d.open) return; g.setTransform(o, 0, 0, o, 0, 0); g.clearRect(0, 0, W, H); sahne(g, B, t, VITRIN.aksamMi()); if (!AZ || t < temiz) raf = requestAnimationFrame(kare); }
  const ciz = () => { temiz = performance.now() + 60; if (!raf) raf = requestAnimationFrame(kare); };
  function yaz() { const n = S.length; $('#f-yaz').textContent = !n ? 'Aşağıdan bir bitki seç, fanusta büyüsün.' : n >= EN ? 'Fanus doldu. Yer açmak için geri al.' : 'Bitkiyi tutup sağa sola taşıyabilirsin.'; $('#f-geri').disabled = !n; $('#f-indir').disabled = !n; $('#f-tepsi').querySelectorAll('button').forEach(b => b.disabled = n >= EN || b.dataset.t === 'top' && S.some(s => s.t === 'top')); $('#f-isik').textContent = VITRIN.aksamMi() ? 'Gündüz yap' : 'Işığı yak'; }
  const sakla = () => DEPO.koy('fanus', S.map(({ t, x, k, y, f }) => ({ t, x, k, y, f })));
  function dik(t) { if (S.length >= EN || t === 'top' && S.some(s => s.t === 'top')) return; const dolu = S.filter(s => s.t !== 'top').map(s => s.x), x = t === 'top' ? 0 : SLOT.find(q => !dolu.some(z => Math.abs(z - q) < .12)) ?? Math.random() - .5; S.push({ t, x, k: (.92 + Math.random() * .16) * (1 - Math.abs(x) * .42), y: Math.random() < .5 && t !== 'top' ? -1 : 1, f: Math.random() * 6, t0: performance.now() }); S.forEach(s => s.sal = (s.sal || 0) + .015); SES.cal('damla', .16); SES.cal('tara', S.length % 4); sakla(); yaz(); ciz(); }
  /* taşıma */
  const bul = e => { const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; return [...S].sort((a, b) => T[a.t][2] - T[b.t][2]).find(s => { const q = yer(s, B); return Math.abs(x - q.x) < q.w * .36 && y > q.y && y < q.y + q.h; }); };
  cv.addEventListener('pointerdown', e => { const s = bul(e); if (!s) return; tut = { s, x: e.clientX, x0: s.x }; cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing'; });
  cv.addEventListener('pointermove', e => { if (!tut) { if (e.pointerType === 'mouse') cv.style.cursor = bul(e) ? 'grab' : ''; return; } const y = tut.s.x; tut.s.x = Math.max(-.68, Math.min(.68, tut.x0 + (e.clientX - tut.x) / B.r)); tut.s.sal = Math.max(-.14, Math.min(.14, (tut.s.sal || 0) + (tut.s.x - y) * .35)); ciz(); }); const birak = () => { if (tut) { tut = null; cv.style.cursor = ''; sakla(); SES.cal('beden'); } }; cv.addEventListener('pointerup', birak); cv.addEventListener('pointercancel', birak);
  /* 4:5 resim: paylaşmaya hazır */
  function resim() { const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const z = c.getContext('2d'), ak = VITRIN.aksamMi(), R = ODA.teraryumlar; z.fillStyle = R[ak ? 4 : 2]; z.fillRect(0, 0, 1080, 1350); const q = z.createRadialGradient(340, 240, 0, 340, 240, 1100); q.addColorStop(0, ak ? 'rgba(255,214,150,.10)' : 'rgba(255,252,240,.6)'); q.addColorStop(1, 'rgba(255,252,240,0)'); z.fillStyle = q; z.fillRect(0, 0, 1080, 1350); const F = getComputedStyle(document.documentElement).getPropertyValue('--serif'); z.fillStyle = R[ak ? 5 : 3]; z.textAlign = 'center'; z.font = `400 200px ${F}`; const gen = z.measureText(MARKA).width; z.font = `400 ${Math.min(250, 200 * 900 / gen)}px ${F}`; z.textBaseline = 'middle'; z.fillText(MARKA, 540, 178); const b = { ...olc(1080, 1350, false) }, boy = 905, r = boy / 2.72, kh = 2.08 * r * kase.height / kase.width * YAS; Object.assign(b, { r, boy, kh, cx: 540, tb: 1235, ust: 1235 - boy, ty: 1235 - kh * .90 }); sahne(z, b, performance.now(), ak, true); return c; }
  $('#f-indir').onclick = () => resim().toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'fanusum.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); SES.cal('ekle'); $('#f-yaz').textContent = 'Resmi indi. Mağazaya gösterip benzerini sorabilirsin.'; }, 'image/png');
  $('#f-geri').onclick = () => { S.pop(); SES.cal('cikar'); sakla(); yaz(); ciz(); }; $('#f-isik').onclick = () => { SES.cal('salter'); VITRIN.gece(); yaz(); ciz(); }; $('#f-not').addEventListener('input', () => { DEPO.koy('fanus-not', $('#f-not').value); ciz(); });
  $('#f-tepsi').innerHTML = Object.entries(T).map(([k, [ad, im]]) => `<button type="button" data-t="${k}"><img alt="" loading="lazy" src="/vitrin/u/${im}.webp?v=8"><span>${ad.replace(' antoryum', '')}</span></button>`).join(''); $('#f-tepsi').addEventListener('click', e => { const b = e.target.closest('button'); if (b) dik(b.dataset.t); });
  $('#f-tepsi').querySelectorAll('[data-t=kirmizi],[data-t=pembe]').forEach(b => b.setAttribute('aria-label', T[b.dataset.t][0]));
  async function ac() { if (!kase) { const L = await Promise.all([yukle('f-kase'), ...Object.values(T).map(t => yukle(t[1]))]); kase = kaseKur(L[0]); Object.keys(T).forEach((k, i) => V[k] = { im: L[i + 1], h: harita(L[i + 1], k === 'top') }); isik = Array.from({ length: 11 }, () => ({ a: 2300 + Math.random() * 2600, b: 1700 + Math.random() * 2000, c: 700 + Math.random() * 900, p: Math.random() * 6.3, x: .25 + Math.random() * .5, y: .5 + Math.random() * .85 })); } SU.kur(false); $('#f-not').value = DEPO.al('fanus-not', ''); d.showModal(); document.documentElement.style.overflow = 'hidden'; boyut(); yaz(); ciz(); SES.cal('acil'); }
  $('#f-ac').onclick = () => ac(); d.querySelector('[data-fkapat]').onclick = () => d.close(); d.addEventListener('close', () => { if (!canli) return; document.documentElement.style.overflow = ''; SES.cal('kapan'); }); addEventListener('resize', () => { if (d.open) { boyut(); ciz(); } });
  return { ac, dik, resim, bosalt: () => { S = []; sakla(); yaz(); ciz(); }, say: () => S.length };
})();
/* Açılış: bir damla düşer, logo düştüğü yerden yaprak yaprak büyür, üstünden ışık geçer, ad harf harf belirir; sonra logo yerine, sol üste uçar ve raflar iner.
*/
(async () => {
  const el = $('#giris'), cv = el.querySelector('canvas'), g = cv.getContext('2d'), k0 = location.hash.slice(1), kok = document.documentElement;
  const cik = () => { if (!canli) return; kopru.onGirisBitti(); el.hidden = true; kok.classList.remove('acilis'); $('.dev')?.classList.add('hazir'); VITRIN.basla(); };
  if (k0 || AZ || !kopru.giris) { await VITRIN.goster(k0); return cik(); }
  el.hidden = false; kok.classList.add('acilis'); await VITRIN.goster('');
  const am = new Image(), yz = new Image(); am.src = '/vitrin/logo/amblem.webp'; yz.src = '/vitrin/logo/yazi.webp'; try { await Promise.all([am.decode(), yz.decode()]); } catch { return cik(); } if (!canli) return;
  const tuval = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }, S = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, rs = i => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };
  /* büyüme haritası: her noktanın düğüme, logonun kendi kıvrımları boyunca uzaklığı */
  const DUGUM = [.497, .843], GW = 340, GH = Math.round(GW * am.naturalHeight / am.naturalWidth), N = GW * GH, mc = tuval(GW, GH), mg = mc.getContext('2d', { willReadFrequently: true }); mg.imageSmoothingQuality = 'high'; mg.drawImage(am, 0, 0, GW, GH);
  const px = mg.getImageData(0, 0, GW, GH).data, D = new Float32Array(N).fill(1e9), dol = i => px[i * 4 + 3] > 24; let EN = 0;
  { const bx = Math.round(DUGUM[0] * GW), by = Math.round(DUGUM[1] * GH); for (let y = by - 3; y <= by + 3; y++) for (let x = bx - 3; x <= bx + 3; x++) if (dol(y * GW + x)) D[y * GW + x] = 0;
    for (let tur = 0, d = true; d && tur < 40; tur++) { d = false; for (const yon of [1, -1]) for (let j = 0; j < N; j++) { const i = yon > 0 ? j : N - 1 - j; if (!dol(i)) continue; const x = i % GW; let m = D[i]; const bak = (k, c) => { if (k >= 0 && k < N && D[k] + c < m) m = D[k] + c; }; if (x) bak(i - 1, 1); if (x < GW - 1) bak(i + 1, 1); bak(i - GW, 1); bak(i + GW, 1); if (x) { bak(i - GW - 1, 1.414); bak(i + GW - 1, 1.414); } if (x < GW - 1) { bak(i - GW + 1, 1.414); bak(i + GW + 1, 1.414); } if (m < D[i] - .01) { D[i] = m; d = true; } } }
    /* kenardaki yarı saydam noktalar komşusunun zamanını alır */
    for (let i = 0; i < N; i++) if (dol(i) && D[i] < 1e8) EN = Math.max(EN, D[i]); for (let n = 0; n < 2; n++) { const E = D.slice(); for (let i = GW + 1; i < N - GW - 1; i++) if (D[i] > 1e8) { const m = Math.min(D[i - 1], D[i + 1], D[i - GW], D[i + GW]); if (m < 1e8) E[i] = m; } D.set(E); } }
  const id = mg.createImageData(GW, GH), uc = tuval(GW, GH), ug = uc.getContext('2d'), ud = ug.createImageData(GW, GH);
  /* harf sınırları yazi.webp içindeki boşluklardan bulunur */
  const HARF = []; { const c = tuval(608, 65), z = c.getContext('2d', { willReadFrequently: true }); z.drawImage(yz, 0, 0, 608, 65); const d = z.getImageData(0, 0, 608, 65).data; let b = -1; for (let x = 0; x <= 608; x++) { let v = false; if (x < 608) for (let y = 0; y < 65; y++) if (d[(y * 608 + x) * 4 + 3] > 30) { v = true; break; } if (v && b < 0) b = x; if (!v && b >= 0) { HARF.push([Math.max(0, b - 2) / 608, Math.min(608, x + 2) / 608]); b = -1; } } }
  let W, H, o, aw, ah, ax, ay, yw, yh, yx, yy, K, kg, golge, tam;
  function kur() {
    W = innerWidth; H = innerHeight; o = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(W * o); cv.height = Math.round(H * o); const dar = W / H < .85;
    aw = Math.min(W * (dar ? .84 : .56), H * .56 * GW / GH, 900); ah = aw * GH / GW; yw = aw * .90; yh = yw * 130 / 1216; const top = ah + yh * 1.35; ax = (W - aw) / 2 - aw * .008; ay = (H - top) * (dar ? .44 : .47); yx = (W - yw) / 2; yy = ay + ah + yh * .35;
    K = tuval(aw * o, ah * o); kg = K.getContext('2d'); tam = tuval(aw * o, ah * o); const tg = tam.getContext('2d'); tg.imageSmoothingQuality = 'high'; tg.drawImage(am, 0, 0, tam.width, tam.height);
    /* yumuşak gölge: küçültülüp büyütülen kahverengi iz */
    const a = tuval(GW / 5, GH / 5 + 6), z = a.getContext('2d'); z.imageSmoothingQuality = 'high'; z.drawImage(mc.koy || (mc.koy = (() => { const c = tuval(GW, GH); c.getContext('2d').drawImage(am, 0, 0, GW, GH); return c; })()), 0, 0, GW / 5, GH / 5); z.globalCompositeOperation = 'source-in'; z.fillStyle = '#7a5236'; z.fillRect(0, 0, a.width, a.height); golge = a;
  }
  kur(); addEventListener('resize', () => { if (!el.hidden && !bitti) kur(); });
  let t0 = 0, bitti = false, calan = {}; const cal = (k, kosul, f) => { if (kosul && !calan[k]) { calan[k] = 1; f(); } }, NOTA = [220, 246.94, 293.66, 329.63, 369.99, 440];
  const ZER = Array.from({ length: 26 }, (_, i) => ({ d: .1 + rs(i) * .85, a: rs(i + 50) * 6.28, h: .5 + rs(i + 90), r: .7 + rs(i + 130) * 1.7 })), YER = []; for (let n = 0; n < 4000 && YER.length < ZER.length; n++) { const i = Math.floor(rs(n + 200) * N); if (dol(i) && Math.abs(D[i] / EN - ZER[YER.length].d) < .06) YER.push([(i % GW) / GW, Math.floor(i / GW) / GH]); }
  function bitir() {
    if (bitti) return; bitti = true; kopru.onGirisBitti(); const h = $('.marka img').getBoundingClientRect(); el.style.setProperty('--ox', ax + 'px'); el.style.setProperty('--oy', ay + 'px'); el.style.setProperty('--uc', `translate(${h.left - ax}px,${h.top - ay}px) scale(${h.width / aw})`);
    /* logo tam hâliyle ayrı bir resim olarak uçar */
    const u = am; u.alt = ''; u.className = 'g-ucan'; u.style.cssText = `left:${ax}px;top:${ay}px;width:${aw}px;height:${ah}px`; if (t0 && (performance.now() - t0) / 1000 < 3.4) u.classList.add('erken'); el.append(u); u.getBoundingClientRect(); cv.classList.add('sil'); el.classList.add('uc');
    SES.cal('acil'); $('.dev')?.classList.add('hazir'); setTimeout(VITRIN.basla, 450); setTimeout(() => { kok.classList.remove('acilis'); }, 1250); setTimeout(() => { el.hidden = true; }, 1500);
  }
  function kare(n) {
    if (el.hidden || bitti) return; if (!t0) t0 = n; const t = (n - t0) / 1000; g.setTransform(o, 0, 0, o, 0, 0); g.clearRect(0, 0, W, H); const kx = ax + DUGUM[0] * aw, ky = ay + DUGUM[1] * ah, b = S(.62, 3.5, t) * .55 + Math.max(0, Math.min(1, (t - .62) / 2.88)) * .45;
    cal('d', t > .55, () => SES.cal('damla', .2)); cal('a', t > .9, () => SES.cal('tara', 0)); cal('b', t > 2.2, () => SES.cal('tara', 2));
    /* damla */
    if (t < .6) { const u = t / .6, y = ky - H * .34 * (1 - u * u), r = aw * .0075 + 2; g.globalAlpha = Math.min(1, u * 5); const q = g.createLinearGradient(0, y - r * 3, 0, y + r); q.addColorStop(0, '#9fdccf'); q.addColorStop(1, '#12958c'); g.fillStyle = q; g.beginPath(); g.moveTo(kx, y - r * 3.2); g.bezierCurveTo(kx + r * .4, y - r * 1.6, kx + r, y - r * .8, kx + r, y); g.arc(kx, y, r, 0, Math.PI); g.bezierCurveTo(kx - r, y - r * .8, kx - r * .4, y - r * 1.6, kx, y - r * 3.2); g.fill(); g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.arc(kx - r * .35, y - r * .2, r * .24, 0, 7); g.fill(); g.globalAlpha = 1; }
    for (const s of [.58, .8]) { const u = (t - s) / 1.3; if (u > 0 && u < 1) { const e = 1 - (1 - u) ** 3; g.strokeStyle = `rgba(24,140,130,${.38 * (1 - u)})`; g.lineWidth = 1.3; g.beginPath(); g.ellipse(kx, ky, aw * .2 * e, aw * .034 * e, 0, 0, 7); g.stroke(); } }
    /* gölge ve büyüyen logo */
    const gl = S(3.1, 4.4, t); if (gl) { g.globalAlpha = gl * .20; g.imageSmoothingQuality = 'high'; g.drawImage(golge, ax + aw * .006, ay + ah * .028, aw, ah * golge.height / (GH / 5)); g.globalAlpha = 1; }
    if (b > 0) {
      const w = K.width, h = K.height; kg.globalCompositeOperation = 'copy'; kg.drawImage(tam, 0, 0);
      if (b < 1) { const T = b * (EN + 26), d = id.data, e = ud.data; for (let i = 0; i < N; i++) { const v = (T - D[i]) / 15; d[i * 4 + 3] = v <= 0 ? 0 : v >= 1 ? 255 : v * 255; const p = v <= 0 || v > 2.6 ? 0 : v < 1 ? v : 1 - (v - 1) / 1.6; e[i * 4] = 255; e[i * 4 + 1] = 240; e[i * 4 + 2] = 205; e[i * 4 + 3] = p * 215; } mg.putImageData(id, 0, 0); ug.putImageData(ud, 0, 0); kg.imageSmoothingQuality = 'high'; kg.globalCompositeOperation = 'source-atop'; kg.drawImage(uc, 0, 0, w, h); kg.globalCompositeOperation = 'destination-in'; kg.drawImage(mc, 0, 0, w, h); }
      /* geçen ışık */
      const p = (t - 3.5) / 1.15; if (p > 0 && p < 1) { const x = (-.3 + p * 1.6) * w, q = kg.createLinearGradient(x - w * .13, 0, x + w * .13, h * .16); q.addColorStop(0, 'rgba(255,250,232,0)'); q.addColorStop(.5, 'rgba(255,250,232,.80)'); q.addColorStop(1, 'rgba(255,250,232,0)'); kg.globalCompositeOperation = 'source-atop'; kg.fillStyle = q; kg.fillRect(0, 0, w, h); }
      const bu = 1 + (1 - S(.6, 3.9, t)) * .035; g.save(); g.translate(kx, ky); g.scale(bu, bu); g.rotate((1 - S(.6, 3.9, t)) * -.035); g.drawImage(K, ax - kx, ay - ky, aw, ah); g.restore();
    }
    /* yaprak uçlarından kalkan altın tozu */
    YER.forEach((y, i) => { const z = ZER[i], u = (b - z.d) * 1.5 - .02 + Math.max(0, t - 3.5) * .28; if (u <= 0 || u >= 1) return; g.globalAlpha = Math.sin(u * Math.PI) * .75; g.fillStyle = i % 3 ? '#cfa565' : '#4bb3a5'; g.beginPath(); g.arc(ax + y[0] * aw + Math.cos(z.a) * aw * .05 * u + Math.sin(u * 5 + z.a) * 5, ay + y[1] * ah - aw * .10 * u * z.h, z.r, 0, 7); g.fill(); }); g.globalAlpha = 1;
    /* ad: harf harf */
    HARF.forEach((q, i) => { const s = S(0, .75, t - 3.15 - i * .085); if (!s) return; cal('h' + i, i % 2 === 0, () => SES.cal('tel', { f: NOTA[(i / 2) % 6], s: 2, g: .32, x: i * .12 - .5 })); g.globalAlpha = s; const nw = yz.naturalWidth, nh = yz.naturalHeight; g.drawImage(yz, q[0] * nw, 0, (q[1] - q[0]) * nw, nh, yx + q[0] * yw, yy + (1 - s) * yh * .32, (q[1] - q[0]) * yw, yh); }); g.globalAlpha = 1;
    if (t > 5.7) return bitir(); requestAnimationFrame(kare);
  }
  requestAnimationFrame(kare); $('#g-gec').onclick = bitir;
  $('#g-ses').onclick = async () => { if (!SES.acik()) $('#ses').click(); await SES.uyandir(); SES.hazirla([['tara', 0], ['tara', 2], ...NOTA.map(f => ['tel', { f, s: 2 }])]); if (bitti) return; calan = {}; t0 = 0; $('#g-ses').hidden = true; };
  if (import.meta.env.DEV) window.GIRIS = { atla: s => { t0 -= s * 1000; }, ac: bitir };
})();

$('#sepet').onclick = () => kopru.onOpenCart(); $('#yonetim').onclick = () => kopru.onOpenAdmin();
return {
  sepetYaz(n) { const a = $('#sepet-say'), b = $('[data-sepet]'); a.textContent = n; a.hidden = !n; b.hidden = !n; b.textContent = `Sepete git (${n})`; },
  kapat() { canli = false; kes.abort(); VITRIN.birak(); SES.kapat(); const h = document.documentElement; h.classList.remove('vitrinde', 'acilis'); h.style.overflow = ''; h.style.removeProperty('--duvar'); document.body.classList.remove('aksam', 'odak', 'sulu'); kok.textContent = ''; },
};
}
