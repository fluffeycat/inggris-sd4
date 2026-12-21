/**
 * Complete 12-Unit Curriculum Data (Kurikulum Merdeka - Fase B - Kelas 4 SD)
 * Based on "My Next Words Grade 4" (Semester 1: Units 1-7 & Semester 2: Units 8-12)
 */
const CHAPTERS_DATA = [
  {
    id: 1,
    slug: 'what-are-you-doing',
    titleEn: 'What Are You Doing?',
    titleId: 'Apa yang Sedang Kamu Lakukan?',
    badge: '📖',
    color: '#ff6b6b',
    bgSoft: '#fff5f5',
    goal: 'Anak dapat bertanya dan menceritakan kegiatan yang sedang dilakukan sekarang menggunakan pola Present Continuous ("What are you doing? I am reading / She is writing / They are discussing.").',
    dialogue: [
      { speaker: 'Aisyah', avatar: 'kid_aisyah', en: 'What are you doing, Cici?', id: 'Apa yang sedang kamu lakukan, Cici?' },
      { speaker: 'Cici', avatar: 'kid_cici', en: 'I am cleaning the table. Aisyah is reading a book in the library!', id: 'Aku sedang membersihkan meja. Aisyah sedang membaca buku di perpustakaan!' }
    ],
    vocab: [
      { en: 'Reading', read: 'ri-ding', id: 'Sedang membaca', icon: 'act_reading' },
      { en: 'Writing', read: 'rai-ting', id: 'Sedang menulis', icon: 'act_writing' },
      { en: 'Discussing', read: 'dis-ka-sing', id: 'Sedang berdiskusi', icon: 'act_discussing' },
      { en: 'Cleaning', read: 'kli-ning', id: 'Sedang membersihkan', icon: 'act_cleaning' },
      { en: 'Borrowing', read: 'bo-ro-ing', id: 'Sedang meminjam', icon: 'act_borrowing' },
      { en: 'Buying', read: 'ba-ying', id: 'Sedang membeli', icon: 'act_buying' },
      { en: 'Drawing', read: 'dro-ing', id: 'Sedang menggambar', icon: 'act_drawing' },
      { en: 'Dancing', read: 'den-sing', id: 'Sedang menari', icon: 'act_dancing' }
    ],
    game: {
      type: 'action_radar',
      title: 'Aksi Teman di Sekolah!',
      instruction: 'Pilih karakter (Aisyah, Cici, Made, atau Joshua), lalu ketuk kegiatan yang sedang berlangsung untuk mendengar kalimat Present Continuous!'
    },
    quiz: [
      {
        q: 'Aisyah berada di perpustakaan sambil membuka buku. Kalimat yang benar adalah...',
        promptIcon: 'act_reading',
        options: [
          { label: 'She is reading a book.', icon: 'act_reading', correct: true },
          { label: 'She is swimming.', icon: 'act_swimming', correct: false },
          { label: 'She is sleeping.', icon: 'home_sleep', correct: false }
        ]
      },
      {
        q: 'Lihat gambar sapu dan kilauan bersih! Jika kamu bertanya "What are you doing?", jawabnya...',
        promptIcon: 'act_cleaning',
        options: [
          { label: 'I am cleaning.', icon: 'act_cleaning', correct: true },
          { label: 'I am dancing.', icon: 'act_dancing', correct: false },
          { label: 'I am buying.', icon: 'act_buying', correct: false }
        ]
      },
      {
        q: 'Dengarkan kalimatnya! Kegiatan manakah yang dimaksud?',
        promptSpeak: 'The students are discussing in the classroom.',
        options: [
          { label: 'Discussing', icon: 'act_discussing', correct: true },
          { label: 'Drawing', icon: 'act_drawing', correct: false },
          { label: 'Writing', icon: 'act_writing', correct: false }
        ]
      },
      {
        q: 'Cici memegang pensil di atas buku tulis. Apa yang sedang Cici lakukan?',
        promptIcon: 'act_writing',
        options: [
          { label: 'Borrowing', icon: 'act_borrowing', correct: false },
          { label: 'Writing', icon: 'act_writing', correct: true },
          { label: 'Eating', icon: 'act_eating', correct: false }
        ]
      }
    ]
  },

  {
    id: 2,
    slug: 'there-are-67-english-books',
    titleEn: 'There Are 67 English Books',
    titleId: 'Angka 50–100 & Hitungan',
    badge: '🔢',
    color: '#ff922b',
    bgSoft: '#fff4e6',
    goal: 'Anak dapat membaca, menghitung, dan menyebutkan angka 50–100 dalam Bahasa Inggris serta operasi hitung dasar (plus, minus, divide, equal) dengan pola "There are...".',
    dialogue: [
      { speaker: 'Aisyah', avatar: 'kid_aisyah', en: 'How many English books are there on the shelf?', id: 'Ada berapa banyak buku Bahasa Inggris di rak?' },
      { speaker: 'Cici', avatar: 'kid_cici', en: 'There are sixty-seven English books! Fifty plus seventeen equals sixty-seven.', id: 'Ada enam puluh tujuh buku Bahasa Inggris! Lima puluh tambah tujuh belas sama dengan enam puluh tujuh.' }
    ],
    vocab: [
      { en: 'Fifty', read: 'fif-ti', id: '50 (Lima puluh)', num: 50, bg: '#ff6b6b' },
      { en: 'Sixty', read: 'siks-ti', id: '60 (Enam puluh)', num: 60, bg: '#ff922b' },
      { en: 'Sixty-seven', read: 'siks-ti se-ven', id: '67 (Enam puluh tujuh)', num: 67, bg: '#fab005' },
      { en: 'Seventy', read: 'se-ven-ti', id: '70 (Tujuh puluh)', num: 70, bg: '#40c057' },
      { en: 'Eighty', read: 'ei-ti', id: '80 (Delapan puluh)', num: 80, bg: '#20c997' },
      { en: 'Ninety', read: 'nain-ti', id: '90 (Sembilan puluh)', num: 90, bg: '#339af0' },
      { en: 'One hundred', read: 'wan han-dred', id: '100 (Seratus)', num: 100, bg: '#7950f2' },
      { en: 'Plus & Minus', read: 'plas end mai-nes', id: 'Tambah & Kurang', icon: 'math_plus' }
    ],
    game: {
      type: 'number_50_100_builder',
      title: 'Rak Buku 50–100 & Kalkulator Seru!',
      instruction: 'Tambah atau kurangi jumlah buku antara 50 sampai 100 dan dengarkan pelafalannya dalam Bahasa Inggris!'
    },
    quiz: [
      {
        q: 'Angka 67 pada kalimat "There are 67 English books" dibaca...',
        promptIcon: 'thing_book',
        options: [
          { label: 'Sixty-seven', num: 67, bg: '#fab005', correct: true },
          { label: 'Seventy-six', num: 76, bg: '#339af0', correct: false },
          { label: 'Fifty-seven', num: 57, bg: '#ff6b6b', correct: false }
        ]
      },
      {
        q: 'Hasil dari "Fifty plus thirty" adalah...',
        promptIcon: 'math_plus',
        options: [
          { label: 'Seventy', num: 70, bg: '#40c057', correct: false },
          { label: 'Eighty', num: 80, bg: '#20c997', correct: true },
          { label: 'Ninety', num: 90, bg: '#339af0', correct: false }
        ]
      },
      {
        q: 'Dengarkan angkanya! Mana angka yang disebutkan?',
        promptSpeak: 'There are ninety-five books.',
        options: [
          { label: '95', num: 95, bg: '#7950f2', correct: true },
          { label: '59', num: 59, bg: '#ff922b', correct: false },
          { label: '85', num: 85, bg: '#40c057', correct: false }
        ]
      },
      {
        q: 'Angka seratus dalam Bahasa Inggris adalah...',
        promptIcon: 'math_equal',
        options: [
          { label: 'Ninety', num: 90, bg: '#339af0', correct: false },
          { label: 'One hundred', num: 100, bg: '#7950f2', correct: true },
          { label: 'Eighty', num: 80, bg: '#20c997', correct: false }
        ]
      }
    ]
  },

  {
    id: 3,
    slug: 'my-living-room-is-beside-the-kitchen',
    titleEn: 'My Living Room is Beside The Kitchen',
    titleId: 'Ruangan di Rumah & Posisinya',
    badge: '🏠',
    color: '#fab005',
    bgSoft: '#fff9db',
    goal: 'Anak dapat menyebutkan nama ruangan di rumah (living room, bedroom, bathroom, dining room, kitchen, garage), kata sifat (clean, dirty, tidy, big, empty), dan preposisi (beside, behind).',
    dialogue: [
      { speaker: 'Joshua', avatar: 'kid_joshua', en: 'Where is the kitchen? My living room is beside the kitchen.', id: 'Di mana dapurnya? Ruang tamuku berada di samping dapur.' },
      { speaker: 'Made', avatar: 'kid_made', en: 'The bedroom is behind the living room. Look, my room is clean and tidy!', id: 'Kamar tidur berada di belakang ruang tamu. Lihat, kamarku bersih dan rapi!' }
    ],
    vocab: [
      { en: 'Living room', read: 'li-ving rum', id: 'Ruang tamu', icon: 'room_living' },
      { en: 'Bedroom', read: 'bed-rum', id: 'Kamar tidur', icon: 'room_bedroom' },
      { en: 'Bathroom', read: 'bath-rum', id: 'Kamar mandi', icon: 'room_bathroom' },
      { en: 'Dining room', read: 'dai-ning rum', id: 'Ruang makan', icon: 'room_dining' },
      { en: 'Kitchen', read: 'ki-cen', id: 'Dapur', icon: 'room_kitchen' },
      { en: 'Garage', read: 'ge-raj', id: 'Garasi', icon: 'room_garage' },
      { en: 'Beside', read: 'bi-said', id: 'Di samping', icon: 'prep_beside' },
      { en: 'Clean & Tidy', read: 'klin end tai-di', id: 'Bersih & Rapi', icon: 'cond_tidy' }
    ],
    game: {
      type: 'house_room_explorer',
      title: 'Peta Rumah Joshua & Kondisi Ruangan!',
      instruction: 'Ketuk ruangan di rumah atau pilih kata sifatnya (Clean, Dirty, Tidy, Big, Empty) untuk mendengar deskripsi ruangannya!'
    },
    quiz: [
      {
        q: 'Ruangan tempat ibu memasak makanan adalah...',
        promptIcon: 'room_kitchen',
        options: [
          { label: 'Kitchen', icon: 'room_kitchen', correct: true },
          { label: 'Garage', icon: 'room_garage', correct: false },
          { label: 'Bathroom', icon: 'room_bathroom', correct: false }
        ]
      },
      {
        q: 'Tempat kita memarkir sepeda atau motor di rumah disebut...',
        promptIcon: 'room_garage',
        options: [
          { label: 'Dining room', icon: 'room_dining', correct: false },
          { label: 'Garage', icon: 'room_garage', correct: true },
          { label: 'Bedroom', icon: 'room_bedroom', correct: false }
        ]
      },
      {
        q: 'Dengarkan kalimatnya! Di mana letak ruang tamu?',
        promptSpeak: 'The living room is beside the bathroom.',
        options: [
          { label: 'Beside (di samping)', icon: 'prep_beside', correct: true },
          { label: 'Behind (di belakang)', icon: 'prep_behind', correct: false },
          { label: 'Dirty (kotor)', icon: 'cond_dirty', correct: false }
        ]
      },
      {
        q: 'Kamar tidurmu sangat rapi dan tidak berantakan! Kata sifatnya adalah...',
        promptIcon: 'cond_tidy',
        options: [
          { label: 'Dirty', icon: 'cond_dirty', correct: false },
          { label: 'Empty', icon: 'cond_empty', correct: false },
          { label: 'Tidy', icon: 'cond_tidy', correct: true }
        ]
      }
    ]
  },

  {
    id: 4,
    slug: 'cici-cooks-in-the-kitchen',
    titleEn: 'Cici Cooks in The Kitchen',
    titleId: 'Kegiatan di Rumah (Simple Present)',
    badge: '🍳',
    color: '#40c057',
    bgSoft: '#ebfbee',
    goal: 'Anak dapat menggunakan Simple Present Tense untuk menceritakan aktivitas anggota keluarga di rumah (cooks, reads, watches, sleeps, takes a bath, doesn\'t/don\'t study).',
    dialogue: [
      { speaker: 'Cici', avatar: 'kid_cici', en: 'Mrs. Neneng cooks in the kitchen. Mr. Ilham reads a book in the living room.', id: 'Ibu Neneng memasak di dapur. Pak Ilham membaca buku di ruang tamu.' },
      { speaker: 'Joshua', avatar: 'kid_joshua', en: 'I take a bath everyday! Cici sleeps in the bedroom, and I watch TV on Saturday.', id: 'Aku mandi setiap hari! Cici tidur di kamar tidur, dan aku menonton TV pada hari Sabtu.' }
    ],
    vocab: [
      { en: 'Cooks', read: 'kuks', id: 'Memasak', icon: 'home_cook' },
      { en: 'Reads a book', read: 'ridz e buk', id: 'Membaca buku', icon: 'act_reading' },
      { en: 'Watches TV', read: 'woc-ez ti-vi', id: 'Menonton TV', icon: 'home_watch_tv' },
      { en: 'Sleeps', read: 'slips', id: 'Tidur', icon: 'home_sleep' },
      { en: 'Takes a bath', read: 'teiks e bath', id: 'Mandi', icon: 'home_take_bath' },
      { en: 'Studies', read: 'sta-diz', id: 'Belajar', icon: 'home_study' },
      { en: 'Has dinner', read: 'hez di-ner', id: 'Makan malam', icon: 'home_dinner' }
    ],
    game: {
      type: 'family_home_actions',
      title: 'Aktivitas Keluarga di Rumah!',
      instruction: 'Pilih anggota keluarga (Mr. Ilham, Mrs. Neneng, Cici, atau Joshua), lalu ketuk kegiatannya untuk mendengar kalimat yang benar!'
    },
    quiz: [
      {
        q: 'Ibu Neneng menggoreng ikan di dapur -> "Mrs. Neneng ... in the kitchen."',
        promptIcon: 'home_cook',
        options: [
          { label: 'cooks', icon: 'home_cook', correct: true },
          { label: 'sleeps', icon: 'home_sleep', correct: false },
          { label: 'takes a bath', icon: 'home_take_bath', correct: false }
        ]
      },
      {
        q: 'Setiap hari Sabtu Joshua menonton televisi. Kalimat yang tepat adalah...',
        promptIcon: 'home_watch_tv',
        options: [
          { label: 'Joshua watches TV.', icon: 'home_watch_tv', correct: true },
          { label: 'Joshua cooks fish.', icon: 'home_cook', correct: false },
          { label: 'Joshua sleeps.', icon: 'home_sleep', correct: false }
        ]
      },
      {
        q: 'Dengarkan kalimatnya! Siapakah yang melakukan kegiatan ini?',
        promptSpeak: 'Cici sleeps in the bedroom.',
        options: [
          { label: 'Sleeps (Tidur)', icon: 'home_sleep', correct: true },
          { label: 'Reads (Membaca)', icon: 'act_reading', correct: false },
          { label: 'Studies (Belajar)', icon: 'home_study', correct: false }
        ]
      },
      {
        q: 'Untuk dua orang (Joshua and Made), kata negatif "tidak belajar" memakai...',
        promptIcon: 'home_study',
        options: [
          { label: "doesn't study", icon: 'sad_no', correct: false },
          { label: "don't study", icon: 'home_study', correct: true },
          { label: 'is not', icon: 'cond_empty', correct: false }
        ]
      }
    ]
  },

  {
    id: 5,
    slug: 'where-is-my-pencil',
    titleEn: 'Where is My Pencil?',
    titleId: 'Benda di Ruang Tamu & Kamar Tidur',
    badge: '🛋️',
    color: '#20c997',
    bgSoft: '#e6fcf5',
    goal: 'Anak dapat menamai benda-benda di ruang tamu dan kamar tidur (table, lamp, sofa, vase, television, clock, bed, pillow, bolster, wardrobe, blanket) serta memakai in, on, between.',
    dialogue: [
      { speaker: 'Cici', avatar: 'kid_cici', en: 'Where is my pencil? Look, there is a pencil on the table beside the vase!', id: 'Di mana pensilku? Lihat, ada sebuah pensil di atas meja di samping vas!' },
      { speaker: 'Made', avatar: 'kid_made', en: 'There are two pillows and a bolster on the bed. The shirt is in the wardrobe.', id: 'Ada dua bantal dan satu guling di atas kasur. Baju ada di dalam lemari pakaian.' }
    ],
    vocab: [
      { en: 'Table', read: 'tei-bel', id: 'Meja', icon: 'item_table' },
      { en: 'Sofa', read: 'sou-fa', id: 'Sofa', icon: 'item_sofa' },
      { en: 'Vase', read: 'veis', id: 'Vas bunga', icon: 'item_vase' },
      { en: 'Lamp', read: 'lemp', id: 'Lampu', icon: 'item_lamp' },
      { en: 'Clock', read: 'klok', id: 'Jam dinding', icon: 'item_clock' },
      { en: 'Pillow & Bolster', read: 'pi-lou end bols-ter', id: 'Bantal & Guling', icon: 'item_pillow' },
      { en: 'Blanket', read: 'bleng-ket', id: 'Selimut', icon: 'item_blanket' },
      { en: 'Wardrobe', read: 'wor-droub', id: 'Lemari pakaian', icon: 'item_wardrobe' }
    ],
    game: {
      type: 'room_object_finder',
      title: 'Rapikan Kamar & Ruang Tamu!',
      instruction: 'Ketuk benda-benda di bawah ini untuk mendengarkan kalimat letaknya ("There is a... in/on/between...")!'
    },
    quiz: [
      {
        q: 'Benda empuk untuk menyandarkan kepala saat tidur disebut...',
        promptIcon: 'item_pillow',
        options: [
          { label: 'Pillow', icon: 'item_pillow', correct: true },
          { label: 'Table', icon: 'item_table', correct: false },
          { label: 'Lamp', icon: 'item_lamp', correct: false }
        ]
      },
      {
        q: 'Tempat menyimpan baju dan celana agar rapi di kamar adalah...',
        promptIcon: 'item_wardrobe',
        options: [
          { label: 'Vase', icon: 'item_vase', correct: false },
          { label: 'Wardrobe', icon: 'item_wardrobe', correct: true },
          { label: 'Clock', icon: 'item_clock', correct: false }
        ]
      },
      {
        q: 'Dengarkan! Benda apa yang ada di atas meja?',
        promptSpeak: 'There is a vase on the table.',
        options: [
          { label: 'Vase', icon: 'item_vase', correct: true },
          { label: 'Blanket', icon: 'item_blanket', correct: false },
          { label: 'Mirror', icon: 'item_mirror', correct: false }
        ]
      },
      {
        q: 'Susun huruf acak "C K L O C" menjadi nama benda penunjuk waktu!',
        promptIcon: 'item_clock',
        options: [
          { label: 'Chair', icon: 'item_chair', correct: false },
          { label: 'Clock', icon: 'item_clock', correct: true },
          { label: 'Cupboard', icon: 'item_cupboard', correct: false }
        ]
      }
    ]
  },

  {
    id: 6,
    slug: 'the-stove-is-in-the-kitchen',
    titleEn: 'The Stove is in The Kitchen',
    titleId: 'Benda di Dapur & Kamar Mandi',
    badge: '🍽️',
    color: '#339af0',
    bgSoft: '#e7f5ff',
    goal: 'Anak dapat menyebutkan benda-benda di dapur (stove, plate, spoon, fork, glass, bowl, pan, frying pan) dan kamar mandi (bathtub, soap, toothpaste, toothbrush, shampoo, towel, dipper).',
    dialogue: [
      { speaker: 'Cici', avatar: 'kid_cici', en: 'The stove and the frying pan are in the kitchen. Where is Kimi?', id: 'Kompor dan wajan penggorengan ada di dapur. Di mana Kimi?' },
      { speaker: 'Kimi', avatar: 'kimi_cat', en: 'Meow! I am under the table! In the bathroom, there are soap, shampoo, and a towel.', id: 'Meong! Aku di bawah meja! Di kamar mandi ada sabun, sampo, dan handuk.' }
    ],
    vocab: [
      { en: 'Stove', read: 'stouv', id: 'Kompor', icon: 'kit_stove' },
      { en: 'Plate', read: 'pleit', id: 'Piring', icon: 'kit_plate' },
      { en: 'Spoon & Fork', read: 'spun end fork', id: 'Sendok & Garpu', icon: 'kit_spoon' },
      { en: 'Frying pan', read: 'fra-ying pen', id: 'Wajan penggorengan', icon: 'kit_frying_pan' },
      { en: 'Soap', read: 'soup', id: 'Sabun', icon: 'bath_soap' },
      { en: 'Toothbrush', read: 'tuth-brasy', id: 'Sikat gigi', icon: 'bath_toothbrush' },
      { en: 'Towel', read: 'ta-wel', id: 'Handuk', icon: 'bath_towel' },
      { en: 'Dipper', read: 'di-per', id: 'Gayung', icon: 'bath_dipper' }
    ],
    game: {
      type: 'kitchen_bath_sorter',
      title: 'Dapur atau Kamar Mandi?',
      instruction: 'Pilih ruangan (Kitchen atau Bathroom), lalu ketuk benda yang tepat berada di ruangan tersebut!'
    },
    quiz: [
      {
        q: 'Alat untuk memasak yang menyala di dapur adalah...',
        promptIcon: 'kit_stove',
        options: [
          { label: 'Stove', icon: 'kit_stove', correct: true },
          { label: 'Towel', icon: 'bath_towel', correct: false },
          { label: 'Soap', icon: 'bath_soap', correct: false }
        ]
      },
      {
        q: 'Setelah mandi kita mengeringkan badan memakai...',
        promptIcon: 'bath_towel',
        options: [
          { label: 'Plate', icon: 'kit_plate', correct: false },
          { label: 'Towel', icon: 'bath_towel', correct: true },
          { label: 'Spoon', icon: 'kit_spoon', correct: false }
        ]
      },
      {
        q: 'Dengarkan! Benda apakah yang ada di kamar mandi?',
        promptSpeak: 'The dipper is in the bathroom.',
        options: [
          { label: 'Dipper (Gayung)', icon: 'bath_dipper', correct: true },
          { label: 'Frying pan', icon: 'kit_frying_pan', correct: false },
          { label: 'Bowl', icon: 'kit_bowl', correct: false }
        ]
      },
      {
        q: 'Untuk menggosok gigi agar bersih kita butuh toothpaste dan...',
        promptIcon: 'bath_toothbrush',
        options: [
          { label: 'Fork', icon: 'kit_fork', correct: false },
          { label: 'Toothbrush', icon: 'bath_toothbrush', correct: true },
          { label: 'Glass', icon: 'kit_glass', correct: false }
        ]
      }
    ]
  },

  {
    id: 7,
    slug: 'i-can-make-fried-egg',
    titleEn: 'I Can Make Fried Egg in The Kitchen',
    titleId: 'Kemampuanku (Can / Cannot)',
    badge: '🍳',
    color: '#5c7cfa',
    bgSoft: '#edf2ff',
    goal: 'Anak dapat mengungkapkan kemampuan dan ketidakmampuan melakukan aktivitas di ruangan rumah menggunakan "can" dan "cannot / can\'t".',
    dialogue: [
      { speaker: 'Cici', avatar: 'kid_cici', en: 'I am in the kitchen. I can make fried egg! Aisyah can cook noodle.', id: 'Aku di dapur. Aku bisa membuat telur goreng! Aisyah bisa memasak mi.' },
      { speaker: 'Made', avatar: 'kid_made', en: 'Made and Joshua are in the living room. They can watch television, but they cannot cook in the bedroom!', id: 'Made dan Joshua di ruang tamu. Mereka bisa menonton TV, tapi tidak bisa memasak di kamar tidur!' }
    ],
    vocab: [
      { en: 'Can', read: 'ken', id: 'Bisa / Dapat', icon: 'can_yes' },
      { en: 'Cannot', read: 'ken-not', id: 'Tidak bisa', icon: 'can_no' },
      { en: 'Make fried egg', read: 'meik fraid eg', id: 'Membuat telur goreng', icon: 'food_fried_egg' },
      { en: 'Cook noodle', read: 'kuk nu-del', id: 'Memasak mi', icon: 'food_noodle' },
      { en: 'Watch television', read: 'woc te-le-vi-syen', id: 'Menonton televisi', icon: 'home_watch_tv' },
      { en: 'Read a book', read: 'rid e buk', id: 'Membaca buku', icon: 'act_reading' }
    ],
    game: {
      type: 'can_cannot_studio',
      title: 'Papan Bakat: Can atau Cannot?',
      instruction: 'Pilih "Can (Bisa)" atau "Cannot (Tidak Bisa)", lalu ketuk kegiatan untuk membuat kalimatnya!'
    },
    quiz: [
      {
        q: 'Cici memegang spatula di depan kompor -> "Cici ... make fried egg in the kitchen."',
        promptIcon: 'food_fried_egg',
        options: [
          { label: 'can', icon: 'can_yes', correct: true },
          { label: 'cannot', icon: 'can_no', correct: false },
          { label: 'is not', icon: 'cond_empty', correct: false }
        ]
      },
      {
        q: 'Aisyah berada di dapur -> "She can ... noodle."',
        promptIcon: 'food_noodle',
        options: [
          { label: 'sleep', icon: 'home_sleep', correct: false },
          { label: 'cook', icon: 'food_noodle', correct: true },
          { label: 'swim', icon: 'act_swimming', correct: false }
        ]
      },
      {
        q: 'Dengarkan kalimatnya! Di mana Made dan Joshua berada?',
        promptSpeak: 'They can watch television in the living room.',
        options: [
          { label: 'Living room', icon: 'room_living', correct: true },
          { label: 'Bathroom', icon: 'room_bathroom', correct: false },
          { label: 'Garage', icon: 'room_garage', correct: false }
        ]
      },
      {
        q: 'Bisakah kita berenang di atas kasur? Jawab yang masuk akal adalah...',
        promptIcon: 'item_bed',
        options: [
          { label: 'Yes, I can.', icon: 'can_yes', correct: false },
          { label: 'No, I cannot.', icon: 'can_no', correct: true },
          { label: 'It is a stove.', icon: 'kit_stove', correct: false }
        ]
      }
    ]
  },

  {
    id: 8,
    slug: 'be-on-time',
    titleEn: 'Be On Time!',
    titleId: 'Membaca Jam (Telling Time)',
    badge: '⏰',
    color: '#7950f2',
    bgSoft: '#f3f0ff',
    goal: 'Anak dapat bertanya dan menyebutkan waktu dalam Bahasa Inggris: o\'clock (tepat), half past (lewat 30 menit), quarter past (lewat 15 menit), dan quarter to (kurang 15 menit).',
    dialogue: [
      { speaker: 'Joshua', avatar: 'kid_joshua', en: 'What time is it?', id: 'Jam berapa sekarang?' },
      { speaker: 'Kimi', avatar: 'kimi_cat', en: 'It is half past eight! Let us be on time for school.', id: 'Sekarang pukul setengah sembilan (08.30)! Ayo tepat waktu ke sekolah.' }
    ],
    vocab: [
      { en: "One o'clock", read: 'wan o-klok', id: '01.00 (Jam 1 tepat)', clock: [1, 0], bg: '#e7f5ff' },
      { en: "Twelve o'clock", read: 'twelv o-klok', id: '12.00 (Jam 12 tepat)', clock: [12, 0], bg: '#fff4e6' },
      { en: 'Half past eight', read: 'haf past eit', id: '08.30 (Setengah 9)', clock: [8, 30], bg: '#ebfbee' },
      { en: 'Half past ten', read: 'haf past ten', id: '10.30 (Setengah 11)', clock: [10, 30], bg: '#fff9db' },
      { en: 'Quarter past eight', read: 'kwor-ter past eit', id: '08.15 (Jam 8 lewat 15)', clock: [8, 15], bg: '#f3f0ff' },
      { en: 'Quarter to twelve', read: 'kwor-ter tu twelv', id: '11.45 (Jam 12 kurang 15)', clock: [11, 45], bg: '#fff0f6' }
    ],
    game: {
      type: 'clock_time_lab',
      title: 'Laboratorium Jam Tepat Waktu!',
      instruction: 'Ketuk tombol waktu di bawah untuk memutar jarum jam dan mendengarkan cara membacanya dalam Bahasa Inggris!'
    },
    quiz: [
      {
        q: 'Jarum jam menunjuk pukul 08.30 (setengah sembilan). Bahasa Inggrisnya adalah...',
        promptIcon: 'time_half_past',
        options: [
          { label: 'Half past eight', clock: [8, 30], bg: '#ebfbee', correct: true },
          { label: "Eight o'clock", clock: [8, 0], bg: '#e7f5ff', correct: false },
          { label: 'Quarter past eight', clock: [8, 15], bg: '#f3f0ff', correct: false }
        ]
      },
      {
        q: 'Pukul 01.00 tepat disebut...',
        promptIcon: 'time_oclock',
        options: [
          { label: 'Half past one', clock: [1, 30], bg: '#fff9db', correct: false },
          { label: "One o'clock", clock: [1, 0], bg: '#e7f5ff', correct: true },
          { label: 'Quarter to one', clock: [12, 45], bg: '#fff0f6', correct: false }
        ]
      },
      {
        q: 'Dengarkan jamnya! Gambar jam manakah yang benar?',
        promptSpeak: 'It is quarter to twelve.',
        options: [
          { label: '11.45', clock: [11, 45], bg: '#fff0f6', correct: true },
          { label: '12.15', clock: [12, 15], bg: '#e7f5ff', correct: false },
          { label: '12.30', clock: [12, 30], bg: '#ebfbee', correct: false }
        ]
      },
      {
        q: 'Pukul 08.15 (jam 8 lewat seperempat) dibaca...',
        promptIcon: 'time_quarter_past',
        options: [
          { label: 'Quarter to eight', clock: [7, 45], bg: '#fff4e6', correct: false },
          { label: 'Quarter past eight', clock: [8, 15], bg: '#f3f0ff', correct: true },
          { label: 'Half past eight', clock: [8, 30], bg: '#ebfbee', correct: false }
        ]
      }
    ]
  },

  {
    id: 9,
    slug: 'go-to-school-after-having-breakfast',
    titleEn: 'I Go to School after Having Breakfast',
    titleId: 'Rutinitas Harian dari Pagi ke Malam',
    badge: '☀️',
    color: '#e64980',
    bgSoft: '#fff0f6',
    goal: 'Anak dapat menyebutkan urutan aktivitas harian (get up, take a bath, brush teeth, water the flowers, have breakfast, go to school, pray, go to sleep) beserta jamnya.',
    dialogue: [
      { speaker: 'Mom', avatar: 'mom_neneng', en: 'Good morning Made, come on, wake up! Take a bath and brush your teeth.', id: 'Selamat pagi Made, ayo bangun! Mandi dan sikat gigimu.' },
      { speaker: 'Made', avatar: 'kid_made', en: 'Okay Mom! I go to school at half past six after having breakfast.', id: 'Baik Bu! Aku berangkat sekolah pukul setengah tujuh setelah sarapan.' }
    ],
    vocab: [
      { en: 'Get up', read: 'get ap', id: 'Bangun tidur', icon: 'rt_get_up' },
      { en: 'Take a bath', read: 'teik e bath', id: 'Mandi', icon: 'home_take_bath' },
      { en: 'Brush your teeth', read: 'brasy yor tith', id: 'Menggosok gigi', icon: 'rt_brush_teeth' },
      { en: 'Water the flowers', read: 'wo-ter de flau-erz', id: 'Menyiram bunga', icon: 'rt_water_flowers' },
      { en: 'Have breakfast', read: 'hev brek-fest', id: 'Sarapan pagi', icon: 'rt_breakfast' },
      { en: 'Go to school', read: 'gou tu skul', id: 'Berangkat sekolah', icon: 'rt_go_school' },
      { en: 'Pray', read: 'prei', id: 'Beribadah / Salat', icon: 'rt_pray' },
      { en: 'Go to sleep', read: 'gou tu slip', id: 'Tidur malam', icon: 'rt_go_sleep' }
    ],
    game: {
      type: 'daily_routine_sequencer',
      title: 'Urutan Hari Hebat Made!',
      instruction: 'Ketuk aktivitas harian dari pagi hingga malam untuk mendengar kalimat lengkap dengan waktunya!'
    },
    quiz: [
      {
        q: 'Sebelum berangkat sekolah di pagi hari, kita makan pagi atau...',
        promptIcon: 'rt_breakfast',
        options: [
          { label: 'Have breakfast', icon: 'rt_breakfast', correct: true },
          { label: 'Go to sleep', icon: 'rt_go_sleep', correct: false },
          { label: 'Water the flowers', icon: 'rt_water_flowers', correct: false }
        ]
      },
      {
        q: 'Kegiatan merawat tanaman di halaman dengan menyiramnya adalah...',
        promptIcon: 'rt_water_flowers',
        options: [
          { label: 'Brush teeth', icon: 'rt_brush_teeth', correct: false },
          { label: 'Water the flowers', icon: 'rt_water_flowers', correct: true },
          { label: 'Get up', icon: 'rt_get_up', correct: false }
        ]
      },
      {
        q: 'Dengarkan! Apa yang dia lakukan pukul 6 tepat?',
        promptSpeak: 'He takes a bath at six o clock.',
        options: [
          { label: 'Takes a bath', icon: 'home_take_bath', correct: true },
          { label: 'Goes to work', icon: 'rt_work', correct: false },
          { label: 'Prays', icon: 'rt_pray', correct: false }
        ]
      },
      {
        q: 'Pada pukul 09.30 malam setelah belajar, kita bersiap untuk...',
        promptIcon: 'rt_go_sleep',
        options: [
          { label: 'Go to school', icon: 'rt_go_school', correct: false },
          { label: 'Go to sleep', icon: 'rt_go_sleep', correct: true },
          { label: 'Get up', icon: 'rt_get_up', correct: false }
        ]
      }
    ]
  },

  {
    id: 10,
    slug: 'he-always-gets-up-at-5-oclock',
    titleEn: "He Always Gets Up at 5 O'clock",
    titleId: 'Seberapa Sering? (Always – Never)',
    badge: '📅',
    color: '#0ca678',
    bgSoft: '#e6fcf5',
    goal: 'Anak dapat menggunakan kata keterangan frekuensi (Always 100%, Usually 80%, Sometimes 50%, Never 0%) dalam kalimat Simple Present.',
    dialogue: [
      { speaker: 'Grandpa', avatar: 'grandpa', en: 'What do you do on Sunday morning?', id: 'Apa yang kamu lakukan pada Minggu pagi?' },
      { speaker: 'Fahri', avatar: 'kid_fahri', en: 'I always fish at the river! On school days, I always get up at 5 o\'clock and never come late.', id: 'Aku selalu memancing di sungai! Di hari sekolah, aku selalu bangun jam 5 dan tidak pernah terlambat.' }
    ],
    vocab: [
      { en: 'Always', read: 'ol-weiz', id: 'Selalu (100%)', icon: 'freq_always' },
      { en: 'Usually', read: 'yu-syu-a-li', id: 'Biasanya (80%)', icon: 'freq_usually' },
      { en: 'Sometimes', read: 'sam-taimz', id: 'Kadang-kadang (50%)', icon: 'freq_sometimes' },
      { en: 'Never', read: 'ne-ver', id: 'Tidak pernah (0%)', icon: 'freq_never' },
      { en: 'Fish at the river', read: 'fisy et de ri-ver', id: 'Memancing di sungai', icon: 'act_fishing' },
      { en: 'Gets up early', read: 'gets ap er-li', id: 'Bangun lebih awal', icon: 'rt_get_up' }
    ],
    game: {
      type: 'frequency_meter',
      title: 'Pengukur Kebiasaan Fahri!',
      instruction: 'Pilih tingkat kebiasaan (Always, Usually, Sometimes, Never) lalu ketuk kegiatan untuk mendengar kalimatnya!'
    },
    quiz: [
      {
        q: 'Kebiasaan yang dilakukan setiap hari tanpa absen (100%) disebut...',
        promptIcon: 'freq_always',
        options: [
          { label: 'Always', icon: 'freq_always', correct: true },
          { label: 'Sometimes', icon: 'freq_sometimes', correct: false },
          { label: 'Never', icon: 'freq_never', correct: false }
        ]
      },
      {
        q: 'Fahri TIDAK PERNAH terlambat sekolah (0%) -> "Fahri ... goes to school late."',
        promptIcon: 'freq_never',
        options: [
          { label: 'always', icon: 'freq_always', correct: false },
          { label: 'never', icon: 'freq_never', correct: true },
          { label: 'usually', icon: 'freq_usually', correct: false }
        ]
      },
      {
        q: 'Dengarkan! Apa yang Fahri lakukan pukul 04.30?',
        promptSpeak: 'Fahri usually takes a bath at four thirty.',
        options: [
          { label: 'Usually (80%)', icon: 'freq_usually', correct: true },
          { label: 'Never (0%)', icon: 'freq_never', correct: false },
          { label: 'Sometimes (50%)', icon: 'freq_sometimes', correct: false }
        ]
      },
      {
        q: 'Hobi yang dilakukan Fahri bersama kakek di hari Minggu pagi adalah...',
        promptIcon: 'act_fishing',
        options: [
          { label: 'Cooking', icon: 'home_cook', correct: false },
          { label: 'Fishing', icon: 'act_fishing', correct: true },
          { label: 'Driving', icon: 'trans_car', correct: false }
        ]
      }
    ]
  },

  {
    id: 11,
    slug: 'how-do-you-go-to-school',
    titleEn: 'How Do You Go to School?',
    titleId: 'Alat Transportasi',
    badge: '🚌',
    color: '#fd7e14',
    bgSoft: '#fff4e6',
    goal: 'Anak dapat mengenali dan menyebutkan berbagai alat transportasi darat, laut, dan udara (bike, pedicab, motorcycle, car, bus, train, boat, ship, plane, helicopter, truck).',
    dialogue: [
      { speaker: 'Cici', avatar: 'kid_cici', en: 'Look! It is a bike and that is a pedicab. How do you go to school?', id: 'Lihat! Ini sepeda dan itu becak. Bagaimana kamu pergi ke sekolah?' },
      { speaker: 'Joshua', avatar: 'kid_joshua', en: 'I go to school by bike! My father goes to work by bus, and a plane flies in the sky.', id: 'Aku pergi ke sekolah naik sepeda! Ayahku pergi bekerja naik bus, dan pesawat terbang di langit.' }
    ],
    vocab: [
      { en: 'Bike', read: 'baik', id: 'Sepeda', icon: 'trans_bike' },
      { en: 'Pedicab', read: 'pe-di-keb', id: 'Becak', icon: 'trans_pedicab' },
      { en: 'Motorcycle', read: 'mou-ter-sai-kel', id: 'Sepeda motor', icon: 'trans_motorcycle' },
      { en: 'Car', read: 'kar', id: 'Mobil', icon: 'trans_car' },
      { en: 'Bus', read: 'bas', id: 'Bus', icon: 'trans_bus' },
      { en: 'Train', read: 'trein', id: 'Kereta api', icon: 'trans_train' },
      { en: 'Plane', read: 'plein', id: 'Pesawat terbang', icon: 'trans_plane' },
      { en: 'Ship & Boat', read: 'syip end bout', id: 'Kapal & Perahu', icon: 'trans_ship' }
    ],
    game: {
      type: 'transport_garage',
      title: 'Garasi Transportasi & Lagu Bus!',
      instruction: 'Ketuk kendaraan di darat, laut, atau udara untuk mendengar suara pengucapan "It is a..."!'
    },
    quiz: [
      {
        q: 'Kendaraan beroda tiga yang dikayuh pengemudi disebut...',
        promptIcon: 'trans_pedicab',
        options: [
          { label: 'Pedicab', icon: 'trans_pedicab', correct: true },
          { label: 'Train', icon: 'trans_train', correct: false },
          { label: 'Plane', icon: 'trans_plane', correct: false }
        ]
      },
      {
        q: 'Alat transportasi udara yang bisa mengantarmu ke luar pulau dengan cepat adalah...',
        promptIcon: 'trans_plane',
        options: [
          { label: 'Ship', icon: 'trans_ship', correct: false },
          { label: 'Plane', icon: 'trans_plane', correct: true },
          { label: 'Truck', icon: 'trans_truck', correct: false }
        ]
      },
      {
        q: 'Dengarkan kalimatnya! Kendaraan mana yang dimaksud?',
        promptSpeak: 'That is a train!',
        options: [
          { label: 'Train', icon: 'trans_train', correct: true },
          { label: 'Bus', icon: 'trans_bus', correct: false },
          { label: 'Helicopter', icon: 'trans_helicopter', correct: false }
        ]
      },
      {
        q: 'Kendaraan besar di laut untuk menyeberangi samudra adalah...',
        promptIcon: 'trans_ship',
        options: [
          { label: 'Motorcycle', icon: 'trans_motorcycle', correct: false },
          { label: 'Ship', icon: 'trans_ship', correct: true },
          { label: 'Bike', icon: 'trans_bike', correct: false }
        ]
      }
    ]
  },

  {
    id: 12,
    slug: 'he-goes-to-school-by-bike',
    titleEn: 'He Goes to School by Bike',
    titleId: 'Pergi ke Suatu Tempat (go to ... by ... at ...)',
    badge: '🚲',
    color: '#1098ad',
    bgSoft: '#e3fafc',
    goal: 'Anak dapat menyusun kalimat lengkap tentang tujuan, alat transportasi, dan waktu ("go/goes to [tempat] by [kendaraan] at [jam]" atau "on foot").',
    dialogue: [
      { speaker: 'Joshua', avatar: 'kid_joshua', en: 'I go to school at half past six by bike. Grandfather goes on foot!', id: 'Aku pergi ke sekolah pukul setengah tujuh naik sepeda. Kakek pergi berjalan kaki!' },
      { speaker: 'Aisyah', avatar: 'kid_aisyah', en: 'Mrs. Maria goes to the office at seven o\'clock by bus. Father goes to work at quarter to seven by motorcycle.', id: 'Ibu Maria pergi ke kantor pukul tujuh naik bus. Ayah berangkat kerja pukul tujuh kurang seperempat naik motor.' }
    ],
    vocab: [
      { en: 'Go to school', read: 'gou tu skul', id: 'Pergi ke sekolah', icon: 'place_school' },
      { en: 'Go to the office', read: 'gou tu di o-fis', id: 'Pergi ke kantor', icon: 'place_office' },
      { en: 'Go to the market', read: 'gou tu de mar-ket', id: 'Pergi ke pasar', icon: 'place_market' },
      { en: 'Go to Bali by plane', read: 'gou tu ba-li bai plein', id: 'Ke Bali naik pesawat', icon: 'place_bali' },
      { en: 'By bike', read: 'bai baik', id: 'Naik sepeda', icon: 'trans_bike' },
      { en: 'On foot', read: 'on fut', id: 'Berjalan kaki', icon: 'trans_on_foot' }
    ],
    game: {
      type: 'trip_sentence_builder',
      title: 'Perangkai Kalimat Perjalanan (Go to... by... at...)',
      instruction: 'Pilih Tujuan, Transportasi, dan Jam untuk merangkai kalimat perjalanan lengkap dan mendengarkannya!'
    },
    quiz: [
      {
        q: 'Jika berjalan kaki ke sekolah, frasa yang tepat adalah...',
        promptIcon: 'trans_on_foot',
        options: [
          { label: 'on foot', icon: 'trans_on_foot', correct: true },
          { label: 'by plane', icon: 'trans_plane', correct: false },
          { label: 'by ship', icon: 'trans_ship', correct: false }
        ]
      },
      {
        q: 'Aisyah dan keluarganya pergi ke Surabaya naik mobil -> "They go to Surabaya ... car."',
        promptIcon: 'trans_car',
        options: [
          { label: 'at', icon: 'time_oclock', correct: false },
          { label: 'by', icon: 'trans_car', correct: true },
          { label: 'in', icon: 'prep_in', correct: false }
        ]
      },
      {
        q: 'Dengarkan kalimatnya! Pukul berapa Ibu Maria pergi ke kantor?',
        promptSpeak: 'Mrs. Maria goes to the office at seven o clock by bus.',
        options: [
          { label: '07.00', clock: [7, 0], bg: '#e7f5ff', correct: true },
          { label: '08.00', clock: [8, 0], bg: '#fff4e6', correct: false },
          { label: '06.30', clock: [6, 30], bg: '#ebfbee', correct: false }
        ]
      },
      {
        q: 'Ayah pergi kerja pukul 06.45 naik sepeda motor -> "Father goes to work at quarter to seven by..."',
        promptIcon: 'trans_motorcycle',
        options: [
          { label: 'pedicab', icon: 'trans_pedicab', correct: false },
          { label: 'motorcycle', icon: 'trans_motorcycle', correct: true },
          { label: 'boat', icon: 'trans_boat', correct: false }
        ]
      }
    ]
  }
];
