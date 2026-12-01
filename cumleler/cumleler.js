// Bisco English Words · bağlam cümleleri (1 Aralık 2026, pilot: bölge 1–5).
// Kullanıcı: "sadece kelime bilmek yeterli olmaz … bağlamı içinde verelim, I love mom, I love dad'ten başlayarak, I have 1 brother, I have 1 sister.
// sonra hep önceki temanın üstüne bina ederek gidelim ve gizli tekrar ile her tema sonunda cümleler verelim pul ödülünden önceki adım olarak."
// Her bölge bir kalıp ekler; cümlelerde yalnızca öğrenilmiş kelimeler ve kalıp sözcükleri (I, my, love, like, have, is, a) olur.
// Bir cümle: id (ses dosyası: SES ARŞİVİ\Bisco English Words cümleleri\Heart\<id>.m4a), en (söylenen ve yazılı modda görünen metin),
// serit (resimli şerit: 'ben' = BiscoKid / I, 'kalp' = love, 'gulen' = like, öteki her şey kelime anahtarı = kelime resmi),
// h (şeritte sorulan yer: seçme ve boşluk etkinliği burayı değiştirir), c (çekirdek kalıp cümlesi: her derste en az biri gelir).
// Bölge dersinin sonunda 3 cümle seçilir: 1 çekirdek + 2 cümle; önceki bölgelerden zamanı gelmiş ya da yanlış yapılmış kelime taşıyan cümle ağır basar (gizli tekrar).
window.BISCO_CUMLE = {
  1: [ // I love my …
    { id: 'r1-01', en: 'I love my mom.', serit: ['ben', 'kalp', 'mom'], h: 2, c: 1 },
    { id: 'r1-02', en: 'I love my dad.', serit: ['ben', 'kalp', 'dad'], h: 2, c: 1 },
    { id: 'r1-03', en: 'I love my family.', serit: ['ben', 'kalp', 'family'], h: 2 },
    { id: 'r1-04', en: 'I love my grandma.', serit: ['ben', 'kalp', 'grandma'], h: 2 },
    { id: 'r1-05', en: 'I love my grandpa.', serit: ['ben', 'kalp', 'grandpa'], h: 2 },
    { id: 'r1-06', en: 'I love my brother.', serit: ['ben', 'kalp', 'brother'], h: 2 },
    { id: 'r1-07', en: 'I love my sister.', serit: ['ben', 'kalp', 'sister'], h: 2 },
    { id: 'r1-08', en: 'I love my uncle.', serit: ['ben', 'kalp', 'uncle'], h: 2 }
  ],
  2: [ // selamlaşma + aile
    { id: 'r2-01', en: 'Hello, Mom!', serit: ['hello', 'mom'], h: 0, c: 1 },
    { id: 'r2-02', en: 'Good morning, Dad!', serit: ['good-morning', 'dad'], h: 0, c: 1 },
    { id: 'r2-03', en: 'Good night, Grandma!', serit: ['good-night', 'grandma'], h: 0 },
    { id: 'r2-04', en: 'Thank you, Grandpa!', serit: ['thank-you', 'grandpa'], h: 0 },
    { id: 'r2-05', en: 'Goodbye, Uncle!', serit: ['goodbye', 'uncle'], h: 0 },
    { id: 'r2-06', en: 'Sorry, Mom!', serit: ['sorry', 'mom'], h: 0 },
    { id: 'r2-07', en: 'Well done, sister!', serit: ['well-done', 'sister'], h: 0 },
    { id: 'r2-08', en: 'Thank you, Aunt!', serit: ['thank-you', 'aunt'], h: 0 }
  ],
  3: [ // I like … / … likes …
    { id: 'r3-01', en: 'I like red.', serit: ['ben', 'gulen', 'red'], h: 2, c: 1 },
    { id: 'r3-02', en: 'I like blue.', serit: ['ben', 'gulen', 'blue'], h: 2, c: 1 },
    { id: 'r3-03', en: 'Mom likes green.', serit: ['mom', 'gulen', 'green'], h: 2 },
    { id: 'r3-04', en: 'Dad likes yellow.', serit: ['dad', 'gulen', 'yellow'], h: 2 },
    { id: 'r3-05', en: 'My sister likes pink.', serit: ['sister', 'gulen', 'pink'], h: 2 },
    { id: 'r3-06', en: 'My brother likes orange.', serit: ['brother', 'gulen', 'orange-7'], h: 2 },
    { id: 'r3-07', en: 'Grandma likes purple.', serit: ['grandma', 'gulen', 'purple'], h: 2 },
    { id: 'r3-08', en: 'Grandpa likes brown.', serit: ['grandpa', 'gulen', 'brown'], h: 2 }
  ],
  4: [ // I have + sayı + aile (çoğul -s burada başlar)
    { id: 'r4-01', en: 'I have one brother.', serit: ['ben', 'one', 'brother'], h: 1, c: 1 },
    { id: 'r4-02', en: 'I have two sisters.', serit: ['ben', 'two', 'sister'], h: 1, c: 1 },
    { id: 'r4-03', en: 'I have two grandmas.', serit: ['ben', 'two', 'grandma'], h: 1 },
    { id: 'r4-04', en: 'I have three uncles.', serit: ['ben', 'three', 'uncle'], h: 1 },
    { id: 'r4-05', en: 'I have four aunts.', serit: ['ben', 'four', 'aunt'], h: 1 },
    { id: 'r4-06', en: 'I have two grandpas.', serit: ['ben', 'two', 'grandpa'], h: 1 }
  ],
  5: [ // I have a … / My … is … (renk) / sayı + hayvan
    { id: 'r5-01', en: 'I have a dog.', serit: ['ben', 'dog'], h: 1, c: 1 },
    { id: 'r5-02', en: 'I have a cat.', serit: ['ben', 'cat'], h: 1, c: 1 },
    { id: 'r5-03', en: 'My dog is brown.', serit: ['dog', 'brown'], h: 0 },
    { id: 'r5-04', en: 'My bird is yellow.', serit: ['bird', 'yellow'], h: 0 },
    { id: 'r5-05', en: 'I have five fish.', serit: ['ben', 'five', 'fish'], h: 2 },
    { id: 'r5-06', en: 'I love my puppy.', serit: ['ben', 'kalp', 'puppy'], h: 2 },
    { id: 'r5-07', en: 'I have three kittens.', serit: ['ben', 'three', 'kitten'], h: 2 },
    { id: 'r5-08', en: 'My turtle is green.', serit: ['turtle', 'green'], h: 0 },
    { id: 'r5-09', en: 'I have two parrots.', serit: ['ben', 'two', 'parrot'], h: 2 },
    { id: 'r5-10', en: 'Hello, hamster!', serit: ['hello', 'hamster'], h: 1 }
  ]
};
