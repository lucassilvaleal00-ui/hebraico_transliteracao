// Regra do projeto: kaf com ou sem daguesh = k (não "kh").
// Vocabulário (100 palavras) — transliteração segundo Page H. Kelley, Hebraico Bíblico (ed. bras.).
// h: hebraico | t: transliteração(ões) aceitas (a 1ª é a exibida) | p: tradução | g: grupo de sentido
// (palavras do mesmo grupo nunca aparecem como alternativa errada uma da outra)
const PALAVRAS = [
  { n: 1,  h: "אֵת",        t: ["ʾēt"],                 p: "partícula do objeto direto (não se traduz)", g: "obj" },
  { n: 2,  h: "יְהוָה",      t: ["yᵉhvāh", "yhvh"],       p: "SENHOR", g: "senhor" },
  { n: 3,  h: "אֲשֶׁר",      t: ["ʾᵃšĕr"],               p: "que (partícula relativa)" },
  { n: 4,  h: "כִּי",        t: ["kî"],                  p: "que, porque, quando" },
  { n: 5,  h: "אֶל",        t: ["ʾĕl"],                 p: "para, em direção a", g: "para" },
  { n: 6,  h: "עַל",        t: ["ʿăl"],                 p: "sobre, acerca, acima" },
  { n: 7,  h: "לֹא",        t: ["lōʾ"],                 p: "não", g: "nao" },
  { n: 8,  h: "כָּל",        t: ["kŏl"],                 p: "todo", g: "todo" },
  { n: 9,  h: "יִשְׂרָאֵל",   t: ["yĭśrāʾēl"],            p: "Israel" },
  { n: 10, h: "ס",          t: ["s"],                   p: "setumah (indicador de parágrafo, pausa menor)", g: "pausa" },
  { n: 11, h: "וַיֹּאמֶר",    t: ["văyyōʾmĕr"],           p: "e disse", g: "dizer" },
  { n: 12, h: "וְאֶת",       t: ["vᵉʾĕt"],               p: "e (+ objeto direto)", g: "eobj" },
  { n: 13, h: "וְלֹא",       t: ["vᵉlōʾ"],               p: "e não", g: "nao" },
  { n: 14, h: "בְּנֵי",       t: ["bᵉnê"],                p: "filhos de", g: "filho" },
  { n: 15, h: "בֶּן",        t: ["bĕn"],                 p: "filho", g: "filho" },
  { n: 16, h: "פ",          t: ["p"],                   p: "petuḥah (indicador de seção, pausa maior)", g: "pausa" },
  { n: 17, h: "לוֹ",         t: ["lô"],                  p: "para ele", g: "aele" },
  { n: 18, h: "אִישׁ",       t: ["ʾîš"],                 p: "homem", g: "homem" },
  { n: 19, h: "הַמֶּלֶךְ",     t: ["hămmĕlĕk"],           p: "o rei", g: "rei" },
  { n: 20, h: "עַד",        t: ["ʿăd"],                 p: "até, tanto quanto" },
  { n: 21, h: "בֵּית",       t: ["bêt"],                 p: "casa de" },
  { n: 22, h: "הָאָרֶץ",     t: ["hāʾārĕṣ"],             p: "a terra, o chão", g: "terra" },
  { n: 23, h: "לֵאמֹר",      t: ["lēʾmōr"],              p: "dizendo", g: "dizer" },
  { n: 24, h: "מֶלֶךְ",      t: ["mĕlĕk"],              p: "rei", g: "rei" },
  { n: 25, h: "הוּא",        t: ["hûʾ"],                 p: "ele, este", g: "ele" },
  { n: 26, h: "אִם",        t: ["ʾĭm"],                 p: "se", g: "se" },
  { n: 27, h: "וַיְהִי",      t: ["văyhî"],      p: "e houve, e foi, e aconteceu", g: "ser" },
  { n: 28, h: "הָעָם",       t: ["hāʿām"],               p: "o povo" },
  { n: 29, h: "לִי",         t: ["lî"],                  p: "para mim, a mim", g: "mim" },
  { n: 30, h: "מֹשֶׁה",      t: ["mōšĕh"],               p: "Moisés" },
  { n: 31, h: "הַזֶּה",       t: ["hăzzĕh"],              p: "este (o este)", g: "este" },
  { n: 32, h: "אָמַר",       t: ["ʾāmăr"],               p: "ele disse", g: "dizer" },
  { n: 33, h: "יְהוּדָה",     t: ["yᵉhûdāh"],             p: "Judá" },
  { n: 34, h: "אֱלֹהִים",     t: ["ʾᵊlōhîm"],             p: "Deus, deuses", g: "deus" },
  { n: 35, h: "לָהֶם",       t: ["lāhĕm"],               p: "para eles", g: "eles" },
  { n: 36, h: "מִן",         t: ["mĭn"],                 p: "de, desde" },
  { n: 37, h: "וְכָל",       t: ["vᵉkŏl"],              p: "e todo", g: "todo" },
  { n: 38, h: "אֵת",        t: ["ʾēt"],                 p: "com (preposição)", g: "obj" },
  { n: 39, h: "דָּוִד",       t: ["dāvĭd"],               p: "Davi" },
  { n: 40, h: "לִפְנֵי",      t: ["lĭfnê"],               p: "diante de, perante" },
  { n: 41, h: "אֲנִי",       t: ["ʾᵃnî"],                p: "eu", g: "eu" },
  { n: 42, h: "אַל",        t: ["ʾăl"],                 p: "não (negação adverbial)", g: "nao" },
  { n: 43, h: "שָׁם",        t: ["šām"],                 p: "ali, lá" },
  { n: 44, h: "לַיהוָה",     t: ["lăyhvāh", "lăyᵉhvāh"],  p: "ao SENHOR, para o SENHOR", g: "senhor" },
  { n: 45, h: "כֹּה",        t: ["kōh"],                 p: "assim, aqui, agora", g: "assim" },
  { n: 46, h: "כֵּן",        t: ["kēn"],                 p: "assim", g: "assim" },
  { n: 47, h: "וְעַל",       t: ["vᵉʿăl"],               p: "e sobre, mas sobre", g: "sobre" },
  { n: 48, h: "גַּם",        t: ["găm"],                 p: "também" },
  { n: 49, h: "כַּאֲשֶׁר",    t: ["kăʾᵃšĕr"],             p: "como, conforme, assim como" },
  { n: 50, h: "לְךָ",        t: ["lᵉkā"],               p: "para ti, a ti", g: "ti" },

  { n: 51, h: "אַתָּה",      t: ["ʾăttāh"],              p: "tu" },
  { n: 52, h: "אֶחָד",       t: ["ʾĕḥād"],               p: "um, único" },
  { n: 53, h: "לָכֶם",       t: ["lākĕm"],              p: "para vós", g: "vos" },
  { n: 54, h: "הַיּוֹם",      t: ["hăyyôm"],              p: "o dia (hoje)", g: "dia" },
  { n: 55, h: "הִנֵּה",       t: ["hĭnnēh"],              p: "eis que", g: "eis" },
  { n: 56, h: "עִם",        t: ["ʿĭm"],                 p: "com", g: "obj" },
  { n: 57, h: "אֹתוֹ",       t: ["ʾōtô"],                p: "a ele (objeto direto)", g: "aele" },
  { n: 58, h: "וְאֵת",       t: ["vᵉʾēt"],               p: "e (+ objeto direto)", g: "eobj" },
  { n: 59, h: "אֵלָיו",      t: ["ʾēlâv"],               p: "para ele, a ele, em direção a ele", g: "aele" },
  { n: 60, h: "יִהְיֶה",      t: ["yĭhyĕh"],              p: "será", g: "ser" },
  { n: 61, h: "שָׁנָה",       t: ["šānāh"],               p: "ano" },
  { n: 62, h: "אֲדֹנָי",      t: ["ʾᵃdōnāy"],             p: "meu Senhor, Senhor", g: "senhor" },
  { n: 63, h: "נָא",         t: ["nāʾ"],                 p: "por favor, eu peço, agora" },
  { n: 64, h: "עָלָיו",      t: ["ʿālâv"],               p: "sobre ele, acerca dele", g: "sobre" },
  { n: 65, h: "וְהָיָה",      t: ["vᵉhāyāh"],             p: "e será, e acontecerá", g: "ser" },
  { n: 66, h: "אֱלֹהֵי",      t: ["ʾᵊlōhê"],              p: "Deus de", g: "deus" },
  { n: 67, h: "עוֹד",        t: ["ʿôd"],                 p: "novamente, ainda" },
  { n: 68, h: "אֶרֶץ",       t: ["ʾĕrĕṣ"],               p: "terra", g: "terra" },
  { n: 69, h: "נְאֻם",        t: ["nᵉʾŭm"],               p: "oráculo, declaração" },
  { n: 70, h: "לָךְ",        t: ["lāk"],                p: "para ti", g: "ti" },
  { n: 71, h: "אֵלַי",       t: ["ʾēlăy"],               p: "a mim, para mim", g: "mim" },
  { n: 72, h: "בּוֹ",         t: ["bô"],                  p: "nele, com ele", g: "aele" },
  { n: 73, h: "הָאֱלֹהִים",   t: ["hāʾᵊlōhîm"],           p: "o Deus", g: "deus" },
  { n: 74, h: "בְּכָל",       t: ["bᵉkŏl"],              p: "em todo, em tudo", g: "todo" },
  { n: 75, h: "אֵין",        t: ["ʾên"],                 p: "nada, não há", g: "nao" },
  { n: 76, h: "וְהִנֵּה",     t: ["vᵉhĭnnēh"],            p: "e eis que", g: "eis" },
  { n: 77, h: "עָשָׂה",      t: ["ʿāśāh"],               p: "ele fez" },
  { n: 78, h: "הַכֹּהֵן",     t: ["hăkkōhēn"],            p: "o sacerdote" },
  { n: 79, h: "שָׁאוּל",      t: ["šāʾûl"],               p: "Saul" },
  { n: 80, h: "אָדָם",       t: ["ʾādām"],               p: "homem, ser humano; Adão", g: "homem" },
  { n: 81, h: "הָיָה",       t: ["hāyāh"],               p: "foi, aconteceu", g: "ser" },
  { n: 82, h: "מִי",         t: ["mî"],                  p: "quem?" },
  { n: 83, h: "וְאֶל",       t: ["vᵉʾĕl"],               p: "e para", g: "para" },
  { n: 84, h: "אֱלֹהֶיךָ",    t: ["ʾᵊlōhĕykā", "ʾᵊlōhêkā", "ʾᵊlōhĕkā"], p: "teu Deus", g: "deus" },
  { n: 85, h: "בַּיּוֹם",     t: ["băyyôm"],              p: "no dia", g: "dia" },
  { n: 86, h: "אוֹ",         t: ["ʾô"],                  p: "ou" },
  { n: 87, h: "אֵלֶּה",       t: ["ʾēllĕh"],              p: "estes, estas", g: "este" },
  { n: 88, h: "הַהוּא",      t: ["hăhûʾ"],               p: "aquele", g: "ele" },
  { n: 89, h: "זֶה",         t: ["zĕh"],                 p: "este", g: "este" },
  { n: 90, h: "הָעִיר",      t: ["hāʿîr"],               p: "a cidade" },
  { n: 91, h: "מֵאוֹת",      t: ["mēʾôt"],               p: "centenas (cem)" },
  { n: 92, h: "וַיֹּאמְרוּ",   t: ["văyyōʾmᵉrû"],          p: "e disseram", g: "dizer" },
  { n: 93, h: "אֶתְכֶם",     t: ["ʾĕtkĕm"],              p: "a vós (objeto direto)", g: "vos" },
  { n: 94, h: "אָנֹכִי",      t: ["ʾānōkî"],             p: "eu", g: "eu" },
  { n: 95, h: "מְאֹד",       t: ["mᵉʾōd"],               p: "muito" },
  { n: 96, h: "טוֹב",        t: ["ṭôv"],                 p: "bom, agradável" },
  { n: 97, h: "מִצְרַיִם",    t: ["mĭṣrăyĭm"],            p: "Egito" },
  { n: 98, h: "אֹתָם",       t: ["ʾōtām"],               p: "a eles (objeto direto)", g: "eles" },
  { n: 99, h: "צְבָאוֹת",    t: ["ṣᵉvāʾôt"],             p: "exércitos" },
  { n: 100, h: "וְאִם",      t: ["vᵉʾĭm"],               p: "e se", g: "se" }
];

// Dicas mostradas quando o usuário erra a transliteração (explicam a regra, sem dar a resposta inteira).
const REGRA_SHVA = "Lembre: o shva é <b>audível</b> (ᵉ) no início da palavra, no início de sílaba, depois de vogal longa ou sob letra com daguesh forte. É <b>mudo</b> quando fecha a sílaba (depois de vogal breve) ou no fim da palavra — e o shva mudo <b>não se translitera</b>.";
const mudoMeio = (letra, vogal, silabas) =>
  `<b>Shva mudo:</b> o shva sob o ${letra} é mudo porque vem logo depois de uma vogal breve (${vogal}) e <b>fecha a sílaba</b>: <span class="heb silabas">${silabas.split("־").join(" · ")}</span>. Por isso ele não aparece na transliteração.`;
const MUDO_FINAL = `<b>Shva mudo:</b> o shva no kaf final (<span class="heb">ךְ</span>) é sempre mudo — ele só marca o fim da palavra e não se translitera.`;
const REGRA_AV = `<b>Qameṣ + yod + vav no fim da palavra</b> (<span class="heb">ָיו</span>): o yod <b>não</b> é transliterado. O qameṣ recebe circunflexo (<b>â</b>) para mostrar que se juntou ao yod, e o vav final vira <b>v</b> → a terminação fica <b>‑âv</b> (Kelley, nota 2.9). Use a tecla <b>â</b> (qameṣ-yod).`;

const DICAS = {
  9:  [mudoMeio("שׂ (śin)", "ḥireq", "יִשְׂ־רָ־אֵל"), REGRA_SHVA],
  19: [MUDO_FINAL, REGRA_SHVA],
  24: [MUDO_FINAL, REGRA_SHVA],
  27: [mudoMeio("י (yod)", "pataḥ", "וַיְ־הִי"), REGRA_SHVA],
  40: [mudoMeio("פ (pe)", "ḥireq", "לִפְ־נֵי"), REGRA_SHVA],
  59: [REGRA_AV],
  60: [mudoMeio("ה (he)", "ḥireq", "יִהְ־יֶה"), REGRA_SHVA],
  64: [REGRA_AV],
  70: [MUDO_FINAL, REGRA_SHVA],
  93: [mudoMeio("ת (tav)", "sᵉgol", "אֶתְ־כֶם"), REGRA_SHVA],
  97: [mudoMeio("צ (ṣade)", "ḥireq", "מִצְ־רַ־יִם"), REGRA_SHVA]
};

// ---- Daguesh lene (letras ב ג ד כ פ ת) ----
const REGRA_LENE = "Lembre: o daguesh <b>lene</b> só aparece nas letras <b><span class=\"heb\">ב ג ד כ פ ת</span></b> (begadkefat) quando <b>não há vogal antes</b> delas: no <b>início da palavra</b> ou logo <b>depois de shva mudo</b>. Ele <b>não dobra</b> a consoante, só deixa o som duro (<b>b</b>, <b>p</b>). Sem o ponto, depois de vogal, o som fica brando (<b>v</b>, <b>f</b>). Já o ponto numa letra que vem <b>logo depois de uma vogal</b> é daguesh <b>forte</b> e dobra a consoante.";
const SONS = {
  "בּ": "<b>b</b> (sem o ponto seria <b>v</b>)",
  "כּ": "<b>k</b> (no app o kaf é sempre <b>k</b>)",
  "דּ": "<b>d</b> (com ou sem o ponto, sempre <b>d</b>)",
  "גּ": "<b>g</b> (com ou sem o ponto, sempre <b>g</b>)"
};
const NOMES = { "בּ": "bet", "כּ": "kaf", "דּ": "dalet", "גּ": "guimel" };
const lene = l => `<b>Daguesh lene:</b> o ponto no <span class="heb">${l}</span> (${NOMES[l]}) é daguesh <b>lene</b>, porque a letra está no <b>início da palavra</b> — não há vogal antes dela. Por isso ela <b>não é dobrada</b>; o ponto só indica o som duro: ${SONS[l]}.`;
const brando = (l, nome, motivo, som) => `<b>Sem daguesh:</b> o <span class="heb">${l}</span> (${nome}) ${motivo}, por isso não recebe daguesh lene e tem som <b>brando</b>: <b>${som}</b>.`;

const DICAS_LENE = {
  4:  [lene("כּ"), REGRA_LENE],
  8:  [lene("כּ"), REGRA_LENE],
  14: [lene("בּ"), REGRA_LENE],
  15: [lene("בּ"), REGRA_LENE],
  21: [lene("בּ"), REGRA_LENE],
  39: [lene("דּ"), REGRA_LENE],
  45: [lene("כּ"), REGRA_LENE],
  46: [lene("כּ"), REGRA_LENE],
  48: [lene("גּ"), REGRA_LENE],
  49: [lene("כּ"), REGRA_LENE],
  72: [lene("בּ"), REGRA_LENE],
  74: [lene("בּ"), REGRA_LENE],
  85: [lene("בּ"), `<b>Daguesh forte:</b> já o ponto no <span class="heb">יּ</span> (yod) vem <b>logo depois de uma vogal</b> (pataḥ), então é daguesh <b>forte</b> e <b>dobra</b> o yod.`, REGRA_LENE],
  40: [brando("פ", "pe", "vem logo depois de uma vogal (ḥireq)", "f"), REGRA_LENE],
  96: [brando("ב", "bet", "está no fim da palavra, logo depois de uma vogal (ḥolem-vav)", "v"), REGRA_LENE],
  99: [brando("ב", "bet", "vem logo depois do shva audível do צ (que conta como vogal)", "v"), REGRA_LENE]
};
for (const [n, d] of Object.entries(DICAS_LENE)) DICAS[n] = (DICAS[n] || []).concat(d);

// ---- Qameṣ-ḥaṭuf (ŏ) em כָּל ----
const HATUF = `<b>Qameṣ-ḥaṭuf:</b> o sinal sob o <span class="heb">כ</span> parece um qameṣ (<span class="heb">◌ָ</span>), mas aqui é <b>qameṣ-ḥaṭuf</b>, um “o” breve: <b>ŏ</b> (não <b>ā</b>). Ele aparece em <b>sílaba fechada e sem acento</b>. A palavra <span class="heb">כָּל</span> quase sempre se liga à palavra seguinte por maqqef (o tracinho de <span class="heb">כָּל־</span>) e perde o acento; por isso a sílaba <span class="heb">כָל</span> fica fechada e átona, e o sinal se lê <b>o</b>.`;
for (const n of [8, 37, 74]) DICAS[n] = [HATUF].concat(DICAS[n] || []);

// ---- Som brando depois de vogal / daguesh forte em begadkefat ----
const REGRA_BRANDO = `Lembre: as letras <b><span class="heb">ב ג ד כ פ ת</span></b> ficam com som <b>brando</b> (sem o ponto) depois de <b>qualquer som de vogal</b> — vogais cheias (longas ou breves), vogais com letra vocálica (ô, î, û, ê) e também <b>shva audível</b> e <b>ḥaṭefs</b>. Exceções: <b>1)</b> se a letra tem <b>daguesh forte</b> (o ponto mesmo depois de vogal), ela <b>dobra e fica dura</b> (pp, bb); <b>2)</b> depois de <b>shva mudo</b> não há vogal, então a letra recebe daguesh lene e fica dura (p, b). Regra prática: <b>com o ponto → duro; sem o ponto → brando</b>. O <span class="heb">ף</span> final é sempre <b>f</b>.`;
const forteBgk = (l, nome, vogal, dobro) => `<b>Daguesh forte:</b> o ponto no <span class="heb">${l}</span> (${nome}) vem <b>logo depois de uma vogal</b> (${vogal}). Por isso não é lene: é daguesh <b>forte</b>, que <b>dobra</b> a letra e mantém o som <b>duro</b>: <b>${dobro}</b>.`;

// troca o lembrete geral do lene pelo da regra do som brando nas palavras com bet/pe brando
for (const n of [40, 96, 99]) DICAS[n] = DICAS[n].map(d => d === REGRA_LENE ? REGRA_BRANDO : d);
DICAS[51] = [forteBgk("תּ", "tav", "pataḥ", "tt"), REGRA_BRANDO];
DICAS[78] = [forteBgk("כּ", "kaf", "pataḥ", "kk"), REGRA_BRANDO];
