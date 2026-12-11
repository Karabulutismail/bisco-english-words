// Bisco English Words · çevrimdışı çalışma (3 Aralık 2026). Kullanıcı: "Evet, çevrimdışı yap".
// github-yayini.ps1 bu şablondan yayın klasörüne sw.js yazar (b71628aed34c ve ['app/kelime/liste.js', 'app/yol-plani/bolgeler-veri.js', 'arsiv/ses/kelime/Frankie/manifest.js', 'arsiv/ses/kelime/Lila/manifest.js', 'arsiv/ses/kelime/manifest.js', 'arsiv/ses/kelime/Puck/manifest.js', 'arsiv/ses/soz/Frankie/manifest.js', 'arsiv/ses/soz/Lila/manifest.20261210-bul.eski.js', 'arsiv/ses/soz/Lila/manifest.js', 'arsiv/ses/soz/manifest.js', 'arsiv/ses/yonerge/liste.js', 'arsiv/ses/yonerge/manifest.js', 'ceviriler/ar.js', 'ceviriler/az.js', 'ceviriler/bn.js', 'ceviriler/de.js', 'ceviriler/es.js', 'ceviriler/fa.js', 'ceviriler/fr.js', 'ceviriler/hi.js', 'ceviriler/id.js', 'ceviriler/it.js', 'ceviriler/ja.js', 'ceviriler/kk.js', 'ceviriler/ko.js', 'ceviriler/ms.js', 'ceviriler/nl.js', 'ceviriler/pl.js', 'ceviriler/pt.js', 'ceviriler/ru.js', 'ceviriler/th.js', 'ceviriler/uk.js', 'ceviriler/ur.js', 'ceviriler/uz.js', 'ceviriler/vi.js', 'ceviriler/zh.js', 'cumleler/cumleler.js', 'ders/index.html', 'dunya/index.html', 'gorseller/harita/kapilar.js', 'gorseller/harita/liste.js', 'gorseller/sayfalar/sahneler.js', 'gosteri/index.html', 'index.html', 'ortak/arayuz-yazilari.js', 'ortak/ayarlar.js', 'ortak/dil.js', 'ortak/gelistirme.js', 'ortak/gosteri.js', 'ortak/hikaye.js', 'ortak/karakter-hareket.js', 'ortak/karakterler.js', 'ortak/kid-animasyon.js', 'ortak/muzik.js', 'ortak/premium.js', 'ortak/rehber.js', 'ortak/sahne-sayfa.js', 'ortak/ses-secimi.js', 'ortak/veli-yazilari.js', 'ortak/yapboz.js', 'ortak/yeni-baslangic.js', 'yol-plani/bolgeler-ek-veri.js', 'yol-plani/ders-plani-veri.js'] doldurulur); yayındaki sw.js elle düzeltilmez.
// - Kod (sayfalar, .js): önce internet (en çok 4 sn), olmazsa cihazdaki kopya. Kabuk dosyaları kurulumda bir kez iner.
// - Resim ve ses: ilk görüldüğünde iner ve saklanır; sonra cihazdan gelir, internet varken arada bir yenisi alınır.
//   Ses öğesi parça (Range) isterse saklanan dosyadan parça (206) verilir (Safari bunu ister).
// - Konuşma modeli (.tar.gz, 39 MB) burada saklanmaz: Vosk ilk inişte kendisi cihaza (IndexedDB) yazar, sonra internetsiz açar.
// - Video (.mp4) şimdilik kapalı; saklanmaz.
// Hiçbir veri dışarı gönderilmez; yalnızca uygulamanın kendi dosyaları saklanır.
'use strict';
const SURUM = 'b71628aed34c';
const KABUK = ['app/kelime/liste.js', 'app/yol-plani/bolgeler-veri.js', 'arsiv/ses/kelime/Frankie/manifest.js', 'arsiv/ses/kelime/Lila/manifest.js', 'arsiv/ses/kelime/manifest.js', 'arsiv/ses/kelime/Puck/manifest.js', 'arsiv/ses/soz/Frankie/manifest.js', 'arsiv/ses/soz/Lila/manifest.20261210-bul.eski.js', 'arsiv/ses/soz/Lila/manifest.js', 'arsiv/ses/soz/manifest.js', 'arsiv/ses/yonerge/liste.js', 'arsiv/ses/yonerge/manifest.js', 'ceviriler/ar.js', 'ceviriler/az.js', 'ceviriler/bn.js', 'ceviriler/de.js', 'ceviriler/es.js', 'ceviriler/fa.js', 'ceviriler/fr.js', 'ceviriler/hi.js', 'ceviriler/id.js', 'ceviriler/it.js', 'ceviriler/ja.js', 'ceviriler/kk.js', 'ceviriler/ko.js', 'ceviriler/ms.js', 'ceviriler/nl.js', 'ceviriler/pl.js', 'ceviriler/pt.js', 'ceviriler/ru.js', 'ceviriler/th.js', 'ceviriler/uk.js', 'ceviriler/ur.js', 'ceviriler/uz.js', 'ceviriler/vi.js', 'ceviriler/zh.js', 'cumleler/cumleler.js', 'ders/index.html', 'dunya/index.html', 'gorseller/harita/kapilar.js', 'gorseller/harita/liste.js', 'gorseller/sayfalar/sahneler.js', 'gosteri/index.html', 'index.html', 'ortak/arayuz-yazilari.js', 'ortak/ayarlar.js', 'ortak/dil.js', 'ortak/gelistirme.js', 'ortak/gosteri.js', 'ortak/hikaye.js', 'ortak/karakter-hareket.js', 'ortak/karakterler.js', 'ortak/kid-animasyon.js', 'ortak/muzik.js', 'ortak/premium.js', 'ortak/rehber.js', 'ortak/sahne-sayfa.js', 'ortak/ses-secimi.js', 'ortak/veli-yazilari.js', 'ortak/yapboz.js', 'ortak/yeni-baslangic.js', 'yol-plani/bolgeler-ek-veri.js', 'yol-plani/ders-plani-veri.js'];
// bütün temalarda kullanılan resim ve sesler (yönerge ve övgü sesleri, karakterler, Kid animasyonu, simgeler): ilk "sakla" bildiriminde arka planda bir kez iner
const ORTAK = ['app/karakter/biscoaunt.png', 'app/karakter/biscoaunt-jump.png', 'app/karakter/biscoaunt-point.png', 'app/karakter/biscoaunt-walk.png', 'app/karakter/biscobrother.png', 'app/karakter/biscobrother-jump.png', 'app/karakter/biscobrother-point.png', 'app/karakter/biscobrother-walk.png', 'app/karakter/biscocousin.png', 'app/karakter/biscocousin-point.png', 'app/karakter/biscocousin-walk.png', 'app/karakter/biscodad.png', 'app/karakter/biscodad-jump.png', 'app/karakter/biscodad-point.png', 'app/karakter/biscodad-walk.png', 'app/karakter/biscograndma.png', 'app/karakter/biscograndma-jump.png', 'app/karakter/biscograndma-walk.png', 'app/karakter/biscograndpa.png', 'app/karakter/biscograndpa-jump.png', 'app/karakter/biscograndpa-walk.png', 'app/karakter/biscokid.png', 'app/karakter/biscokid-jump.png', 'app/karakter/biscokid-sad.png', 'app/karakter/biscokid-think.png', 'app/karakter/biscokid-walk.png', 'app/karakter/biscomom.png', 'app/karakter/biscomom-jump.png', 'app/karakter/biscomom-point.png', 'app/karakter/biscomom-walk.png', 'app/karakter/biscosister.png', 'app/karakter/biscosister-jump.png', 'app/karakter/biscosister-point.png', 'app/karakter/biscosister-walk.png', 'app/karakter/biscouncle.png', 'app/karakter/biscouncle-jump.png', 'app/karakter/biscouncle-point.png', 'app/karakter/biscouncle-walk.png', 'arsiv/ses/soz/a-new-word.m4a', 'arsiv/ses/soz/awesome.m4a', 'arsiv/ses/soz/find-the-pairs.m4a', 'arsiv/ses/soz/great-job.m4a', 'arsiv/ses/soz/keep-going.m4a', 'arsiv/ses/soz/lets-go.m4a', 'arsiv/ses/soz/Lila/a-new-word.m4a', 'arsiv/ses/soz/Lila/awesome.m4a', 'arsiv/ses/soz/Lila/daha-yildiz.m4a', 'arsiv/ses/soz/Lila/find-the-pairs.m4a', 'arsiv/ses/soz/Lila/great-job.m4a', 'arsiv/ses/soz/Lila/keep-going.m4a', 'arsiv/ses/soz/Lila/kimi-secersin.m4a', 'arsiv/ses/soz/Lila/konus-sira.m4a', 'arsiv/ses/soz/Lila/lets-go.m4a', 'arsiv/ses/soz/Lila/listen.m4a', 'arsiv/ses/soz/Lila/look.m4a', 'arsiv/ses/soz/Lila/look-here.m4a', 'arsiv/ses/soz/Lila/new-page.m4a', 'arsiv/ses/soz/Lila/pul-1.m4a', 'arsiv/ses/soz/Lila/pul-10.m4a', 'arsiv/ses/soz/Lila/pul-100.m4a', 'arsiv/ses/soz/Lila/pul-11.m4a', 'arsiv/ses/soz/Lila/pul-12.m4a', 'arsiv/ses/soz/Lila/pul-13.m4a', 'arsiv/ses/soz/Lila/pul-14.m4a', 'arsiv/ses/soz/Lila/pul-15.m4a', 'arsiv/ses/soz/Lila/pul-16.m4a', 'arsiv/ses/soz/Lila/pul-17.m4a', 'arsiv/ses/soz/Lila/pul-18.m4a', 'arsiv/ses/soz/Lila/pul-19.m4a', 'arsiv/ses/soz/Lila/pul-2.m4a', 'arsiv/ses/soz/Lila/pul-20.m4a', 'arsiv/ses/soz/Lila/pul-21.m4a', 'arsiv/ses/soz/Lila/pul-22.m4a', 'arsiv/ses/soz/Lila/pul-23.m4a', 'arsiv/ses/soz/Lila/pul-24.m4a', 'arsiv/ses/soz/Lila/pul-25.m4a', 'arsiv/ses/soz/Lila/pul-26.m4a', 'arsiv/ses/soz/Lila/pul-27.m4a', 'arsiv/ses/soz/Lila/pul-28.m4a', 'arsiv/ses/soz/Lila/pul-29.m4a', 'arsiv/ses/soz/Lila/pul-3.m4a', 'arsiv/ses/soz/Lila/pul-30.m4a', 'arsiv/ses/soz/Lila/pul-31.m4a', 'arsiv/ses/soz/Lila/pul-32.m4a', 'arsiv/ses/soz/Lila/pul-33.m4a', 'arsiv/ses/soz/Lila/pul-34.m4a', 'arsiv/ses/soz/Lila/pul-35.m4a', 'arsiv/ses/soz/Lila/pul-36.m4a', 'arsiv/ses/soz/Lila/pul-37.m4a', 'arsiv/ses/soz/Lila/pul-38.m4a', 'arsiv/ses/soz/Lila/pul-39.m4a', 'arsiv/ses/soz/Lila/pul-4.m4a', 'arsiv/ses/soz/Lila/pul-40.m4a', 'arsiv/ses/soz/Lila/pul-41.m4a', 'arsiv/ses/soz/Lila/pul-42.m4a', 'arsiv/ses/soz/Lila/pul-43.m4a', 'arsiv/ses/soz/Lila/pul-44.m4a', 'arsiv/ses/soz/Lila/pul-45.m4a', 'arsiv/ses/soz/Lila/pul-46.m4a', 'arsiv/ses/soz/Lila/pul-47.m4a', 'arsiv/ses/soz/Lila/pul-48.m4a', 'arsiv/ses/soz/Lila/pul-49.m4a', 'arsiv/ses/soz/Lila/pul-5.m4a', 'arsiv/ses/soz/Lila/pul-50.m4a', 'arsiv/ses/soz/Lila/pul-51.m4a', 'arsiv/ses/soz/Lila/pul-52.m4a', 'arsiv/ses/soz/Lila/pul-53.m4a', 'arsiv/ses/soz/Lila/pul-54.m4a', 'arsiv/ses/soz/Lila/pul-55.m4a', 'arsiv/ses/soz/Lila/pul-56.m4a', 'arsiv/ses/soz/Lila/pul-57.m4a', 'arsiv/ses/soz/Lila/pul-58.m4a', 'arsiv/ses/soz/Lila/pul-59.m4a', 'arsiv/ses/soz/Lila/pul-6.m4a', 'arsiv/ses/soz/Lila/pul-60.m4a', 'arsiv/ses/soz/Lila/pul-61.m4a', 'arsiv/ses/soz/Lila/pul-62.m4a', 'arsiv/ses/soz/Lila/pul-63.m4a', 'arsiv/ses/soz/Lila/pul-64.m4a', 'arsiv/ses/soz/Lila/pul-65.m4a', 'arsiv/ses/soz/Lila/pul-66.m4a', 'arsiv/ses/soz/Lila/pul-67.m4a', 'arsiv/ses/soz/Lila/pul-68.m4a', 'arsiv/ses/soz/Lila/pul-69.m4a', 'arsiv/ses/soz/Lila/pul-7.m4a', 'arsiv/ses/soz/Lila/pul-70.m4a', 'arsiv/ses/soz/Lila/pul-71.m4a', 'arsiv/ses/soz/Lila/pul-72.m4a', 'arsiv/ses/soz/Lila/pul-73.m4a', 'arsiv/ses/soz/Lila/pul-74.m4a', 'arsiv/ses/soz/Lila/pul-75.m4a', 'arsiv/ses/soz/Lila/pul-76.m4a', 'arsiv/ses/soz/Lila/pul-77.m4a', 'arsiv/ses/soz/Lila/pul-78.m4a', 'arsiv/ses/soz/Lila/pul-79.m4a', 'arsiv/ses/soz/Lila/pul-8.m4a', 'arsiv/ses/soz/Lila/pul-80.m4a', 'arsiv/ses/soz/Lila/pul-81.m4a', 'arsiv/ses/soz/Lila/pul-82.m4a', 'arsiv/ses/soz/Lila/pul-83.m4a', 'arsiv/ses/soz/Lila/pul-84.m4a', 'arsiv/ses/soz/Lila/pul-85.m4a', 'arsiv/ses/soz/Lila/pul-86.m4a', 'arsiv/ses/soz/Lila/pul-87.m4a', 'arsiv/ses/soz/Lila/pul-88.m4a', 'arsiv/ses/soz/Lila/pul-89.m4a', 'arsiv/ses/soz/Lila/pul-9.m4a', 'arsiv/ses/soz/Lila/pul-90.m4a', 'arsiv/ses/soz/Lila/pul-91.m4a', 'arsiv/ses/soz/Lila/pul-92.m4a', 'arsiv/ses/soz/Lila/pul-93.m4a', 'arsiv/ses/soz/Lila/pul-94.m4a', 'arsiv/ses/soz/Lila/pul-95.m4a', 'arsiv/ses/soz/Lila/pul-96.m4a', 'arsiv/ses/soz/Lila/pul-97.m4a', 'arsiv/ses/soz/Lila/pul-98.m4a', 'arsiv/ses/soz/Lila/pul-99.m4a', 'arsiv/ses/soz/Lila/rehber-bul.m4a', 'arsiv/ses/soz/Lila/rehber-cikis.m4a', 'arsiv/ses/soz/Lila/rehber-cumle-bosluk.m4a', 'arsiv/ses/soz/Lila/rehber-cumle-diz.m4a', 'arsiv/ses/soz/Lila/rehber-cumle-gor.m4a', 'arsiv/ses/soz/Lila/rehber-cumle-sec.m4a', 'arsiv/ses/soz/Lila/rehber-devam.m4a', 'arsiv/ses/soz/Lila/rehber-harita.m4a', 'arsiv/ses/soz/Lila/rehber-hizli.m4a', 'arsiv/ses/soz/Lila/rehber-konus.m4a', 'arsiv/ses/soz/Lila/rehber-onay.m4a', 'arsiv/ses/soz/Lila/rehber-oyna.m4a', 'arsiv/ses/soz/Lila/rehber-sayfa.m4a', 'arsiv/ses/soz/Lila/rehber-sayfa-kalan.m4a', 'arsiv/ses/soz/Lila/rehber-tekrar.m4a', 'arsiv/ses/soz/Lila/rehber-tur1.m4a', 'arsiv/ses/soz/Lila/rehber-tur10.m4a', 'arsiv/ses/soz/Lila/rehber-tur11.m4a', 'arsiv/ses/soz/Lila/rehber-tur2.m4a', 'arsiv/ses/soz/Lila/rehber-tur3.m4a', 'arsiv/ses/soz/Lila/rehber-tur4.m4a', 'arsiv/ses/soz/Lila/rehber-tur6.m4a', 'arsiv/ses/soz/Lila/rehber-tur7.m4a', 'arsiv/ses/soz/Lila/rehber-tur8.m4a', 'arsiv/ses/soz/Lila/rehber-tur9.m4a', 'arsiv/ses/soz/Lila/super.m4a', 'arsiv/ses/soz/Lila/tap-and-listen.m4a', 'arsiv/ses/soz/Lila/try-again.m4a', 'arsiv/ses/soz/Lila/well-done.m4a', 'arsiv/ses/soz/Lila/yeni-arkadas.m4a', 'arsiv/ses/soz/Lila/yes-or-no.m4a', 'arsiv/ses/soz/Lila/you-did-it.m4a', 'arsiv/ses/soz/Lila/you-got-it.m4a', 'arsiv/ses/soz/listen.m4a', 'arsiv/ses/soz/look.m4a', 'arsiv/ses/soz/look-here.m4a', 'arsiv/ses/soz/new-page.m4a', 'arsiv/ses/soz/rehber-cikis.m4a', 'arsiv/ses/soz/rehber-cumle-bosluk.m4a', 'arsiv/ses/soz/rehber-cumle-diz.m4a', 'arsiv/ses/soz/rehber-cumle-gor.m4a', 'arsiv/ses/soz/rehber-cumle-sec.m4a', 'arsiv/ses/soz/rehber-devam.m4a', 'arsiv/ses/soz/rehber-harita.m4a', 'arsiv/ses/soz/rehber-hizli.m4a', 'arsiv/ses/soz/rehber-konus.m4a', 'arsiv/ses/soz/rehber-onay.m4a', 'arsiv/ses/soz/rehber-oyna.m4a', 'arsiv/ses/soz/rehber-sayfa.m4a', 'arsiv/ses/soz/rehber-sayfa-kalan.m4a', 'arsiv/ses/soz/rehber-tekrar.m4a', 'arsiv/ses/soz/rehber-tur1.m4a', 'arsiv/ses/soz/rehber-tur10.m4a', 'arsiv/ses/soz/rehber-tur11.m4a', 'arsiv/ses/soz/rehber-tur2.m4a', 'arsiv/ses/soz/rehber-tur3.m4a', 'arsiv/ses/soz/rehber-tur4.m4a', 'arsiv/ses/soz/rehber-tur6.m4a', 'arsiv/ses/soz/rehber-tur7.m4a', 'arsiv/ses/soz/rehber-tur8.m4a', 'arsiv/ses/soz/rehber-tur9.m4a', 'arsiv/ses/soz/super.m4a', 'arsiv/ses/soz/tap-and-listen.m4a', 'arsiv/ses/soz/try-again.m4a', 'arsiv/ses/soz/well-done.m4a', 'arsiv/ses/soz/yes-or-no.m4a', 'arsiv/ses/soz/you-did-it.m4a', 'arsiv/ses/soz/you-got-it.m4a', 'gorseller/arkadaslar/alien.20261211.eski.webp', 'gorseller/arkadaslar/alien.webp', 'gorseller/arkadaslar/apple.webp', 'gorseller/arkadaslar/astronaut.webp', 'gorseller/arkadaslar/baker.webp', 'gorseller/arkadaslar/bear.webp', 'gorseller/arkadaslar/bee.20261211.eski.webp', 'gorseller/arkadaslar/bee.webp', 'gorseller/arkadaslar/builder.webp', 'gorseller/arkadaslar/butterfly.webp', 'gorseller/arkadaslar/cat.webp', 'gorseller/arkadaslar/cloud.webp', 'gorseller/arkadaslar/cook.webp', 'gorseller/arkadaslar/cupcake.webp', 'gorseller/arkadaslar/dancer.webp', 'gorseller/arkadaslar/doctor.webp', 'gorseller/arkadaslar/dog.webp', 'gorseller/arkadaslar/dragon.webp', 'gorseller/arkadaslar/farmer.webp', 'gorseller/arkadaslar/firefighter.webp', 'gorseller/arkadaslar/flower.webp', 'gorseller/arkadaslar/heart.webp', 'gorseller/arkadaslar/hero.webp', 'gorseller/arkadaslar/king.webp', 'gorseller/arkadaslar/moon.webp', 'gorseller/arkadaslar/octopus.20261211.eski.webp', 'gorseller/arkadaslar/octopus.webp', 'gorseller/arkadaslar/owl.webp', 'gorseller/arkadaslar/painter.webp', 'gorseller/arkadaslar/penguin.webp', 'gorseller/arkadaslar/pilot.webp', 'gorseller/arkadaslar/police-officer.webp', 'gorseller/arkadaslar/queen.webp', 'gorseller/arkadaslar/rabbit.webp', 'gorseller/arkadaslar/robot.20261211.eski.webp', 'gorseller/arkadaslar/robot.webp', 'gorseller/arkadaslar/scientist.webp', 'gorseller/arkadaslar/shell.webp', 'gorseller/arkadaslar/singer.webp', 'gorseller/arkadaslar/snowflake.webp', 'gorseller/arkadaslar/snowman.webp', 'gorseller/arkadaslar/star.20261211.eski.webp', 'gorseller/arkadaslar/star.webp', 'gorseller/arkadaslar/sun.webp', 'gorseller/arkadaslar/teacher.webp', 'gorseller/arkadaslar/turtle.webp', 'gorseller/arkadaslar/vet.webp', 'gorseller/karakterler/biscocousin-cheer.png', 'gorseller/karakterler/biscocousin-clap.png', 'gorseller/karakterler/biscomom-mikrofon.png', 'gorseller/kid-animasyon/kid-alkis.webp', 'gorseller/kid-animasyon/kid-dusun.webp', 'gorseller/kid-animasyon/kid-hopla.webp', 'gorseller/kid-animasyon/kid-silk.webp', 'gorseller/kid-animasyon/kid-zipla.webp', 'gorseller/logo/biscoenglish-master-logo-800.png', 'gorseller/rehber/eldiven.png', 'gorseller/simge/begen.png', 'gorseller/simge/begenme.png', 'gorseller/simge/have.png', 'gorseller/simge/ileri.png', 'gorseller/simge/kol.png', 'gorseller/simge/love.png', 'gorseller/simge/oynat.png', 'gorseller/simge/oynat-turuncu.png', 'gorseller/simge/renk-lekesi-turkuaz.png', 'gorseller/simge/tekrar.png'];
let ortakIstendi = false;
const KOD_CEP = 'bisco-kod-1', MEDYA_CEP = 'bisco-medya-1';
const KOK = new URL('./', self.location).href;

function anahtar(u) {
  const x = new URL(u); x.search = ''; x.hash = '';
  if (x.pathname.endsWith('/')) x.pathname += 'index.html';
  return x.href;
}

self.addEventListener('install', e => {
  e.waitUntil(caches.open(KOD_CEP).then(c => Promise.all(KABUK.map(u =>
    fetch(new Request(KOK + u, { cache: 'reload' })).then(y => { if (!y.ok) throw new Error(u + ' ' + y.status); return c.put(KOK + u, y); })
  ))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('bisco-') && k !== KOD_CEP && k !== MEDYA_CEP).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(KOK)) return;
  const yol = new URL(r.url).pathname;
  if (/\.(tar\.gz|mp4)$/i.test(yol)) return;
  if (r.mode === 'navigate' || yol.endsWith('/') || /\.(html|js|json|webmanifest)$/i.test(yol)) e.respondWith(agOnce(r));
  else e.respondWith(cepOnce(r, e));
});

// İlk açılışta sayfa, service worker kurulmadan önce yüklediği dosyaları buraya bildirir (performance kaydı); eksik olanlar saklanır.
self.addEventListener('message', e => {
  const d = e.data || {};
  if (!Array.isArray(d.sakla)) return;
  const liste = d.sakla.slice(0, 500);
  if (!ortakIstendi) { ortakIstendi = true; ORTAK.forEach(u => liste.push(KOK + u)); }
  e.waitUntil(Promise.all(liste.map(u => {
    if (typeof u !== 'string' || !u.startsWith(KOK)) return;
    const yol = new URL(u).pathname;
    if (/\.(tar\.gz|mp4)$/i.test(yol)) return;
    const k = anahtar(u);
    return caches.open(/\.(html|js|json|webmanifest)$/i.test(yol) ? KOD_CEP : MEDYA_CEP)
      .then(c => c.match(k).then(m => m || fetch(k).then(y => { if (y.ok) return c.put(k, y); }))).catch(() => {});
  })));
});

function agOnce(r) {
  const k = anahtar(r.url);
  return caches.open(KOD_CEP).then(c => new Promise(coz => {
    let bitti = false;
    const ver = y => { if (!bitti) { bitti = true; clearTimeout(t); coz(y); } };
    const yedek = () => c.match(k).then(m => m || caches.match(k)).then(m => { if (m) ver(m); return !!m; });
    const t = setTimeout(yedek, 4000);
    fetch(r).then(y => {
      if (y.ok) { c.put(k, y.clone()).catch(() => {}); ver(y); }
      else yedek().then(v => { if (!v) ver(y); });
    }, () => yedek().then(v => { if (!v) ver(new Response('', { status: 503, statusText: 'offline' })); }));
  }));
}

const tazelenen = new Set();
function tazele(c, k) {
  if (tazelenen.has(k)) return Promise.resolve(); tazelenen.add(k);
  return fetch(k).then(y => { if (y.ok) return c.put(k, y); }).catch(() => {});
}

async function cepOnce(r, e) {
  const k = anahtar(r.url), c = await caches.open(MEDYA_CEP);
  let m = await c.match(k);
  if (m) e.waitUntil(tazele(c, k));
  else {
    try {
      const y = await fetch(k);
      if (!y.ok) return y;
      tazelenen.add(k); await c.put(k, y.clone()); m = y;
    } catch (err) { return new Response('', { status: 503, statusText: 'offline' }); }
  }
  return parca(r, m);
}

async function parca(r, m) {
  const g = /^bytes=(\d*)-(\d*)$/.exec(r.headers.get('range') || '');
  if (!g || (g[1] === '' && g[2] === '')) return m;
  const b = await m.arrayBuffer(), boy = b.byteLength;
  let bas, son = boy - 1;
  if (g[1] !== '') { bas = +g[1]; if (g[2] !== '') son = Math.min(+g[2], boy - 1); } else bas = Math.max(0, boy - +g[2]);
  if (bas > son || bas >= boy) return new Response('', { status: 416, headers: { 'Content-Range': 'bytes */' + boy } });
  return new Response(b.slice(bas, son + 1), { status: 206, headers: {
    'Content-Type': m.headers.get('Content-Type') || 'application/octet-stream', 'Content-Range': 'bytes ' + bas + '-' + son + '/' + boy,
    'Content-Length': String(son - bas + 1), 'Accept-Ranges': 'bytes' } });
}
