const THEME_POOL = [
  { bg: ['#4e3b6e','#624c82'], primary:'#d4bdf5', wheel:['#b898e0','#ccace8'], grid:'rgba(184,152,224,0.35)', line:'#e8ddfa' },
  { bg: ['#5e3850','#724864'], primary:'#f5c4d8', wheel:['#e098b0','#e8b0c4'], grid:'rgba(224,152,176,0.35)', line:'#fae0ea' },
  { bg: ['#2e4e68','#3e607c'], primary:'#9dd6f0', wheel:['#78b8d8','#90cce8'], grid:'rgba(120,184,216,0.35)', line:'#c8e8f5' },
  { bg: ['#5c3a28','#704c38'], primary:'#f5c89a', wheel:['#e0a070','#e8b488'], grid:'rgba(224,160,112,0.35)', line:'#fae0cc' },
  { bg: ['#5c5038','#706448'], primary:'#f0dc78', wheel:['#d0bc58','#e0cc70'], grid:'rgba(208,188,88,0.35)', line:'#f0e8b0' },
  { bg: ['#42306e','#564482'], primary:'#d0b8f0', wheel:['#b898e0','#ccace8'], grid:'rgba(184,152,224,0.35)', line:'#e4d8fa' },
  { bg: ['#502e58','#64406c'], primary:'#f0bcd8', wheel:['#dc94b4','#e8acc8'], grid:'rgba(220,148,180,0.35)', line:'#fadce8' },
  { bg: ['#28425e','#365474'], primary:'#90cce8', wheel:['#6cb4d4','#84c8e0'], grid:'rgba(108,180,212,0.35)', line:'#c0e4f5' },
  { bg: ['#4e3428','#624438'], primary:'#f0c090', wheel:['#d8a070','#e8b488'], grid:'rgba(216,160,112,0.35)', line:'#fadcc8' },
  { bg: ['#4e4832','#625c44'], primary:'#e8d470', wheel:['#c8b858','#e0cc68'], grid:'rgba(200,184,88,0.35)', line:'#f0e8a8' },
  { bg: ['#3b4e5e','#4c6276'], primary:'#b8ddf0', wheel:['#90c0dc','#a8d0e8'], grid:'rgba(144,192,220,0.35)', line:'#d8eef5' },
  { bg: ['#5e3a4a','#724a5c'], primary:'#f5b8cc', wheel:['#e094ac','#e8acc0'], grid:'rgba(224,148,172,0.35)', line:'#fadce6' },
  { bg: ['#3a5040','#4a6454'], primary:'#a8e0c0', wheel:['#80c4a0','#98d8b4'], grid:'rgba(128,196,160,0.35)', line:'#c8f0dc' },
  { bg: ['#5c4a38','#705e48'], primary:'#f0d098', wheel:['#d8b478','#e8c890'], grid:'rgba(216,180,120,0.35)', line:'#f0e4c8' },
  { bg: ['#4a3860','#5e4874'], primary:'#c8b0f0', wheel:['#b098dc','#c4ace8'], grid:'rgba(176,152,220,0.35)', line:'#e0d8fa' },
  { bg: ['#384e5e','#486276'], primary:'#a8d0f0', wheel:['#80b8dc','#98cce8'], grid:'rgba(128,184,220,0.35)', line:'#c8e4f5' },
  { bg: ['#5e3848','#74485c'], primary:'#f5b8d4', wheel:['#e094b0','#e8acc4'], grid:'rgba(224,148,176,0.35)', line:'#fadce8' },
  { bg: ['#3a5048','#4a645c'], primary:'#a8e0d0', wheel:['#80c4b0','#98d8c8'], grid:'rgba(128,196,176,0.35)', line:'#c8f0e8' },
  { bg: ['#5c4450','#705864'], primary:'#f0c4d8', wheel:['#d8a0b8','#e8b8cc'], grid:'rgba(216,160,184,0.35)', line:'#f0dce8' },
  { bg: ['#4a4050','#5e5464'], primary:'#d0c0e8', wheel:['#b8a0d4','#ccb4e0'], grid:'rgba(184,160,212,0.35)', line:'#e4d8f0' }
];

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const ALL_300_WORDS = {
  "AŞK":"Güçlü duygu","BAL":"Arı yapar","BAŞ":"Vücudun üstü","BEŞ":"Sayı","BUZ":"Donmuş su",
  "CAM":"Saydam","CAN":"Hayat","ÇAY":"Demlenir","ÇÖL":"Kumluk","DAL":"Ağaç kolu",
  "DEM":"Koku","DİK":"Düz","DÜŞ":"Rüya","EL":"Tutar","EŞ":"Kadın","FAL":"Gelecek yorumu",
  "FAR":"Araba ışığı","GAZ":"Yakıt","GÜL":"Kırmızı çiçek","GÜN":"Gündüz","GÖL":"Durgun su",
  "GÖZ":"Görür","ISI":"Sıcaklık","İÇ":"Su iç","İŞ":"Çalışma","KAN":"Kırmızı sıvı",
  "KAR":"Beyaz yağış","KAT":"Binada","KOL":"Omuzdan gelir","KOY":"Deniz girintisi",
  "KÖK":"Toprak altı","KÖY":"Küçük yerleşim","KUL":"Köle","KUM":"Sahilde","KUŞ":"Uçar",
  "KÜP":"Toprak kap","MUM":"Işık verir","NAL":"At ayağında","PİL":"Enerji verir",
  "PUL":"Küçük parça","SAÇ":"Başta çıkar","SAĞ":"Sağlıklı","SAL":"Suda gider",
  "SIR":"Gizli","SOL":"Yön","SÖZ":"Kelime","SÜT":"Bebek içer","TAŞ":"Sert",
  "TEL":"İnce kablo","TOP":"Yuvarlak","TÜP":"Boru","YAĞ":"Sıvı","YAN":"Taraf",
  "YAZ":"Mevsim","YER":"Oturulur","YOL":"Üzerinden gidilir","YÜZ":"Vücut bölümü",
  "ZAR":"İnce katman","ZOR":"Kolay değil",
  "AĞAÇ":"Meyve verir","ALTI":"Sayı","ARAÇ":"Taşıt","ARI":"Bal yapar","ATA":"Ecdat",
  "AVCI":"Hayvan avlar","AYAK":"Yürür","AYNA":"Yansıtır","BABA":"Erkek ebeveyn",
  "BACI":"Kız kardeş","BORU":"Sıvı akıtır","BOYA":"Renklendirir","ÇABA":"Gayret",
  "ÇALI":"Dikenli bitki","ÇATI":"Ev üstü","ÇENE":"Ağız bölümü","DANS":"Müzikle hareket",
  "DERS":"Öğrenilir","DOST":"Arkadaş","DİZİ":"Sıralama","ELEK":"Un eler","ERİK":"Meyve",
  "ESKİ":"Yeni değil","GECE":"Karanlık","GEMİ":"Denizde gider","GENÇ":"Yaşı küçük",
  "HAVA":"Solunur","HIZLI":"Süratli","IŞIK":"Aydınlatır","İĞNE":"Dikiş aracı",
  "İNCE":"Kalın değil","İNEK":"Süt verir","İPEK":"Kumaş","KAPI":"Açılır kapanır",
  "KARA":"Siyah","KAYA":"Büyük taş","KÖŞE":"Dönüm noktası","KULE":"Yüksek",
  "KUPA":"Ödül","KURT":"Vahşi","KUTU":"Saklar","KÜRE":"Yuvarlak","LALE":"Çiçek",
  "MASA":"Üzerine konur","MAVİ":"Renk","NANE":"Bitki","OKUL":"Öğrenci gider",
  "ONAY":"Kabul","OYUN":"Eğlence","ÖDÜL":"Ödüllendirir","ÖZEL":"Özel","RENK":"Görsel özellik",
  "ROTA":"Yol","SAAT":"Zamanı gösterir","SENE":"Yıl","SORU":"Cevap ister","ŞANS":"Talih",
  "ŞARK":"Doğu","ŞİİR":"Yazı türü","TAKI":"Süs","TANE":"Adet","TEPE":"Yüksek yer",
  "UFUK":"Uzak","USTA":"Uzman","UZAK":"Yakın değil","ÜLKE":"Devlet","YASA":"Kural",
  "YAZI":"Kalemle yapılır","YUVA":"Hayvan yatağı",
  "ARABA":"Dört tekerlekli","ASLAN":"Orman kralı","BEBEK":"Küçük","BEDEN":"Vücut",
  "BIÇAK":"Keser","BİLGİ":"Öğrenilir","BULUT":"Gökyüzünde","BURUN":"Koklar",
  "CEKET":"Giyilir","CEVAP":"Karşılık","CEVİZ":"Kuruyemiş","CÜMLE":"Tümce",
  "ÇANTA":"Taşınır","ÇELİK":"Sert metal","ÇILGIN":"Deli","ÇINAR":"Ağaç",
  "ÇOBAN":"Koyun güder","ÇOCUK":"Küçük insan","ÇORAP":"Giyilir","ÇUKUR":"Çöküntü",
  "DAMAT":"Güvey","DAMLA":"Su zerresi","DAVUL":"Vurmalı","DEFNE":"Bitki",
  "DEMET":"Bağlam","DENİZ":"Tuzlu su","DOLAP":"Eşya saklanır","DUDAK":"Ağız bölümü",
  "DUMAN":"Ateşten çıkar","DURAK":"Durma yeri","DUVAR":"Örülür","EKMEK":"Yiyecek",
  "ELMAS":"Değerli taş","ENGEL":"Mani","ERKEK":"Eril","FARE":"Kemirgen","FIRIN":"Pişirir",
  "FİDAN":"Genç ağaç","FİKİR":"Düşünce","GÜNEŞ":"Isıtır","İSTEK":"Arzu","KALEM":"Yazar",
  "KARIN":"Vücut bölümü","KAYAK":"Kış sporu","KAZAK":"Giyilir","KİLİT":"Kapatır",
  "KİRAZ":"Kırmızı meyve","KİTAP":"Okunur","KULAK":"İşitir","LİMON":"Sarı meyve",
  "LOKUM":"Tatlı","MUTLU":"Sevinçli","MÜZİK":"Kulakla dinlenir","NEFES":"Soluk",
  "NESNE":"Eşya","ÖRDEK":"Suda yüzer","ÖRNEK":"Model","PAZAR":"Alışveriş yeri",
  "PİLOT":"Uçak kullanır","PİYON":"Satranç taşı","SAKAL":"Yüz kılı","SEBZE":"Bitki",
  "SİLGE":"Siler","SİMİT":"Hamur işi","SİNEK":"Kanatlı böcek","ŞARAP":"İçki",
  "ŞEHİR":"Büyük yer","ŞEKER":"Tatlı","TARAK":"Saç düzenler","TAVUK":"Yumurtlar",
  "TOPAÇ":"Oyuncak","ÜNİTE":"Bölüm","YILDIZ":"Gece parlar","ZAMAN":"Süre",
  "AĞUSTOS":"Yaz ayı","ANLAMLI":"Mana","ARALIK":"Ay","ARIZA":"Bozukluk",
  "ARKADAŞ":"Dost","ARMUT":"Meyve","BAĞCILIK":"Üzüm işi","BAHAR":"Mevsim",
  "BAKLAVA":"Tatlı","BALIK":"Sudaki","BANYO":"Yıkanma yeri","BAŞARI":"Kazanmak",
  "BEDAVA":"Ücretsiz","BİBER":"Baharat","BİRİM":"Ölçü","BİRLİK":"Beraberlik",
  "BİTMEK":"Sona ermek","BOĞAZ":"Boğum","BONCUK":"Süs","BOSTAN":"Sebzelik",
  "BOYNUZ":"Hayvan azmanı","BÖBREK":"Organ","BÖCEK":"Hayvan","BÖLGE":"Alan",
  "BÜFE":"Yemek yeri","BÜYÜK":"Küçük değil","CADDE":"Sokak","CEHENNEM":"Ateş yeri",
  "CENNET":"Cennet","CESUR":"Korkusuz","CEZA":"Ceza","CİDDİ":"Ciddi","CİMRİ":"Cimri",
  "COŞKU":"Heyecan","CUMA":"Gün","CÜCE":"Kısa","ÇADIR":"Barınak","ÇAKAL":"Hayvan",
  "ÇAKIL":"Taş","ÇAMAŞIR":"Kıyafet","ÇAMUR":"Islak toprak","ÇAPA":"Tarım aracı",
  "ÇARIK":"Ayakkabı","ÇARŞI":"Alışveriş yeri","ÇATLAK":"Çatlamış","ÇAVUŞ":"Askeri rütbe",
  "ÇAYIR":"Otlak","ÇEHRE":"Yüz","ÇEKİÇ":"Vurmalı alet","ÇELEBİ":"Bey",
  "ÇELENK":"Taç","ÇEMBER":"Halka","ÇERÇİ":"Seyyar","ÇEREZ":"Atıştırmalık",
  "ÇETİN":"Zor","ÇİÇEK":"Kokar","ÇİFTÇİ":"Tarımcı","ÇİĞDEM":"Bitki",
  "ÇİLEK":"Kırmızı meyve","ÇİMENTO":"Yapı malzemesi","ÇİNKO":"Madde","ÇİVİ":"Tutacak",
  "ÇİZELGE":"Tablo","ÇİZGİ":"Çizgi","ÇİZİK":"Çizik","ÇOKLUK":"Çokluk",
  "ÇORBA":"Sıvı yemek","ÇUBUK":"Sopa","ÇÜRÜK":"Çürük","DAĞCI":"Dağcı",
  "DAĞLIK":"Dağlık","DAİMA":"Her zaman","DAKİK":"Dakik","DALGA":"Deniz dalgası",
  "DALIŞ":"Dalış","DAMAK":"Ağız içi","DAMAR":"Vücut kanalı","DAMGA":"İz",
  "DANA":"İnek yavrusu","DARA":"Dar","DARBE":"Vuruş","DARGIN":"Kırgın","DARI":"Tahıl",
  "DAVA":"Dava","DAYAK":"Sopa","DAYAN":"Güven","DEĞER":"Kıymet","DEĞİL":"Olumsuz",
  "DEĞİN":"Söz et","DEHA":"Dahi","DEKOR":"Süs","DELİ":"Deli","DEMLİK":"Çaydanlık",
  "DENEK":"Denek","DENGE":"Denge","DEPO":"Saklama yeri","DERGİ":"Yayın","DERİ":"Deri",
  "DERİN":"Derin","DERMAN":"Çare","DOSTLUK":"Arkadaşlık","MUTLULUK":"İyi duygu"
};

const WORDS_PER_LEVEL = [3,3,3,3,3,  3,4,4,4,4,  4,4,5,5,5,  5,5,5,6,6];
const MAX_GENERATION_RETRIES = 15;
const GRID_CENTER = 10;

function getCells(word, x, y, dir) {
  const cells = [];
  for (let i = 0; i < word.length; i++) {
    cells.push({
      x: dir === 'across' ? x + i : x,
      y: dir === 'down' ? y + i : y
    });
  }
  return cells;
}

function findSharedLetters(a, b) {
  const shared = [];
  for (let ai = 0; ai < a.length; ai++) {
    for (let bi = 0; bi < b.length; bi++) {
      if (a[ai] === b[bi]) shared.push({ aIdx: ai, bIdx: bi, letter: a[ai] });
    }
  }
  return shared;
}

function cellsAdjacentOrtho(c1, c2) {
  return Math.abs(c1.x - c2.x) + Math.abs(c1.y - c2.y) <= 1;
}

function cellsSame(c1, c2) {
  return c1.x === c2.x && c1.y === c2.y;
}

function tryPlace(newWord, existing) {
  const results = [];

  for (const ex of existing) {
    const shared = findSharedLetters(newWord, ex.word);
    for (const s of shared) {
      for (const newDir of (ex.dir === 'across' ? ['down'] : ['across'])) {
        let nx, ny;
        if (ex.dir === 'across') {
          nx = ex.x + s.aIdx;
          ny = ex.y - s.bIdx;
        } else {
          nx = ex.x - s.bIdx;
          ny = ex.y + s.aIdx;
        }

        const newCells = getCells(newWord, nx, ny, newDir);

        if (newCells.some(c => c.x < 0 || c.y < 0)) continue;

        let valid = true;
        for (const ex2 of existing) {
          const exCells = getCells(ex2.word, ex2.x, ex2.y, ex2.dir);
          const sameDir = newDir === ex2.dir;
          let hasIntersection = false;

          for (const nc of newCells) {
            for (const ec of exCells) {
              if (cellsSame(nc, ec)) {
                if (sameDir) { valid = false; break; }
                hasIntersection = true;
                const nl = newWord[newCells.indexOf(nc)];
                const el = ex2.word[exCells.indexOf(ec)];
                if (nl !== el) { valid = false; break; }
              }
            }
            if (!valid) break;
          }
          if (!valid) break;

          if (sameDir) {
            const beforeCell = newDir === 'across' ? { x: nx - 1, y: ny } : { x: nx, y: ny - 1 };
            const afterCell = newDir === 'across' ? { x: nx + newWord.length, y: ny } : { x: nx, y: ny + newWord.length };
            for (const ec of exCells) {
              if (cellsSame(beforeCell, ec) || cellsSame(afterCell, ec)) { valid = false; break; }
            }
            if (!valid) break;
          }

          if (!hasIntersection) {
            for (const nc of newCells) {
              for (const ec of exCells) {
                if (cellsAdjacentOrtho(nc, ec)) { valid = false; break; }
              }
              if (!valid) break;
            }
          }
          if (!valid) break;
        }

        if (valid) {
          results.push({ word: newWord, x: nx, y: ny, dir: newDir });
        }
      }
    }
  }

  return results.length > 0 ? results[0] : null;
}

function cellsOverlap(cellsA, cellsB) {
  for (const a of cellsA) {
    for (const b of cellsB) {
      if (a.x === b.x && a.y === b.y) return true;
    }
  }
  return false;
}

function validateIntersections(placed) {
  if (placed.length < 2) return true;
  for (const w1 of placed) {
    const cells1 = getCells(w1.word, w1.x, w1.y, w1.dir);
    let connected = false;
    for (const w2 of placed) {
      if (w1 === w2) continue;
      if (cellsOverlap(cells1, getCells(w2.word, w2.x, w2.y, w2.dir))) {
        connected = true;
        break;
      }
    }
    if (!connected) return false;
  }
  return true;
}

function generateCrossword(words, targetCount) {
  if (words.length < targetCount || targetCount < 1) return null;

  const pool = shuffle([...words]);
  const placed = [];

  const root = pool[0];
  placed.push({ word: root, x: GRID_CENTER, y: GRID_CENTER, dir: 'across' });

  const used = new Set([root]);

  while (placed.length < targetCount) {
    let added = false;

    for (const candidate of pool) {
      if (used.has(candidate)) continue;

      const result = tryPlace(candidate, placed);
      if (result) {
        placed.push(result);
        used.add(candidate);
        added = true;
        break;
      }
    }

    if (!added) return null;
  }

  return validateIntersections(placed) ? placed : null;
}

function _wordsByLength(minLen, maxLen) {
  return Object.keys(ALL_300_WORDS).filter(w => w.length >= minLen && w.length <= maxLen);
}

function _pickPoolForLevel(levelIdx) {
  if (levelIdx < 5) return _wordsByLength(3, 4);
  if (levelIdx < 12) return _wordsByLength(3, 5);
  return Object.keys(ALL_300_WORDS);
}

function getLevelDefinitions() {
  const allLevels = [];
  const usedGlobal = new Set();

  for (let idx = 0; idx < 20; idx++) {
    const targetCount = WORDS_PER_LEVEL[idx] || 3;
    const basePool = shuffle(_pickPoolForLevel(idx).filter(w => !usedGlobal.has(w)));
    let result = null;

    for (let attempt = 0; attempt < MAX_GENERATION_RETRIES; attempt++) {
      const pool = attempt === 0 ? basePool : shuffle(basePool.filter(w => !usedGlobal.has(w)));
      const levelWords = pool.slice(0, Math.min(targetCount + 8, pool.length));
      if (levelWords.length < targetCount) break;
      result = generateCrossword(levelWords, targetCount);
      if (result) break;
    }

    if (!result) {
      const fallback = shuffle(Object.keys(ALL_300_WORDS).filter(w => !usedGlobal.has(w)));
      result = generateCrossword(fallback.slice(0, targetCount + 8), targetCount);
    }

    if (result) {
      const id = idx + 1;
      const theme = THEME_POOL[idx % THEME_POOL.length];
      allLevels.push({ id, name: `Bölüm ${id}`, theme, words: result });
      result.forEach(w => usedGlobal.add(w.word));
      usedGlobal.add(result[0].word);
    }
  }

  return allLevels;
}
