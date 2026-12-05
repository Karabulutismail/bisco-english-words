// Bisco English Words · yapboz çekirdeği (6 Aralık 2026; dunya/index.html'den buraya taşındı).
// Harita (yapboz defteri, yedek hediye kutusu) ile ders sayfası (bölge dersi sonundaki hediye kutusu) aynı tahtayı ve parçaları çizer.
// Kullanıcı (6 Aralık 2026): "aynı hediye kutusundan hem pul hem de puzzle çıksın ve bunlar aynı animasyonun içinde olsun, şu anda 2 hediye kutusu
// açılıyor gibi oluyor", "puzzle parçaları da sırayla uçarak yerlerine gitsinler çok da hızlı olmadan".
//  - Küçük yapboz (4 × 5 = 20): ilk 20 bölgenin her biri bir parça verir. Büyük yapboz (10 × 10 = 100): her bölge bir parça (premiumda açılır).
//  - k: bölgenin sırası (0'dan; bölge no − 1 sırasıyla). Parçaların resimdeki yeri sabit bir karışık sırayla.
//  - Hediye görüldü kaydı haritanın kaydındadır (bisco-words-dunya → yp). Ders sayfası kutuyu açınca oraya ekler; harita aynı kutuyu ikinci kez açmaz.
window.BiscoYapboz = (function () {
  'use strict';
  const YP = { 20: { r: '../gorseller/yapboz/yapboz-20.jpg', sut: 4, sat: 5 }, 100: { r: '../gorseller/yapboz/yapboz-100.jpg', sut: 10, sat: 10 } };
  const UCRETSIZ = 20;   // ücretsiz bölge sayısı = küçük yapbozun parça sayısı (bu bölgeler 20'lik + 100'lük parça verir)
  const HARITA_KAYIT = 'bisco-words-dunya';
  const rastgele = tohum => () => (tohum = (tohum * 16807) % 2147483647) / 2147483647;
  let siraOnbellek = null;
  function sira() {
    if (!siraOnbellek) {
      const kar = (n, t) => { const a = [...Array(n).keys()], r = rastgele(t); for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
      siraOnbellek = { 20: kar(20, 20261205), 100: kar(100, 5122026) };
    }
    return siraOnbellek;
  }
  // k. bölgenin hediye kutusundaki parçalar: 1–20. bölgede [20'lik, 100'lük], 21. bölgeden sonra [100'lük]
  const parcalarOf = k => (k < UCRETSIZ ? [{ tur: 20, i: sira()[20][k] }] : []).concat(k < 100 ? [{ tur: 100, i: sira()[100][k] }] : []);
  // bitenK: pulu alınmış bölgelerin k listesi → o yapbozun dolu yuvaları
  function dolu(tur, bitenK) {
    const s = new Set();
    if (tur === 20) bitenK.filter(k => k < UCRETSIZ).forEach(k => s.add(sira()[20][k]));
    else bitenK.filter(k => k < 100).forEach(k => s.add(sira()[100][k]));
    return s;
  }
  // Parçalar girintili-çıkıntılı (klasik yapboz): her iç kenarda bir yuvarlak çıkıntı, komşusunda aynı yerde girinti. Çıkıntının yönü tohumlu; dış kenarlar düz.
  const DUGUM = [[37, 0], [40, 0, 42, 3, 40, 7], [36, 15, 42, 22, 50, 22], [58, 22, 64, 15, 60, 7], [58, 3, 60, 0, 63, 0]];   // çıkıntı: (kenar boyunca, dışa doğru) %
  let kenarOnbellek = {}, kimlik = 0;
  function kenarlar(tur) {   // y[r][c]: r. ve r+1. satır arasındaki kenarda çıkıntı aşağı mı (+1) yukarı mı (-1); x[r][c]: c. ve c+1. sütun arası, sağa mı (+1)
    if (!kenarOnbellek[tur]) {
      const t = YP[tur], r = rastgele(tur === 20 ? 7712 : 9100), s = () => r() < .5 ? 1 : -1;
      kenarOnbellek[tur] = { y: [...Array(t.sat - 1)].map(() => [...Array(t.sut)].map(s)), x: [...Array(t.sat)].map(() => [...Array(t.sut - 1)].map(s)) };
    }
    return kenarOnbellek[tur];
  }
  function yol(tur, i) {   // parçanın yolu (tahta koordinatında, hücre 100 birim), saat yönünde
    const t = YP[tur], c = i % t.sut, r = Math.floor(i / t.sut), k = kenarlar(tur), x0 = c * 100, y0 = r * 100;
    const kenar = (ax, ay, ux, uy, s) => {   // (ax,ay)'dan u yönünde 100 birim; s: +1 dışa çıkıntı, -1 içe girinti, 0 düz
      if (!s) return ` L${ax + ux * 100} ${ay + uy * 100}`;
      const nx = uy * s, ny = -ux * s, p = (a, d) => `${(ax + ux * a + nx * d).toFixed(1)} ${(ay + uy * a + ny * d).toFixed(1)}`;
      return ` L${p(37, 0)}` + DUGUM.slice(1).map(q => ` C${p(q[0], q[1])} ${p(q[2], q[3])} ${p(q[4], q[5])}`).join('') + ` L${ax + ux * 100} ${ay + uy * 100}`;
    };
    const ust = r === 0 ? 0 : -k.y[r - 1][c], alt = r === t.sat - 1 ? 0 : k.y[r][c];
    const sol = c === 0 ? 0 : -k.x[r][c - 1], sag = c === t.sut - 1 ? 0 : k.x[r][c];
    return `M${x0} ${y0}` + kenar(x0, y0, 1, 0, ust) + kenar(x0 + 100, y0, 0, 1, sag) + kenar(x0 + 100, y0 + 100, -1, 0, alt) + kenar(x0, y0 + 100, 0, -1, sol) + 'Z';
  }
  // Tahta: kazanılmamış yuva boştur (yalnızca tahta zemini ve parça çizgisi); resim yalnızca kazanılan parçalarda görünür.
  // yeni: henüz yerine oturmamış (gizli) parçalar; d.parca(i) ile açılır, d.yuva(i) yuvanın ekrandaki merkezini ve hücre genişliğini verir.
  function tahta(tur, doluS, yeni) {
    const t = YP[tur], W = t.sut * 100, H = t.sat * 100, n = ++kimlik, img = `href="${t.r}" width="${W}" height="${H}" preserveAspectRatio="none"`;
    let tanim = '', renkli = '', cizgi = '';
    for (let i = 0; i < t.sut * t.sat; i++) {
      const y = yol(tur, i);
      tanim += `<clipPath id="ypk${n}-${i}"><path d="${y}"/></clipPath>`;
      const gri = !doluS.has(i) || (yeni && yeni.has(i));
      renkli += `<g class="yp-p${gri ? ' gri' : ''}" data-i="${i}"><image ${img} clip-path="url(#ypk${n}-${i})"/></g>`;
      cizgi += `<path d="${y}"/>`;
    }
    const d = document.createElement('div'); d.className = 'yp-tahta t' + tur; d.style.aspectRatio = `${t.sut} / ${t.sat}`;
    d.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs>${tanim}</defs>${renkli}<g class="yp-cizgi">${cizgi}</g></svg>`;
    d.parca = i => d.querySelector(`.yp-p[data-i="${i}"]`);
    d.yuva = i => { const r = d.getBoundingClientRect(), c = i % t.sut, s = Math.floor(i / t.sut);
      return { x: r.left + (c + .5) * r.width / t.sut, y: r.top + (s + .5) * r.height / t.sat, w: r.width / t.sut }; };
    return d;
  }
  // tek parça (hediye kutusundan çıkan): tahtadaki biçimin aynısı (çıkıntılarda komşu parçanın resmi görünür). viewBox 152 birim, hücre 100 birim.
  function parcaSvg(tur, i, bos) {   // bos: resimsiz düz parça (sayaçta henüz parça kazanılmamışsa)
    const t = YP[tur], c = i % t.sut, r = Math.floor(i / t.sut), id = 'ypt' + (++kimlik), y = yol(tur, i);
    if (bos) return `<svg class="yp-parca" viewBox="${c * 100 - 26} ${r * 100 - 26} 152 152"><path d="${y}" fill="#E2A253" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></svg>`;
    return `<svg class="yp-parca" viewBox="${c * 100 - 26} ${r * 100 - 26} 152 152"><defs><clipPath id="${id}"><path d="${y}"/></clipPath></defs>` +
      `<image href="${t.r}" width="${t.sut * 100}" height="${t.sat * 100}" preserveAspectRatio="none" clip-path="url(#${id})"/>` +
      `<path d="${y}" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></svg>`;
  }
  // parça uçuşu: kutudan çıkan parça (kaynak öğe) yavaşça kendi yuvasına süzülür, yuvanın boyuna küçülür; varınca yuva renklenir.
  // sure: ms (kullanıcı: "çok da hızlı olmadan")
  function parcaUcur(kaynak, tahtaEl, i, sure) {
    sure = sure || 1300;
    const a = kaynak.getBoundingClientRect(), y = tahtaEl.yuva(i);
    const hucre = a.width * 100 / 152, olcek = y.w / hucre;
    const dx = y.x - (a.left + a.width / 2), dy = y.y - (a.top + a.height / 2);
    kaynak.style.animation = 'none';
    const an = kaynak.animate([
      { transform: 'translate(0,0) scale(1) rotate(0deg)' },
      { transform: `translate(${dx * .45}px,${dy * .45 - 50}px) scale(${(1 + olcek) / 2 * 1.15}) rotate(-12deg)`, offset: .45 },
      { transform: `translate(${dx}px,${dy}px) scale(${olcek}) rotate(0deg)` }
    ], { duration: sure, easing: 'ease-in-out', fill: 'forwards' });
    return an.finished.catch(() => {}).then(() => {
      kaynak.style.visibility = 'hidden';
      const p = tahtaEl.parca(i); if (p) { p.classList.remove('gri'); p.classList.add('yeni'); }
    });
  }
  // haritanın kaydına "bu bölgenin hediyesi görüldü" yazar. Kayıtta yp yoksa (özellikten önceki oyuncu) dokunulmaz: harita o zaman bütün pulları görülmüş sayar.
  function goruldu(k) {
    try { const v = JSON.parse(localStorage.getItem(HARITA_KAYIT) || 'null'); if (!v || !Array.isArray(v.yp)) return;
      if (!v.yp.includes(k)) { v.yp.push(k); localStorage.setItem(HARITA_KAYIT, JSON.stringify(v)); } } catch (e) {}
  }
  function stil() {
    if (document.getElementById('yp-stil')) return;
    const s = document.createElement('style'); s.id = 'yp-stil';
    s.textContent = `
.yp-tahta{position:relative;border-radius:6px;overflow:hidden;box-shadow:0 0 0 2px #7A4A1E;background:#EDE3D2}
.yp-tahta svg{display:block;width:100%;height:100%;overflow:visible}
.yp-p{transition:opacity 1s;transform-box:fill-box;transform-origin:center}
.yp-p.gri{opacity:0}
.yp-p.yeni{animation:ypYeni 1.6s ease-out both}
@keyframes ypYeni{0%{opacity:0;transform:scale(1)}40%{opacity:1;transform:scale(1.25);filter:brightness(1.4)}100%{opacity:1;transform:scale(1);filter:none}}
.yp-cizgi path{fill:none;stroke:rgba(70,40,15,.4);stroke-width:.7;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.yp-parca{overflow:visible;filter:drop-shadow(0 5px 4px rgba(0,0,0,.35))}`;
    // .yp-cizgi: 5 Aralık 2026, kullanıcı: "çizgiler daha ince olsun ki resim bütününe bakınca gözü rahatsız etmesin" (1,6 → 0,7)
    document.head.appendChild(s);
  }
  stil();
  return { YP, UCRETSIZ, sira, parcalarOf, dolu, yol, tahta, parcaSvg, parcaUcur, goruldu };
})();
