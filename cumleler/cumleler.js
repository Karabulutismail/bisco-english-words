// Bisco English Words · bağlam cümleleri (1 Aralık 2026, pilot: bölge 1–5).
// Kullanıcı: "sadece kelime bilmek yeterli olmaz … bağlamı içinde verelim, I love mom, I love dad'ten başlayarak, I have 1 brother, I have 1 sister.
// sonra hep önceki temanın üstüne bina ederek gidelim ve gizli tekrar ile her tema sonunda cümleler verelim pul ödülünden önceki adım olarak."
// Her bölge bir kalıp ekler; cümlelerde yalnızca öğrenilmiş kelimeler ve kalıp sözcükleri (I, my, love, like, have, is, a) olur.
// Bir cümle: id (ses dosyası: SES ARŞİVİ\Bisco English Words cümleleri\Frankie\<id>.m4a; 2 Aralık 2026'ya kadar Heart\), en (söylenen ve yazılı modda görünen metin),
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
// 6–50 (1 Aralık 2026, kullanıcı: "6. bölgeden itibaren devam et"). Kısa yazım: [metin, 'şerit parçaları boşlukla', h, çekirdek]; kimlik sıradan üretilir (r6-01 …).
// Yeni simge: 'degil' = ✗ (don't / can't), 14. bölgeden başlar. Kalıplar sırayla: has (6), are (7), can (9), … please (10, 2. bölgeden), This is (13),
// don't like (14), renk + isim (15), can't (16), I am (18), a/an (19), am/is + nitelik (24), fiil + nesne (25), yer edatları (41), emir (39), meslek (50).
(function () {
  const C = (b, L) => { window.BISCO_CUMLE[b] = L.map(([en, s, h, c], i) => ({ id: 'r' + b + '-' + String(i + 1).padStart(2, '0'), en, serit: s.split(' '), h, c: c || 0 })); };
  C(6, [['I have two eyes.', 'ben two eye', 2, 1], ['I have one nose.', 'ben one nose', 2, 1], ['My hair is brown.', 'hair brown', 0], ['I have two ears.', 'ben two ear', 2],
    ['My cat has green eyes.', 'cat green eye', 2], ['Mom has black hair.', 'mom black hair', 2], ['I have white teeth.', 'ben white teeth', 2], ['My dog has a black nose.', 'dog black nose', 2]]);
  C(7, [['I like apples.', 'ben gulen apple', 2, 1], ['I like bananas.', 'ben gulen banana', 2, 1], ['I have two pears.', 'ben two pear', 2], ['The strawberry is red.', 'strawberry red', 0],
    ['Grandma likes cherries.', 'grandma gulen cherry', 2], ['I love watermelon.', 'ben kalp watermelon', 2], ['The grapes are green.', 'grapes green', 0], ['Dad likes peaches.', 'dad gulen peach', 2],
    ['I have three oranges.', 'ben three orange-18', 2]]);
  C(8, [['I have a ball.', 'ben ball', 1, 1], ['My kite is red.', 'kite red', 0, 1], ['I like my teddy bear.', 'ben gulen teddy-bear', 2], ['My brother has a robot.', 'brother robot', 1],
    ['I have two balloons.', 'ben two balloon', 2], ['The doll is pink.', 'doll pink', 0], ['My sister loves puzzles.', 'sister kalp puzzle', 2], ['I have ten blocks.', 'ben ten blocks', 2]]);
  C(9, [['I can run.', 'ben run', 1, 1], ['I can jump.', 'ben jump', 1, 1], ['Fish can swim.', 'fish swim', 1], ['Birds can fly.', 'bird fly', 1], ['My cat can climb.', 'cat climb', 1],
    ['My dog can sit.', 'dog sit', 1], ['I can hop.', 'ben hop', 1], ['My dad can swim.', 'dad swim', 1], ['My turtle can walk.', 'turtle walk', 1]]);
  C(10, [['Water, please!', 'water please', 0, 1], ['I like milk.', 'ben gulen milk', 2, 1], ['Juice, please!', 'juice please', 0], ['Dad likes coffee.', 'dad gulen coffee', 2],
    ['Grandma likes tea.', 'grandma gulen tea', 2], ['My cup is blue.', 'cup blue', 0], ['I have a glass of water.', 'ben glass water', 1], ['Lemonade, please!', 'lemonade please', 0],
    ['I have a red straw.', 'ben red straw', 2]]);
  C(11, [['Ducks can swim.', 'duck swim', 0, 1], ['The chick is yellow.', 'chick yellow', 0, 1], ['I have two rabbits.', 'ben two rabbit', 2], ['The sheep is white.', 'sheep white', 0],
    ['The goat can climb.', 'goat climb', 0], ['I love the lamb.', 'ben kalp lamb', 2], ['The donkey is brown.', 'donkey brown', 0], ['The goose can fly.', 'goose fly', 0],
    ['I have three chickens.', 'ben three chicken', 2]]);
  C(12, [['I have two hands.', 'ben two hand', 2, 1], ['I have ten fingers.', 'ben ten finger', 2, 1], ['I have ten toes.', 'ben ten toe', 2], ['I have two legs.', 'ben two leg', 2],
    ['I have two arms.', 'ben two arm', 2], ['I have two feet.', 'ben two foot', 2], ['I have two knees.', 'ben two knee', 2], ['Birds have two legs.', 'bird two leg', 2]]);
  C(13, [['This is my house.', 'ben house', 1, 1], ['The door is red.', 'door red', 0, 1], ['I have a key.', 'ben key', 1], ['My house has four windows.', 'house four window', 2],
    ['The roof is brown.', 'roof brown', 0], ['I love my garden.', 'ben kalp garden', 2], ['The wall is white.', 'wall white', 0], ['My cat can climb the stairs.', 'cat climb stairs', 2]]);
  C(14, [['I like the sun.', 'ben gulen sun', 2, 1], ["I don't like rain.", 'ben degil gulen rain', 3, 1], ['The snow is white.', 'snow white', 0], ['My umbrella is red.', 'umbrella red', 0],
    ['I love the rainbow.', 'ben kalp rainbow', 2], ['Ducks like rain.', 'duck gulen rain', 2], ["I don't like the wind.", 'ben degil gulen wind', 3], ['I like snow.', 'ben gulen snow', 2]]);
  C(15, [['Mom has a red dress.', 'mom red dress', 2, 1], ['My T-shirt is blue.', 't-shirt blue', 0, 1], ['Dad has a white shirt.', 'dad white shirt', 2], ['I like my green jacket.', 'ben gulen green jacket', 3],
    ['My sister has a pink skirt.', 'sister pink skirt', 2], ['I have blue jeans.', 'ben blue jeans', 2], ['Grandma has a purple sweater.', 'grandma purple sweater', 2], ['My shorts are yellow.', 'shorts yellow', 0]]);
  C(16, [['Monkeys can climb.', 'monkey climb', 0, 1], ['I like elephants.', 'ben gulen elephant', 2, 1], ['The zebra is black and white.', 'zebra black white', 0], ["Snakes can't walk.", 'snake degil walk', 0],
    ['The bear is brown.', 'bear brown', 0], ['Crocodiles can swim.', 'crocodile swim', 0], ['I love tigers.', 'ben kalp tiger', 2], ['Hippos can swim.', 'hippo swim', 0]]);
  C(17, [['I like eggs.', 'ben gulen egg', 2, 1], ['Cheese, please!', 'cheese please', 0, 1], ['I like bread and honey.', 'ben gulen bread honey', 3], ['Dad likes olives.', 'dad gulen olives', 2],
    ['Toast and butter, please!', 'toast butter please', 0], ["I don't like jam.", 'ben degil gulen jam', 3], ['Milk and cereal, please!', 'milk cereal please', 1], ['I love breakfast.', 'ben kalp breakfast', 2]]);
  C(18, [['I am happy.', 'ben happy', 1, 1], ['I am hungry.', 'ben hungry', 1, 1], ['I am thirsty. Water, please!', 'ben thirsty water please', 1], ['My brother is sad.', 'brother sad', 1],
    ['The baby is tired.', 'baby tired', 1], ['Dad is angry.', 'dad angry', 1], ['My cat is scared.', 'cat scared', 1], ['Grandma is surprised.', 'grandma surprised', 1]]);
  C(19, [['I have a red circle.', 'ben red circle', 2, 1], ['I like stars.', 'ben gulen star', 2, 1], ['The window is a square.', 'window square', 1], ['My kite is a diamond.', 'kite diamond', 1],
    ['I have a blue triangle.', 'ben blue triangle', 2], ['The door is a rectangle.', 'door rectangle', 1], ['I have a pink heart.', 'ben pink heart', 2], ['The egg is an oval.', 'egg oval', 1]]);
  C(20, [['The bus is yellow.', 'bus yellow', 0, 1], ['Dad has a blue car.', 'dad blue car', 2, 1], ['I like fire trucks.', 'ben gulen fire-truck', 2], ['The taxi is yellow.', 'taxi yellow', 0],
    ['I like police cars.', 'ben gulen police-car', 2], ['My uncle has a red truck.', 'uncle red truck', 2], ['My brother has a motorbike.', 'brother motorbike', 1], ['The van is white.', 'van white', 0]]);
  C(21, [['I am a boy.', 'ben boy', 1, 1], ['The girl is happy.', 'girl happy', 0, 1], ['The man has a red car.', 'man red car', 0], ['The woman likes tea.', 'woman gulen tea', 0],
    ['I love my friends.', 'ben kalp friend', 2], ['My cousin can swim.', 'cousin swim', 0], ['I have two cousins.', 'ben two cousin', 2], ['The twins are happy.', 'twins happy', 0]]);
  C(22, [['Bees are yellow and black.', 'bee yellow black', 0, 1], ['I like butterflies.', 'ben gulen butterfly', 2, 1], ['Frogs can jump.', 'frog jump', 0], ['The ladybug is red and black.', 'ladybug red black', 0],
    ["I don't like spiders.", 'ben degil gulen spider', 3], ["Snails can't run.", 'snail degil run', 0], ['The caterpillar is green.', 'caterpillar green', 0], ['Ants can climb.', 'ant climb', 0]]);
  C(23, [['I have red shoes.', 'ben red shoes', 2, 1], ['My hat is blue.', 'hat blue', 0, 1], ['Grandpa has glasses.', 'grandpa glasses', 1], ['I like my yellow boots.', 'ben gulen yellow boots', 3],
    ['Mom has a pink bag.', 'mom pink bag', 2], ['My socks are white.', 'socks white', 0], ['I have a red cap.', 'ben red cap', 2], ['Grandma has a green scarf.', 'grandma green scarf', 2]]);
  C(24, [['The elephant is big.', 'elephant big', 1, 1], ['The ant is small.', 'ant small', 1, 1], ['Dad is tall.', 'dad tall', 1], ['I am short.', 'ben short', 1], ['My cup is full.', 'cup full', 1],
    ['The glass is empty.', 'glass empty', 1], ['Lions are strong.', 'lion strong', 1], ['I sleep at night.', 'ben sleep night', 2], ['The giraffe is tall.', 'giraffe tall', 1]]);
  C(25, [['I eat apples.', 'ben eat apple', 1, 1], ['I drink milk.', 'ben drink milk', 1, 1], ['Mom can cook.', 'mom cook-25', 1], ['Dad can bake bread.', 'dad bake bread', 1],
    ['I peel a banana.', 'ben peel banana', 1], ['I share my toys.', 'ben share toy', 1], ['Grandma can pour tea.', 'grandma pour tea', 1], ['Cats drink milk.', 'cat drink milk', 1]]);
  C(26, [['The sky is blue.', 'sky blue', 0, 1], ['The grass is green.', 'grass green', 0, 1], ['I like flowers.', 'ben gulen flower', 2], ['The tree is tall.', 'tree tall', 0],
    ['The leaf is yellow.', 'leaf yellow', 0], ['The mountain is big.', 'mountain big', 0], ['I love the moon.', 'ben kalp moon', 2], ['The lake is blue.', 'lake blue', 0]]);
  C(27, [['I like bubbles.', 'ben gulen bubbles', 2, 1], ['My towel is blue.', 'towel blue', 0, 1], ['My toothbrush is red.', 'toothbrush red', 0], ['I like my bath.', 'ben gulen bath', 2],
    ['The soap is pink.', 'soap pink', 0], ["I don't like the shower.", 'ben degil gulen shower', 3], ['The sink is white.', 'sink white', 0], ['I have a green comb.', 'ben green comb', 2]]);
  C(28, [['I can ride a bike.', 'ben ride bike', 2, 1], ['I like the slide.', 'ben gulen slide', 2, 1], ['My sister likes the swing.', 'sister gulen swing', 2], ['The park is big.', 'park big', 0],
    ['My brother has a skateboard.', 'brother skateboard', 1], ['I love the seesaw.', 'ben kalp seesaw', 2], ['I can jump rope.', 'ben jump-rope', 1], ['The sandbox is small.', 'sandbox small', 0]]);
  C(29, [['I like carrots.', 'ben gulen carrot', 2, 1], ['The tomato is red.', 'tomato red', 0, 1], ['I eat peas.', 'ben eat peas', 2], ['Rabbits eat carrots.', 'rabbit eat carrot', 2],
    ['The cucumber is green.', 'cucumber green', 0], ["I don't like onions.", 'ben degil gulen onion', 3], ['Mom can cook potatoes.', 'mom cook-25 potato', 2], ['The corn is yellow.', 'corn yellow', 0]]);
  C(30, [['Planes can fly.', 'plane fly', 0, 1], ['I like trains.', 'ben gulen train', 2, 1], ["Boats can't fly.", 'boat degil fly', 0], ['The helicopter is red.', 'helicopter red', 0],
    ['The ship is big.', 'ship big', 0], ['I love rockets.', 'ben kalp rocket', 2], ['My brother has a race car.', 'brother race-car', 1], ['The digger is yellow.', 'digger yellow', 0]]);
  C(31, [['My bed is blue.', 'bed blue', 0, 1], ['I like my pillow.', 'ben gulen pillow', 2, 1], ['My pajamas are green.', 'pajamas green', 0], ['I have blue slippers.', 'ben blue slippers', 2],
    ['My blanket is yellow.', 'blanket yellow', 0], ['I love my bedroom.', 'ben kalp bedroom', 2], ['The mirror is big.', 'mirror big', 0], ['My alarm clock is red.', 'alarm-clock red', 0]]);
  C(32, [['I have a book.', 'ben book', 1, 1], ['My pencil is yellow.', 'pencil yellow', 0, 1], ['I like my teacher.', 'ben gulen teacher', 2], ['I have three crayons.', 'ben three crayon', 2],
    ['The classroom is big.', 'classroom big', 0], ['My ruler is blue.', 'ruler blue', 0], ['I love school.', 'ben kalp school', 2], ['I have a red pen.', 'ben red pen', 2]]);
  C(33, [['The tea is hot.', 'tea hot', 1, 1], ['The ice is cold.', 'ice cold', 1, 1], ['The snail is slow.', 'snail slow', 1], ['The car is fast.', 'car fast', 1], ['My dog is wet.', 'dog wet', 1],
    ['My hands are dirty.', 'hand dirty', 1], ['The door is open.', 'door open', 1], ['The window is closed.', 'window closed', 1], ['My towel is dry.', 'towel dry', 1]]);
  C(34, [['The sea is blue.', 'sea blue', 0, 1], ['Dolphins can swim.', 'dolphin swim', 0, 1], ['I like the beach.', 'ben gulen beach', 2], ['The sand is hot.', 'sand hot', 0],
    ['The whale is big.', 'whale big', 0], ['I have a shell.', 'ben shell', 1], ['The crab is red.', 'crab red', 0], ['The octopus has eight arms.', 'octopus eight arm', 0]]);
  C(35, [['The sofa is big.', 'sofa big', 0, 1], ['The table is brown.', 'table brown', 0, 1], ['Dad has a phone.', 'dad phone', 1], ['I like the TV.', 'ben gulen tv', 2],
    ['The rug is red.', 'rug red', 0], ['The picture is small.', 'picture small', 0], ['My cat likes the sofa.', 'cat gulen sofa', 2], ['The lamp is yellow.', 'lamp yellow', 0]]);
  C(36, [['I like cake.', 'ben gulen cake', 2, 1], ['Ice cream is cold.', 'ice-cream cold', 0, 1], ['Pizza, please!', 'pizza please', 0], ['I eat a sandwich.', 'ben eat sandwich', 2],
    ['Grandma can bake cookies.', 'grandma bake cookie', 2], ['The pancake is hot.', 'pancake hot', 0], ['I share my chocolate.', 'ben share chocolate', 2], ['Dad likes burgers.', 'dad gulen burger', 2]]);
  C(37, [['I kick the ball.', 'ben kick ball', 1, 1], ['I can catch the ball.', 'ben catch ball', 1, 1], ['Dad can throw the ball.', 'dad throw ball', 1], ['I push the door.', 'ben push door', 1],
    ['I carry my bag.', 'ben carry bag', 1], ['I give Mom a flower.', 'ben give mom flower', 1], ['I hold my teddy bear.', 'ben hold teddy-bear', 1], ['I pick up my toys.', 'ben pick-up toy', 1]]);
  C(38, [['Cows give milk.', 'cow give milk', 0, 1], ['The horse can run fast.', 'horse run fast', 0, 1], ['The farmer has a tractor.', 'farmer tractor', 1], ['The barn is red.', 'barn red', 0],
    ['The mouse is small.', 'mouse small', 0], ['Squirrels can climb.', 'squirrel climb', 0], ['The tractor is green.', 'tractor green', 0], ['I like the farm.', 'ben gulen farm', 2]]);
  C(39, [['I can sing.', 'ben sing', 1, 1], ['I can dance.', 'ben dance', 1, 1], ['I smile. I am happy.', 'ben smile happy', 1], ['My sister can dance.', 'sister dance', 1],
    ['Clap your hands!', 'clap hand', 0], ['Wave goodbye!', 'wave goodbye', 0], ['Look at the bird!', 'look bird', 0], ['Listen to Mom!', 'listen mom', 0]]);
  C(40, [['I have a spoon.', 'ben spoon', 1, 1], ['The plate is white.', 'plate white', 0, 1], ['The fridge is big.', 'fridge big', 0], ['I have a fork and a spoon.', 'ben fork spoon', 1],
    ['The teapot is hot.', 'teapot hot', 0], ['My bowl is blue.', 'bowl blue', 0], ['The pot is hot.', 'pot hot', 0], ['I have a bottle of water.', 'ben bottle water', 1]]);
  C(41, [['The cat is under the table.', 'cat under table', 1, 1], ['The apple is in the bowl.', 'apple in bowl', 1, 1], ['The book is on the table.', 'book on table', 1],
    ['The dog is behind the door.', 'dog behind door', 1], ['The lamp is next to the bed.', 'lamp next-to bed', 1], ['The car is in front of the house.', 'car in-front-of house', 1],
    ['The bird is up in the tree.', 'bird up tree', 1], ['The ball is between the chairs.', 'ball between chair', 1]]);
  C(42, [['I have a present.', 'ben present', 1, 1], ['I like music.', 'ben gulen music', 2, 1], ['My brother has a guitar.', 'brother guitar', 1], ['I love parties.', 'ben kalp party', 2],
    ['The clown is happy.', 'clown happy', 0], ['I have five candles.', 'ben five candle', 2], ['I sing a song.', 'ben sing song', 2], ['The drum is red.', 'drum red', 0]]);
  C(43, [['Pandas are black and white.', 'panda black white', 0, 1], ['Penguins can swim.', 'penguin swim', 0, 1], ['Kangaroos can jump.', 'kangaroo jump', 0], ['The polar bear is white.', 'polar-bear white', 0],
    ['Owls can fly.', 'owl fly', 0], ['The fox has a big tail.', 'fox big tail', 2], ['I like the zoo.', 'ben gulen zoo', 2], ['The camel is tall.', 'camel tall', 0]]);
  C(44, [['I can draw a cat.', 'ben draw cat', 1, 1], ['I read a book.', 'ben read book', 1, 1], ['I play football.', 'ben play football', 1], ['I can count to ten.', 'ben count ten', 1],
    ['I build a house.', 'ben build house', 1], ['The cat can hide.', 'cat hide', 1], ['I paint a flower.', 'ben paint flower', 1], ['I can write with a pencil.', 'ben write pencil', 1]]);
  C(45, [['I like rice.', 'ben gulen rice', 2, 1], ['Soup, please!', 'soup please', 0, 1], ['I eat pasta for lunch.', 'ben eat pasta lunch', 2], ['Mom can cook dinner.', 'mom cook-25 dinner', 2],
    ['The soup is hot.', 'soup hot', 0], ['I like salad.', 'ben gulen salad', 2], ['Dad likes meatballs.', 'dad gulen meatballs', 2], ['Yogurt, please!', 'yogurt please', 0]]);
  C(46, [['I like summer.', 'ben gulen summer', 2, 1], ['Winter is cold.', 'winter cold', 0, 1], ['I can make a snowman.', 'ben make snowman', 2], ['Summer is hot.', 'summer hot', 0],
    ['I have red sunglasses.', 'ben red sunglasses', 2], ['I make a sandcastle.', 'ben make sandcastle', 2], ['I throw a snowball.', 'ben throw snowball', 2], ['I have a yellow raincoat.', 'ben yellow raincoat', 2]]);
  C(47, [['Lemons are yellow.', 'lemon yellow', 0, 1], ['I like mangoes.', 'ben gulen mango', 2, 1], ['I eat a kiwi.', 'ben eat kiwi', 2], ['The melon is big.', 'melon big', 0],
    ['Monkeys like coconuts.', 'monkey gulen coconut', 2], ['The plum is purple.', 'plum purple', 0], ['I share my pineapple.', 'ben share pineapple', 2], ['The apricot is orange.', 'apricot orange-7', 0]]);
  C(48, [['The hospital is big.', 'hospital big', 0, 1], ['The traffic light is red.', 'traffic-light red', 0, 1], ['I like the bakery.', 'ben gulen bakery', 2], ['The bus is at the bus stop.', 'bus bus-stop', 1],
    ['The street is wet.', 'street wet', 0], ['Mom is at the supermarket.', 'mom supermarket', 1], ['I like the restaurant.', 'ben gulen restaurant', 2], ['The store is open.', 'store open', 0]]);
  C(49, [['I wake up.', 'ben wake-up', 1, 1], ['I brush my teeth.', 'ben brush teeth', 1, 1], ['I get dressed.', 'ben get-dressed', 1], ['I wash my hands.', 'ben wash hand', 1],
    ['I go to school.', 'ben go-to-school', 1], ['I take a bath.', 'ben take-a-bath', 1], ['I go to bed at night.', 'ben go-to-bed night', 1], ['I get up.', 'ben get-up', 1]]);
  C(50, [['My mom is a doctor.', 'mom doctor', 1, 1], ['The firefighter has a fire truck.', 'firefighter fire-truck', 0, 1], ['The pilot can fly a plane.', 'pilot fly plane', 0],
    ['My dad is a driver.', 'dad driver', 1], ['The baker can bake bread.', 'baker bake bread', 0], ['The nurse is at the hospital.', 'nurse hospital', 0],
    ['The police officer has a police car.', 'police-officer police-car', 0], ['My uncle is a vet.', 'uncle vet', 1], ['The cook can cook pasta.', 'cook-49 cook-25 pasta', 0]]);
})();
