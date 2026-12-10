// Digital workbook "Adapting to Change" (PPK Staf menuju Asisten Manajer OJK 2026), group-activity version:
// every module opens with a table challenge, Q&A becomes a case clinic between tables.
// Same layout and navigation as the Jasa Raharja workbooks: OJK + ILM header, progress bar,
// step pills, one step per screen, "Lanjut ke ..." buttons, resume banner, PDF summary sheet.
// Workbook answers stay in this browser (localStorage).
// Pre-test, post-test and evaluation are answered inside the workbook itself and sent to the
// same tt_* database functions the test app uses (answer key and scoring stay server-side).

import { CONFIG } from '/config.js';

const SLUG = 'adapting-to-change-ojk';
const STORE = 'wb:adapting-to-change-ojk:grup:v1';
const LOGO_OJK = '/workbook/assets/ojk_logo.png';
const LOGO_ILM = '/workbook/assets/ilm_logo.png';

/* ------------------------------------------------------------------ storage */
const store = {
  load() { try { return JSON.parse(localStorage.getItem(STORE) || '{}') || {}; } catch { return {}; } },
  save(d) { try { localStorage.setItem(STORE, JSON.stringify(d)); return true; } catch { return false; } },
  clear() { try { localStorage.removeItem(STORE); } catch { /* ignore */ } },
};
let data = store.load();

/* ------------------------------------------------------------------ tiny DOM helper */
function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (k === 'style') el.style.cssText = v; // CSSOM, allowed under the CSP
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) {
    if (kid === null || kid === undefined || kid === false) continue;
    el.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  }
  return el;
}

/* ------------------------------------------------------------------ content */
const CASES = {
  A: { title: 'Sistem kerja baru', text: 'Unit Anda wajib beralih ke aplikasi pengawasan berbasis data dalam tiga bulan. Dua anggota senior menolak karena merasa cara lama sudah terbukti, sementara target pemeriksaan tidak dikurangi.' },
  B: { title: 'Mandat baru', text: 'Unit Anda menerima tugas pengawasan di bidang baru akibat perluasan kewenangan. Jumlah orang tetap, aturan teknis masih disusun, dan tim merasa belum punya keahlian di bidang itu.' },
  C: { title: 'Memimpin rekan lama', text: 'Anda baru menjabat Asisten Manajer dan memimpin rekan yang kemarin setim. Salah satunya lebih senior dan sempat diproyeksikan untuk posisi yang sama. Kini ia mulai pasif di rapat.' },
};
const caseForGroup = (g) => ({ 1: 'A', 4: 'A', 7: 'A', 2: 'B', 5: 'B', 8: 'B', 3: 'C', 6: 'C' })[Number(g)] || '';

const AGENDA = [
  ['Sebelum 19.00', 'Pretest dan duduk di meja kelompok'],
  ['19.00–19.10', 'Pembukaan dan cerita meja'],
  ['19.10–19.50', 'Lima tantangan meja: Modul I–V'],
  ['19.50–20.20', 'Diskusi kasus dan kasus sendiri'],
  ['20.20–20.45', 'Klinik kasus antarmeja'],
  ['20.45–21.00', 'Komitmen dan uji pasangan'],
  ['Setelah komitmen', 'Posttest dan evaluasi'],
];

const CHANGE = 'Situasi meja: unit Anda wajib memakai aplikasi pengawasan baru tiga bulan lagi, sementara target pemeriksaan tidak dikurangi.';

// Field types: text, area, radio, check, date, select.
// kind: 'form' (default) | 'test' (pre/post questions answered here) | 'finish'.
// task: the table challenge shown at the top of a module step.
const STEPS = [
  {
    id: 'identitas', nav: 'Identitas', pill: 'Langkah 1', title: 'Identitas Peserta', time: 'Sebelum 19.00',
    intro: 'Isi data diri Anda untuk memulai. Isian ini hanya perlu dilakukan sekali.',
    fields: [
      { k: 'nama', t: 'text', label: 'Nama lengkap', req: true, auto: 'name' },
      { k: 'satker', t: 'text', label: 'Satuan kerja', req: true },
    ],
    next: 'Mulai Workbook',
  },
  {
    id: 'pretest', nav: 'Pretest', pill: 'Langkah 2', title: 'Pretest', time: 'Sebelum 19.00',
    kind: 'test', form: 'pre',
    intro: 'Kerjakan sebelum sesi dimulai, tanpa membuka materi. Pretest ini memetakan pemahaman awal Anda dan tidak menentukan kelulusan.',
  },
  {
    id: 'pembuka', nav: 'Pembuka', pill: 'Langkah 3', title: 'Selamat Datang', time: '19.00–19.10',
    welcome: true,
    task: {
      title: 'Cerita Meja · 7 menit',
      steps: [
        'Setiap orang bercerita 45 detik: satu perubahan di tempat kerja yang awalnya Anda tolak, lalu akhirnya Anda terima, dan apa yang membuat sikap Anda berubah.',
        'Meja memilih satu cerita dengan titik balik paling jelas.',
        'Juru bicara siap menceritakannya ulang dalam 30 detik jika dipanggil.',
      ],
    },
    fields: [
      { k: 'kelompok', t: 'select', label: 'Nomor meja (kelompok) Anda', options: ['', '1', '2', '3', '4', '5', '6', '7', '8'], hint: 'Lihat nomor di meja Anda. Nomor ini menentukan kasus diskusi nanti.' },
      { k: 'peran_meja', t: 'radio', label: 'Peran saya di meja', options: ['Fasilitator meja', 'Pencatat', 'Juru bicara', 'Penjaga waktu', 'Anggota'], cols: 2 },
      { k: 'r_tolak', t: 'area', label: 'Cerita saya: perubahan yang dulu saya tolak lalu saya terima' },
      { k: 'r_berubah', t: 'area', label: 'Yang akhirnya membuat sikap saya berubah', hint: 'Satu kalimat.' },
      { k: 'r_meja', t: 'area', label: 'Pola yang sama di cerita-cerita meja kami' },
    ],
  },
  {
    id: 'm1', nav: 'Modul I', pill: 'Langkah 4 · Modul I', title: 'Memahami Perubahan dan Reaksinya', time: '19.10–19.18',
    task: {
      title: 'Tantangan Meja 1 · Peta Reaksi · 4 menit',
      lead: CHANGE,
      steps: [
        'Tulis satu kalimat yang mungkin terdengar di tim pada tiap tahap: penyangkalan, penolakan, eksplorasi, komitmen.',
        'Pilih dua sumber penolakan yang paling kuat dari enam sumber di bawah.',
        'Tentukan huruf SCARF yang paling terancam.',
      ],
    },
    notes: {
      summary: 'Ringkasan materi: change curve, sumber penolakan, SCARF',
      table: {
        head: ['Tahap', 'Yang terdengar', 'Yang dilakukan AM untuk tim'],
        rows: [
          ['1. Penyangkalan', '“Nanti juga batal.”', 'Jelaskan apa yang berubah, kapan, dan mengapa, lebih dari sekali.'],
          ['2. Penolakan', '“Cara lama sudah terbukti.”', 'Dengarkan tanpa langsung membantah, sebutkan emosi yang ditangkap.'],
          ['3. Eksplorasi', '“Coba kita lihat caranya.”', 'Beri uji coba kecil dan bahas pelajarannya.'],
          ['4. Komitmen', '“Ini cara kerja kita sekarang.”', 'Akui kemajuan dan tetapkan standar baru.'],
        ],
      },
      bullets: [
        'Perubahan pertama yang perlu dikelola Asisten Manajer adalah perubahan perannya sendiri: keberhasilan kini diukur dari hasil kerja tim.',
        'Enam sumber penolakan (Kanter) dan cara menyikapinya: kehilangan kendali (libatkan dalam memilih cara), ketidakpastian (bagikan yang pasti dan yang belum), kejutan (beri tahu sejak awal), ragu pada kemampuan (pelatihan dan pendamping), beban bertambah (akui dan kurangi pekerjaan lain), kehilangan muka (hargai cara lama).',
        'SCARF (Rock): perubahan mengancam Status, Certainty, Autonomy, Relatedness, dan Fairness. Redakan ancamannya dulu, baru jelaskan logikanya.',
      ],
    },
    fields: [
      { k: 'tm1_penyangkalan', t: 'text', label: 'Hasil meja · Penyangkalan: kalimat yang terdengar' },
      { k: 'tm1_penolakan', t: 'text', label: 'Hasil meja · Penolakan: kalimat yang terdengar' },
      { k: 'tm1_eksplorasi', t: 'text', label: 'Hasil meja · Eksplorasi: kalimat yang terdengar' },
      { k: 'tm1_komitmen', t: 'text', label: 'Hasil meja · Komitmen: kalimat yang terdengar' },
      { k: 'tm1_sumber', t: 'check', label: 'Hasil meja · Dua sumber penolakan terkuat', options: ['Kehilangan kendali', 'Ketidakpastian', 'Kejutan', 'Ragu pada kemampuan', 'Beban kerja bertambah', 'Kehilangan muka'] },
      { k: 'tm1_scarf', t: 'radio', label: 'Hasil meja · Huruf SCARF yang paling terancam', options: ['Status', 'Certainty (kepastian)', 'Autonomy (otonomi)', 'Relatedness (kedekatan)', 'Fairness (keadilan)'], cols: 2 },
      { k: 'm1_tahap', t: 'radio', label: 'Pribadi · Untuk perubahan peran menjadi Asisten Manajer, saya sekarang berada di tahap…', options: ['Penyangkalan', 'Penolakan', 'Eksplorasi', 'Komitmen'], cols: 2 },
    ],
  },
  {
    id: 'm2', nav: 'Modul II', pill: 'Langkah 4 · Modul II', title: 'Pola Pikir Adaptif dan Positif', time: '19.18–19.26',
    task: {
      title: 'Tantangan Meja 2 · Sortir Kekhawatiran · 4 menit',
      steps: [
        'Setiap orang menulis satu kekhawatiran tentang peran sebagai Asisten Manajer (isian pertama di bawah), lalu membacakannya.',
        'Meja menyortir semua kekhawatiran ke tiga lingkar: Kendali, Pengaruh, Perhatian.',
        'Pilih satu kekhawatiran di lingkar Pengaruh, lalu bahas dengan satu topi pada satu waktu: putih (fakta), kuning (peluang), hitam (risiko), biru (langkah).',
        'Aturan meja: ganti “tidak bisa” dengan “belum bisa”.',
      ],
    },
    notes: {
      summary: 'Ringkasan materi: growth mindset, lingkaran kendali, reframing, enam topi',
      bullets: [
        'Growth mindset (Dweck): kemampuan berkembang lewat usaha, strategi, dan bantuan orang lain. Kata kuncinya “belum”.',
        'Lingkaran kendali (Covey): kerjakan lingkar Kendali (sikap, usaha, cara merespons) dan lingkar Pengaruh (masukan ke atasan, cara tim menjalankan perubahan). Lingkar Perhatian cukup dipantau.',
        'Reframing: apa faktanya, apa peluangnya, apa langkah kecil berikutnya. Fakta dipisahkan dari tafsiran.',
        'Six Thinking Hats (de Bono): putih fakta, merah perasaan, hitam risiko, kuning manfaat, hijau alternatif, biru proses. Satu sudut pada satu waktu agar diskusi tidak saling serang.',
      ],
    },
    fields: [
      { k: 'm2_khawatir', t: 'area', label: 'Pribadi · Satu kekhawatiran saya tentang peran baru' },
      { k: 'm2_lingkar', t: 'radio', label: 'Pribadi · Kekhawatiran saya ada di lingkar…', options: ['Kendali', 'Pengaruh', 'Perhatian'], cols: 2 },
      { k: 'tm2_pilihan', t: 'area', label: 'Hasil meja · Kekhawatiran yang kami bahas' },
      { k: 'tm2_putih', t: 'area', label: 'Topi putih · Faktanya (tanpa tafsiran)' },
      { k: 'tm2_kuning', t: 'area', label: 'Topi kuning · Peluangnya' },
      { k: 'tm2_hitam', t: 'area', label: 'Topi hitam · Risiko yang perlu diwaspadai' },
      { k: 'tm2_biru', t: 'area', label: 'Topi biru · Langkah kecil minggu ini' },
    ],
  },
  {
    id: 'm3', nav: 'Modul III', pill: 'Langkah 4 · Modul III', title: 'Kelincahan dalam Menghadapi Perubahan', time: '19.26–19.34',
    task: {
      title: 'Tantangan Meja 3 · Rapat Tim Darurat · 4 menit',
      lead: CHANGE,
      steps: [
        'Pilah empat tugas di bawah: kerjakan sekarang, jadwalkan, delegasikan, atau kurangi.',
        'Sepakati satu hal yang tim hentikan, satu yang dimulai, dan satu yang dilanjutkan.',
        'Uji keputusan Anda: ini pintu dua arah (bisa diperbaiki, putuskan cepat) atau pintu satu arah (sulit dibatalkan, kaji lebih lama)?',
      ],
    },
    notes: {
      summary: 'Ringkasan materi: siklus kelincahan, prioritas, jenis keputusan',
      bullets: [
        'Siklus kelincahan (OODA, Boyd): amati, pahami, putuskan, bertindak dalam skala kecil, lalu ulangi.',
        'Matriks Eisenhower: kerjakan yang penting dan mendesak, jadwalkan yang penting tetapi belum mendesak, delegasikan yang mendesak tetapi tidak penting, kurangi sisanya.',
        'Pintu dua arah (bisa diperbaiki): putuskan cepat dengan sekitar 70% informasi. Pintu satu arah (sulit dibatalkan): kaji lebih lama, libatkan atasan, lakukan pre-mortem 5 menit.',
        'Stop-Start-Continue dipakai di rapat tim saat perubahan dimulai, lalu ditinjau ulang setiap dua minggu.',
      ],
    },
    fields: [
      { k: 'tm3_t1', t: 'radio', label: 'Tugas 1 · Laporan dengan tenggat regulasi besok pagi', options: ['Kerjakan sekarang', 'Jadwalkan', 'Delegasikan', 'Kurangi'], cols: 2 },
      { k: 'tm3_t2', t: 'radio', label: 'Tugas 2 · Mempelajari fitur aplikasi pengawasan baru', options: ['Kerjakan sekarang', 'Jadwalkan', 'Delegasikan', 'Kurangi'], cols: 2 },
      { k: 'tm3_t3', t: 'radio', label: 'Tugas 3 · Permintaan rekap data rutin dari unit lain', options: ['Kerjakan sekarang', 'Jadwalkan', 'Delegasikan', 'Kurangi'], cols: 2 },
      { k: 'tm3_t4', t: 'radio', label: 'Tugas 4 · Laporan mingguan manual yang tidak lagi dibaca siapa pun', options: ['Kerjakan sekarang', 'Jadwalkan', 'Delegasikan', 'Kurangi'], cols: 2 },
      { k: 'm3_stop', t: 'area', label: 'Hasil meja · Hentikan (stop)' },
      { k: 'm3_start', t: 'area', label: 'Hasil meja · Mulai (start)' },
      { k: 'm3_cont', t: 'area', label: 'Hasil meja · Lanjutkan (continue)' },
      { k: 'tm3_pintu', t: 'radio', label: 'Hasil meja · Keputusan “mulai” kami termasuk…', options: ['Pintu dua arah', 'Pintu satu arah'], cols: 2 },
      { k: 'm3_delegasi', t: 'area', label: 'Pribadi · Satu tugas yang bisa saya delegasikan minggu depan' },
    ],
  },
  {
    id: 'm4', nav: 'Modul IV', pill: 'Langkah 4 · Modul IV', title: 'Ketangguhan Pribadi', time: '19.34–19.42',
    task: {
      title: 'Tantangan Meja 4 · Latihan REDA dan Kalimat Label · 4 menit',
      steps: [
        'Bentuk trio (atau pasangan). A berperan sebagai anggota tim: “Sistem baru ini cuma menambah kerjaan, target kita juga tidak dikurangi!”',
        'B berperan sebagai AM: jalankan REDA dalam hati (Rehat sejenak, Embuskan napas, Deteksi emosi, Ambil respons), lalu ucapkan satu kalimat label, misalnya “Sepertinya Anda khawatir…”, kemudian diam.',
        'C mengamati: apakah B membela diri atau memberi solusi terlalu cepat?',
        'Tukar peran sekali jika waktu cukup.',
      ],
    },
    notes: {
      summary: 'Ringkasan materi: tekanan, REDA, optimisme, AAR, energi',
      bullets: [
        'Tekanan yang pas membuat tajam; tekanan berlebih menurunkan kinerja (Yerkes-Dodson).',
        'REDA: Rehat sejenak, Embuskan napas, Deteksi emosi (sebut namanya), Ambil respons yang membantu tujuan Anda. Untuk tim, pakai kalimat label: “Sepertinya Anda khawatir…”',
        'Optimisme (Seligman): jelaskan kemunduran sebagai hal yang sementara, terbatas pada satu bagian, dan tidak sepenuhnya salah Anda.',
        'After Action Review: apa yang direncanakan, apa yang terjadi, mengapa berbeda, apa langkah berikutnya.',
        'Empat sumber energi (Loehr & Schwartz): fisik, emosi, mental, makna.',
      ],
    },
    fields: [
      { k: 'tm4_label', t: 'area', label: 'Hasil meja · Kalimat label yang paling berhasil di trio kami' },
      { k: 'tm4_amatan', t: 'area', label: 'Hasil meja · Yang diamati pengamat' },
      { k: 'm4_tanda', t: 'check', label: 'Pribadi · Tanda yang saya alami dua minggu terakhir', options: ['Sulit fokus dan sering lupa hal kecil', 'Mudah tersinggung pada tim', 'Tidur terganggu', 'Menunda keputusan yang biasanya mudah', 'Merasa semua harus dikerjakan sendiri'], live: 'overload' },
      { k: 'm4_energi', t: 'radio', label: 'Pribadi · Sumber energi yang paling kosong minggu ini', options: ['Fisik', 'Emosi', 'Mental', 'Makna'], cols: 2 },
    ],
  },
  {
    id: 'm5', nav: 'Modul V', pill: 'Langkah 4 · Modul V', title: 'Menjadi Agen Perubahan bagi Tim', time: '19.42–19.50',
    task: {
      title: 'Tantangan Meja 5 · Diagnosis ADKAR · 4 menit',
      steps: [
        'Baca tiga profil anggota tim di bawah.',
        'Untuk tiap profil, tentukan huruf ADKAR yang macet dan satu langkah AM untuk membukanya.',
        'Sebut peran AM yang paling dibutuhkan: menerjemahkan, mendengarkan, atau memberi contoh.',
      ],
    },
    notes: {
      summary: 'Ringkasan materi: tiga peran AM dan ADKAR',
      bullets: [
        'Tiga peran AM: menerjemahkan arahan menjadi arti praktis, mendengarkan keberatan sejak awal, memberi contoh dengan mencoba cara baru lebih dulu di depan tim.',
        'ADKAR (Prosci): Awareness (paham alasannya), Desire (mau terlibat), Knowledge (tahu caranya), Ability (bisa melakukannya), Reinforcement (perubahan bertahan).',
        'Cara pakai: cari huruf pertama yang macet, lalu kerjakan huruf itu.',
      ],
    },
    fields: [
      { k: 'tm5_p1', t: 'radio', label: 'Profil 1 · Pak Arif paham alasan aplikasi baru, tetapi merasa tidak ada untungnya bagi dirinya dan memilih menunggu.', options: ['Awareness', 'Desire', 'Knowledge', 'Ability', 'Reinforcement'], cols: 2 },
      { k: 'tm5_p2', t: 'radio', label: 'Profil 2 · Bu Rina mau memakai aplikasi baru, tetapi belum pernah dilatih dan tidak tahu menunya.', options: ['Awareness', 'Desire', 'Knowledge', 'Ability', 'Reinforcement'], cols: 2 },
      { k: 'tm5_p3', t: 'radio', label: 'Profil 3 · Tim sudah memakai aplikasi baru sebulan, lalu pelan-pelan kembali ke spreadsheet lama.', options: ['Awareness', 'Desire', 'Knowledge', 'Ability', 'Reinforcement'], cols: 2 },
      { k: 'tm5_langkah', t: 'area', label: 'Hasil meja · Langkah AM untuk tiap profil' },
      { k: 'm5_huruf', t: 'radio', label: 'Pribadi · Huruf ADKAR yang paling mungkin macet di tim saya', options: ['Awareness', 'Desire', 'Knowledge', 'Ability', 'Reinforcement'], cols: 2 },
    ],
  },
  {
    id: 'diskusi', nav: 'Diskusi Kasus', pill: 'Langkah 5 · Diskusi Kasus', title: 'Diskusi Kasus', time: '19.50–20.05',
    intro: 'Tetap di meja yang sama, 15 menit. Pencatat mengisi jawaban meja; anggota lain boleh menambahkan.',
    caseBlock: true,
    fields: [
      { k: 'd_q1', t: 'area', label: 'D1 Di tahap change curve mana orang-orang dalam kasus ini? Apa sumber penolakannya?' },
      { k: 'd_q2', t: 'area', label: 'D2 Apa yang bisa dikendalikan, dipengaruhi, dan cukup dipantau oleh AM?' },
      { k: 'd_q3', t: 'area', label: 'D3 Apa prioritas AM di dua minggu pertama, dan bagaimana AM menjaga ketangguhan dirinya?' },
      { k: 'd_q4', t: 'area', label: 'D4 Dengan ADKAR, huruf mana yang macet? Apa langkah konkret AM?' },
      { k: 'd_temuan', t: 'area', label: 'D5 Tiga temuan utama untuk galeri temuan (maksimal 2 menit)' },
    ],
  },
  {
    id: 'kasus', nav: 'Kasus Saya', pill: 'Langkah 5 · Kasus Saya', title: 'Kasus Saya Sendiri', time: '20.05–20.13',
    intro: 'Berpasangan di meja: isi sendiri 4 menit, lalu bahas 4 menit. Saat menjadi pendengar, ajukan pertanyaan klarifikasi saja selama dua menit pertama.',
    fields: [
      { k: 'k1', t: 'area', label: 'K1 Perubahan yang sedang saya hadapi' },
      { k: 'k2', t: 'radio', label: 'K2 Tahap change curve saya saat ini', options: ['Penyangkalan', 'Penolakan', 'Eksplorasi', 'Komitmen'], cols: 2 },
      { k: 'k3', t: 'area', label: 'K3 Yang bisa saya kendalikan dan pengaruhi' },
      { k: 'k4', t: 'area', label: 'K4 Satu langkah yang saya ambil minggu ini' },
      { k: 'k5', t: 'text', label: 'K5 Orang yang perlu saya ajak bicara' },
      { k: 'k_masukan', t: 'area', label: 'K6 Masukan dari pasangan diskusi' },
    ],
  },
  {
    id: 'galeri', nav: 'Galeri Temuan', pill: 'Langkah 5 · Galeri Temuan', title: 'Galeri Temuan', time: '20.13–20.20',
    intro: 'Tiga meja, satu untuk tiap kasus, menyampaikan temuan maksimal 2 menit. Meja lain dengan kasus yang sama menambahkan satu hal yang belum disebut.',
    fields: [
      { k: 'g_ambil', t: 'area', label: 'Satu temuan meja lain yang akan saya pakai' },
    ],
  },
  {
    id: 'klinik', nav: 'Klinik Kasus', pill: 'Langkah 6', title: 'Klinik Kasus Antarmeja', time: '20.20–20.45',
    task: {
      title: 'Klinik Kasus · 25 menit',
      steps: [
        'Tiga menit pertama: meja memilih satu pertanyaan tersulit dari kasus nyata anggotanya (Kasus Saya), lalu menuliskannya di bawah.',
        'Fasilitator memanggil satu meja untuk membacakan pertanyaannya. Meja lain menjawab lebih dulu dalam satu menit, dengan satu alat dari malam ini.',
        'Fasilitator menambahkan dan menutup. Sekitar lima sampai enam pertanyaan terjawab.',
      ],
    },
    fields: [
      { k: 'kl_tanya', t: 'area', label: 'Pertanyaan meja kami' },
      { k: 'kl_jawab', t: 'area', label: 'Jawaban dan catatan yang berguna bagi saya' },
    ],
  },
  {
    id: 'komitmen', nav: 'Komitmen', pill: 'Langkah 7', title: 'Komitmen Pribadi', time: '20.45–21.00',
    intro: 'Tulis 6 menit, lalu uji bersama pasangan 4 menit. Komitmen yang kuat menyebut perilaku, waktu, dan cara mengeceknya.',
    examples: true,
    fields: [
      { k: 'c1', t: 'area', label: 'C1 Perubahan terbesar yang saya hadapi sebagai AM' },
      { k: 'c2', t: 'area', label: 'C2 Satu kebiasaan yang akan saya mulai' },
      { k: 'c3', t: 'area', label: 'C3 Satu kebiasaan yang akan saya hentikan' },
      { k: 'c4', t: 'area', label: 'C4 Cara saya membantu tim beradaptasi' },
      { k: 'c5', t: 'text', label: 'C5 Teman akuntabilitas: orang yang saya minta mengingatkan saya' },
      { k: 'c6', t: 'date', label: 'C6 Tanggal saya meninjau komitmen ini' },
      { k: 'c_uji', t: 'check', label: 'Uji pasangan · Pasangan saya bisa melihat dari komitmen C2 saya…', options: ['Perilakunya jelas', 'Waktunya jelas', 'Cara mengeceknya jelas'] },
      { k: 'c_perbaiki', t: 'area', label: 'Perbaikan setelah uji pasangan' },
    ],
  },
  {
    id: 'posttest', nav: 'Posttest & Evaluasi', pill: 'Langkah 8', title: 'Posttest dan Evaluasi', time: 'Setelah komitmen',
    kind: 'test', form: 'post', withEval: true,
    intro: 'Langkah terakhir. Kerjakan posttest, lalu evaluasi singkat muncul di bawahnya. Nama Anda terisi otomatis dari Identitas, sehingga hasilnya langsung dibandingkan dengan pretest.',
  },
  {
    id: 'selesai', nav: 'Selesai', pill: 'Langkah 9', title: 'Terima Kasih!', kind: 'finish',
  },
];

const FORM_KEYS = STEPS.flatMap((s) => (s.fields || []).map((f) => f.k));

/* ------------------------------------------------------------------ state helpers */
const filled = (k) => {
  const v = data[k];
  return Array.isArray(v) ? v.length > 0 : typeof v === 'string' ? v.trim() !== '' : !!v;
};
const identityDone = () => filled('nama') && filled('satker');
function stepDone(s) {
  if (s.kind === 'test') return !!(data._res && data._res[s.form]) && (!s.withEval || !!data._evalDone);
  if (s.kind === 'finish') return !!data._finished;
  return (s.fields || []).every((f) => !f.req || filled(f.k)) && (s.fields || []).some((f) => filled(f.k));
}
const stepIndex = (id) => Math.max(0, STEPS.findIndex((s) => s.id === id));
let current = identityDone() ? stepIndex(data._step || 'pembuka') : 0;

let saveTimer;
function flash(text, cls) {
  const el = document.getElementById('save-indicator');
  if (!el) return;
  el.textContent = text;
  el.className = `save-indicator show ${cls}`;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { el.className = 'save-indicator'; }, 1400);
}
function persist() {
  const ok = store.save(data);
  flash(ok ? 'Tersimpan' : 'Gagal menyimpan', ok ? 'saved' : 'error');
  refreshNav();
}

/* ------------------------------------------------------------------ fields */
function fieldEl(f, onChange) {
  const id = `f_${f.k}`;
  const hint = f.hint ? h('p', { class: 'hint' }, f.hint) : null;
  const set = (v) => { data[f.k] = v; persist(); if (onChange) onChange(); };
  const lbl = () => h('label', { for: id }, f.label, f.req ? h('em', {}, ' *') : null);

  if (f.t === 'text' || f.t === 'date') {
    const input = h('input', { id, type: f.t, autocomplete: f.auto || 'off' });
    input.value = data[f.k] || '';
    input.addEventListener('input', () => set(input.value));
    return h('div', { class: 'field-block' }, lbl(), hint, input);
  }
  if (f.t === 'area') {
    const ta = h('textarea', { id, rows: '4' });
    ta.value = data[f.k] || '';
    ta.addEventListener('input', () => set(ta.value));
    return h('div', { class: 'field-block' }, lbl(), hint, ta);
  }
  if (f.t === 'select') {
    const sel = h('select', { id }, f.options.map((o) => h('option', { value: o }, o === '' ? 'Pilih…' : `Kelompok ${o}`)));
    sel.value = data[f.k] || '';
    sel.addEventListener('change', () => set(sel.value));
    return h('div', { class: 'field-block' }, lbl(), hint, sel);
  }
  if (f.t === 'radio' || f.t === 'check') {
    const multi = f.t === 'check';
    const cur = multi ? (Array.isArray(data[f.k]) ? data[f.k] : []) : data[f.k];
    const live = f.live === 'overload' ? h('div') : null;
    const updateLive = () => {
      if (!live) return;
      live.replaceChildren();
      const n = (data[f.k] || []).length;
      if (n >= 3) live.append(h('div', { class: 'notice warn' }, `${n} dari 5 tanda. Ini sinyal untuk menurunkan beban: delegasikan, minta kejelasan prioritas kepada atasan, atau bicarakan dengan HR.`));
      else if (n > 0) live.append(h('div', { class: 'notice' }, `${n} dari 5 tanda. Tetap waspadai, terutama saat beban kerja naik.`));
    };
    const box = h('div', { class: `choices${f.cols === 2 ? ' cols2' : ''}`, role: multi ? 'group' : 'radiogroup', 'aria-labelledby': `${id}_l` },
      f.options.map((o) => {
        const inp = h('input', { type: multi ? 'checkbox' : 'radio', name: id, value: o });
        inp.checked = multi ? cur.includes(o) : cur === o;
        inp.addEventListener('change', () => {
          if (multi) {
            const arr = new Set(Array.isArray(data[f.k]) ? data[f.k] : []);
            if (inp.checked) arr.add(o); else arr.delete(o);
            set(f.options.filter((x) => arr.has(x)));
          } else set(o);
          updateLive();
        });
        return h('label', { class: 'choice' }, inp, h('span', {}, o));
      }));
    updateLive();
    return h('div', { class: 'field-block' }, h('div', { class: 'label', id: `${id}_l` }, f.label), hint, box, live);
  }
  return h('div');
}

/* ------------------------------------------------------------------ blocks */
function notesEl(n) {
  if (!n) return null;
  return h('details', { class: 'notes' },
    h('summary', {}, n.summary),
    n.table ? h('table', {},
      h('thead', {}, h('tr', {}, n.table.head.map((c) => h('th', {}, c)))),
      h('tbody', {}, n.table.rows.map((r) => h('tr', {}, r.map((c) => h('td', {}, c)))))) : null,
    n.bullets ? h('ul', {}, n.bullets.map((b) => h('li', {}, b))) : null);
}

function taskEl(t) {
  if (!t) return null;
  return h('div', { class: 'task-card' },
    h('p', { class: 'task-tag' }, 'Aktivitas meja'),
    h('h3', {}, t.title),
    t.lead ? h('p', { class: 'task-lead' }, t.lead) : null,
    h('ol', {}, t.steps.map((x) => h('li', {}, x))));
}

function welcomeEl() {
  return [
    h('p', {}, 'Sesi ini membekali Anda untuk bersikap positif dan tetap efektif saat perubahan datang, sekaligus membantu tim ikut beradaptasi ketika Anda menjadi Asisten Manajer.'),
    h('div', { class: 'card emphasis' },
      h('h3', {}, 'Format Sesi'),
      h('p', {}, 'Tatap muka, 120 menit, Kamis 10 Desember 2026. Sebagian besar waktu dipakai untuk bekerja di meja kelompok. Workbook ini menjadi lembar kerja meja sekaligus catatan pribadi Anda.')),
    h('h3', {}, 'Alur Sesi'),
    h('div', { class: 'session-map' }, AGENDA.map(([t, a]) => h('div', { class: 'session-map-item' }, h('span', { class: 'pill' }, t), h('p', {}, a)))),
    h('h3', {}, 'Cara Pakai Workbook'),
    h('p', {}, 'Isian tersimpan otomatis di perangkat ini. Anda bisa menutup browser kapan saja dan melanjutkan dari perangkat yang sama. Di akhir sesi, unduh workbook sebagai PDF untuk arsip pribadi.'),
    h('h3', {}, 'Peran di Meja'),
    h('p', {}, 'Setiap meja berisi 5 orang dengan empat peran: fasilitator meja (menjaga semua bicara), pencatat (mengisi hasil meja), juru bicara (menyampaikan temuan), dan penjaga waktu.'),
  ];
}

function caseEl() {
  const key = caseForGroup(data.kelompok);
  if (!key) {
    const sel = h('select', { id: 'f_kelompok_d' }, ['', '1', '2', '3', '4', '5', '6', '7', '8'].map((o) => h('option', { value: o }, o === '' ? 'Pilih…' : `Kelompok ${o}`)));
    sel.addEventListener('change', () => { data.kelompok = sel.value; persist(); render(); });
    return h('div', { class: 'field-block' }, h('label', { for: 'f_kelompok_d' }, 'Nomor kelompok Anda'), h('p', { class: 'hint' }, 'Kasus kelompok Anda akan muncul setelah nomor dipilih.'), sel);
  }
  const c = CASES[key];
  return h('div', { class: 'case-block' },
    h('p', { class: 'case-tag' }, `Kasus ${key} · Kelompok ${data.kelompok}`),
    h('h3', {}, c.title),
    h('p', {}, c.text));
}

function examplesEl() {
  const rows = [
    ['“Saya akan lebih terbuka pada perubahan.”', '“Setiap Jumat saya meminta satu masukan dari tim tentang cara kerja baru.”'],
    ['“Saya akan lebih sabar pada tim.”', '“Saat ada yang menolak, saya memakai kalimat label sebelum menjelaskan.”'],
    ['“Saya akan mengelola stres.”', '“Saya berhenti membuka email kantor setelah pukul 21.00, kecuali sangat mendesak.”'],
  ];
  return h('details', { class: 'notes' },
    h('summary', {}, 'Contoh: komitmen yang sulit dicek dan yang bisa dicek'),
    h('table', {},
      h('thead', {}, h('tr', {}, h('th', {}, 'Sulit dicek'), h('th', {}, 'Bisa dicek'))),
      h('tbody', {}, rows.map((r) => h('tr', {}, r.map((c) => h('td', {}, c)))))));
}

/* ------------------------------------------------------------------ pre/post test + evaluation (in the workbook) */
const ERR = {
  notfound: 'Sesi tidak ditemukan. Hubungi fasilitator.',
  closed: 'Belum dibuka oleh fasilitator. Tunggu aba-aba, lalu tekan Muat ulang.',
  duplicate: 'Nama Anda sudah tercatat mengirim tes ini. Jika Anda merasa belum pernah mengirim, hubungi fasilitator.',
  incomplete: 'Masih ada soal yang belum dijawab.',
  invalid: 'Isian tidak valid. Periksa nama di Identitas.',
  full: 'Kuota isian penuh. Hubungi fasilitator.',
  network: 'Tidak bisa terhubung ke server. Periksa koneksi internet lalu coba lagi.',
  server: 'Terjadi gangguan di server. Coba lagi beberapa saat.',
};
async function rpc(fn, args) {
  const headers = { 'Content-Type': 'application/json', apikey: CONFIG.key };
  if (!CONFIG.key.startsWith('sb_')) headers.Authorization = `Bearer ${CONFIG.key}`;
  let res;
  try { res = await fetch(`${CONFIG.url}/rest/v1/rpc/${fn}`, { method: 'POST', headers, body: JSON.stringify(args) }); }
  catch { throw new Error('network'); }
  const body = await res.json().catch(() => null);
  if (!res.ok) {
    const msg = (body && body.message) || '';
    throw new Error(msg.startsWith('tt:') ? msg.slice(3) : 'server');
  }
  return body;
}
const formCache = {};
const startedAt = {};

function resultEl(form) {
  const r = data._res[form];
  const label = form === 'pre' ? 'Pretest' : 'Posttest';
  if (r.score == null) {
    return h('div', { class: 'result-box' }, h('div', {},
      h('p', { class: 'result-title' }, `${label} Anda sudah tercatat`),
      h('p', {}, 'Nama ini sudah mengirim sebelumnya, jadi tidak perlu mengerjakan ulang. Silakan lanjut.')));
  }
  const pre = data._res.pre;
  let line = 'Terima kasih. Silakan lanjut mengikuti sesi.';
  if (form === 'post') {
    const p = r.pre_score != null ? r.pre_score : pre ? pre.score : null;
    line = p == null ? 'Skor pretest dengan nama ini tidak ditemukan, jadi kenaikan belum bisa dihitung.'
      : r.score > p ? `Naik ${r.score - p} poin dari pretest (${p} → ${r.score}).`
        : r.score === p ? `Sama seperti pretest (${p} → ${r.score}).` : `Pretest ${p}, posttest ${r.score}.`;
  }
  return h('div', { class: 'result-box' },
    h('div', { class: 'result-score' }, h('strong', {}, r.score), h('span', {}, `dari ${r.total}`)),
    h('div', {}, h('p', { class: 'result-title' }, `${label} terkirim`), h('p', {}, line)));
}

function questionsEl(s, box) {
  const form = s.form;
  const f = formCache[form];
  const key = `_ans_${form}`;
  if (!data[key] || typeof data[key] !== 'object') data[key] = {};
  const ans = data[key];
  if (!startedAt[form]) startedAt[form] = Date.now();

  const counter = h('p', { class: 'q-counter' });
  const count = () => { counter.textContent = `${f.items.filter((q) => ans[q.no]).length}/${f.items.length} terjawab`; };
  const blocks = f.items.map((q) => h('div', { class: 'field-block q-block', id: `q_${form}_${q.no}` },
    h('div', { class: 'label' }, h('span', { class: 'q-no' }, q.no), q.body),
    h('div', { class: 'choices', role: 'radiogroup' }, q.options.map((o) => {
      const inp = h('input', { type: 'radio', name: `q_${form}_${q.no}`, value: o.key });
      inp.checked = ans[q.no] === o.key;
      inp.addEventListener('change', () => {
        ans[q.no] = o.key; store.save(data); count();
        document.getElementById(`q_${form}_${q.no}`).classList.remove('q-missing');
      });
      return h('label', { class: 'choice' }, inp, h('span', {}, h('b', {}, `${o.key}. `), o.text));
    }))));
  count();

  const msg = h('div', { role: 'alert' });
  const btn = h('button', { type: 'button', class: 'btn btn-primary' }, `Kirim ${form === 'pre' ? 'Pretest' : 'Posttest'}`);
  btn.addEventListener('click', async () => {
    msg.className = ''; msg.textContent = '';
    const missing = f.items.filter((q) => !ans[q.no]);
    if (missing.length) {
      missing.forEach((q) => document.getElementById(`q_${form}_${q.no}`).classList.add('q-missing'));
      msg.className = 'notice warn'; msg.textContent = `Masih ada ${missing.length} soal yang belum dijawab (ditandai merah).`;
      document.getElementById(`q_${form}_${missing[0].no}`).scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    btn.disabled = true; btn.textContent = 'Mengirim…';
    try {
      const r = await rpc('tt_submit_test', {
        p_slug: SLUG, p_form: form, p_name: data.nama.trim(), p_unit: (data.satker || '').trim(), p_answers: ans,
        p_duration: Math.round((Date.now() - startedAt[form]) / 1000),
      });
      data._res = { ...(data._res || {}), [form]: r };
      persist();
      fillTest(s, box);
      box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (e) {
      if (e.message === 'duplicate') {
        // Already submitted under this name (another device or the other workbook): treat as done.
        data._res = { ...(data._res || {}), [form]: { score: null, total: null, dup: true } };
        persist(); fillTest(s, box);
        return;
      }
      btn.disabled = false; btn.textContent = `Kirim ${form === 'pre' ? 'Pretest' : 'Posttest'}`;
      msg.className = 'notice warn'; msg.textContent = ERR[e.message] || ERR.server;
    }
  });
  return [
    h('p', { class: 'muted' }, `${f.items.length} soal pilihan ganda, sekitar ${Math.max(5, Math.round(f.items.length / 2))} menit. Dikirim atas nama ${data.nama} (${data.satker}).`),
    counter, ...blocks, msg, h('div', { class: 'step-actions', style: 'justify-content:flex-start' }, btn)];
}

function evalEl(box, s) {
  const f = formCache.eval;
  if (!data._evalAns || typeof data._evalAns !== 'object') data._evalAns = {};
  const ans = data._evalAns;
  const sections = [];
  for (const it of f.items) {
    let sec = sections.find((x) => x.name === it.section);
    if (!sec) { sec = { name: it.section, items: [] }; sections.push(sec); }
    sec.items.push(it);
  }
  const itemEl = (it) => {
    const id = `ev_${it.no}`;
    if (it.kind === 'text') {
      const ta = h('textarea', { id: `${id}_t`, rows: '3', maxlength: '1000' });
      ta.value = ans[it.no] || '';
      ta.addEventListener('input', () => { ans[it.no] = ta.value; store.save(data); });
      return h('div', { class: 'field-block', id }, h('label', { for: `${id}_t` }, `${it.no}. ${it.body}`, it.required ? null : h('span', { class: 'muted' }, ' (opsional)')), ta);
    }
    const vals = it.kind === 'nps' ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] : [1, 2, 3, 4, 5];
    const row = h('div', { class: 'scale-row', role: 'radiogroup' }, vals.map((v) => {
      const inp = h('input', { type: 'radio', name: id, value: String(v) });
      inp.checked = ans[it.no] === v;
      inp.addEventListener('change', () => { ans[it.no] = v; store.save(data); document.getElementById(id).classList.remove('q-missing'); });
      return h('label', { class: 'scale-opt' }, inp, h('span', {}, v));
    }));
    return h('div', { class: 'field-block', id }, h('div', { class: 'label' }, `${it.no}. ${it.body}`), row,
      h('div', { class: 'scale-ends' }, h('span', {}, it.kind === 'nps' ? 'Tidak mungkin' : 'Sangat tidak setuju'), h('span', {}, it.kind === 'nps' ? 'Sangat mungkin' : 'Sangat setuju')));
  };
  const msg = h('div', { role: 'alert' });
  const btn = h('button', { type: 'button', class: 'btn btn-primary' }, 'Kirim Evaluasi');
  btn.addEventListener('click', async () => {
    msg.className = ''; msg.textContent = '';
    const filledIt = (it) => (it.kind === 'text' ? (ans[it.no] || '').trim() !== '' : typeof ans[it.no] === 'number');
    const missing = f.items.filter((it) => it.required && !filledIt(it));
    if (missing.length) {
      missing.forEach((it) => document.getElementById(`ev_${it.no}`).classList.add('q-missing'));
      msg.className = 'notice warn'; msg.textContent = `Masih ada ${missing.length} pertanyaan wajib yang belum diisi (ditandai merah).`;
      document.getElementById(`ev_${missing[0].no}`).scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    const payload = {};
    for (const it of f.items) if (filledIt(it)) payload[it.no] = it.kind === 'text' ? ans[it.no].trim() : ans[it.no];
    btn.disabled = true; btn.textContent = 'Mengirim…';
    try {
      await rpc('tt_submit_eval', { p_slug: SLUG, p_name: '', p_unit: '', p_responses: payload });
      data._evalDone = true; persist(); fillTest(s, box);
    } catch (e) {
      btn.disabled = false; btn.textContent = 'Kirim Evaluasi';
      msg.className = 'notice warn'; msg.textContent = ERR[e.message] || ERR.server;
    }
  });
  return [
    h('h3', { class: 'eval-head' }, 'Evaluasi Sesi'),
    h('p', { class: 'muted' }, 'Sekitar 3 menit. Evaluasi dikirim tanpa nama. Skala 1 = sangat tidak setuju, 5 = sangat setuju.'),
    ...sections.flatMap((sec) => [h('p', { class: 'eval-sec' }, sec.name), ...sec.items.map(itemEl)]),
    msg, h('div', { class: 'step-actions', style: 'justify-content:flex-start' }, btn)];
}

async function loadForm(form) {
  if (!formCache[form]) formCache[form] = await rpc('tt_get_form', { p_slug: SLUG, p_form: form });
  return formCache[form];
}

async function fillTest(s, box) {
  const form = s.form;
  const res = data._res && data._res[form];
  const label = form === 'pre' ? 'Pretest' : 'Posttest';
  const retry = (text) => {
    const b = h('button', { type: 'button', class: 'btn btn-ghost' }, 'Muat ulang');
    b.addEventListener('click', () => { delete formCache[form]; delete formCache.eval; fillTest(s, box); });
    box.replaceChildren(h('div', { class: 'notice' }, text), b);
  };
  if (!identityDone()) { box.replaceChildren(h('div', { class: 'notice warn' }, 'Isi nama dan satuan kerja di Identitas terlebih dahulu.')); return; }

  if (!res) {
    box.replaceChildren(h('p', { class: 'muted' }, `Memuat soal ${label.toLowerCase()}…`));
    try {
      const f = await loadForm(form);
      if (!f.open) { delete formCache[form]; return retry(`${label} belum dibuka oleh fasilitator. Tunggu aba-aba, lalu tekan Muat ulang.`); }
      box.replaceChildren(...questionsEl(s, box));
    } catch (e) { delete formCache[form]; retry(ERR[e.message] || ERR.server); }
    return;
  }
  const parts = [resultEl(form)];
  if (s.withEval) {
    if (data._evalDone) {
      parts.push(h('div', { class: 'notice' }, 'Evaluasi terkirim. Terima kasih atas masukan Anda. Lanjutkan ke langkah Selesai untuk mengunduh workbook dan mengirim komitmen.'));
    } else {
      try {
        const ev = await loadForm('eval');
        if (!ev.open) { delete formCache.eval; parts.push(h('div', { class: 'notice' }, 'Evaluasi belum dibuka oleh fasilitator. Tekan Muat ulang setelah diumumkan.'));
          const b = h('button', { type: 'button', class: 'btn btn-ghost' }, 'Muat ulang'); b.addEventListener('click', () => fillTest(s, box)); parts.push(b); }
        else parts.push(...evalEl(box, s));
      } catch (e) { delete formCache.eval; parts.push(h('div', { class: 'notice warn' }, ERR[e.message] || ERR.server)); }
    }
  }
  box.replaceChildren(...parts);
}

function testEl(s, i) {
  const box = h('div', { class: 'test-box' });
  if (i === current) fillTest(s, box);
  else box.append(h('p', { class: 'muted' }, 'Soal dimuat saat langkah ini dibuka.'));
  return box;
}

function fmtDate(v) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v || '')) return v || '';
  const [y, m, d] = v.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}

function commitmentText() {
  const d = (k) => (data[k] || '').trim() || '-';
  return [
    `Komitmen saya sebagai Asisten Manajer (${d('nama')})`,
    '',
    `1. Perubahan terbesar: ${d('c1')}`,
    `2. Kebiasaan yang saya mulai: ${d('c2')}`,
    `3. Kebiasaan yang saya hentikan: ${d('c3')}`,
    `4. Cara saya membantu tim beradaptasi: ${d('c4')}`,
    `5. Pengingat saya: ${d('c5')}`,
    `6. Tanggal peninjauan: ${fmtDate(d('c6'))}`,
    '',
    'Tolong ingatkan saya kalau saya mulai keluar jalur.',
  ].join('\n');
}

function finishEl() {
  const copy = async () => {
    try { await navigator.clipboard.writeText(commitmentText()); flash('Komitmen tersalin', 'saved'); }
    catch { flash('Tidak bisa menyalin', 'error'); }
  };
  const wa = () => window.open(`https://wa.me/?text=${encodeURIComponent(commitmentText())}`, '_blank', 'noopener');
  const pdf = () => { data._finished = true; persist(); buildPrintSheet(); window.print(); };
  return [
    h('p', {}, 'Seluruh isian workbook Anda tersimpan di perangkat ini. Unduh workbook sebagai dokumen kerja pribadi, lalu kirim komitmen Anda kepada teman akuntabilitas agar ia bisa mengingatkan Anda.'),
    h('div', { class: 'step-actions', style: 'justify-content:flex-start' },
      h('button', { type: 'button', class: 'btn btn-primary', onclick: pdf }, 'Unduh Workbook (PDF)'),
      h('button', { type: 'button', class: 'btn btn-ghost', onclick: wa }, 'Kirim Komitmen via WhatsApp'),
      h('button', { type: 'button', class: 'btn btn-ghost', onclick: copy }, 'Salin Komitmen')),
  ];
}

/* ------------------------------------------------------------------ print sheet */
function buildPrintSheet() {
  const sheet = document.getElementById('print-sheet');
  const val = (f) => {
    const v = data[f.k];
    if (Array.isArray(v)) return v.join(', ');
    if (f.t === 'date') return fmtDate(v);
    if (f.t === 'select' && v) return `Kelompok ${v}`;
    return v || '';
  };
  const secs = STEPS.filter((s) => s.fields && s.id !== 'identitas').map((s) => {
    const rows = s.fields.filter((f) => filled(f.k)).map((f) => h('div', { class: 'ps-row' }, h('b', {}, f.label), h('span', {}, val(f))));
    if (!rows.length) return null;
    const caseLine = s.caseBlock && caseForGroup(data.kelompok) ? h('p', {}, `Kasus ${caseForGroup(data.kelompok)}: ${CASES[caseForGroup(data.kelompok)].title}`) : null;
    return h('div', { class: 'ps-sec' }, h('h2', {}, `${s.pill} · ${s.title}`), caseLine, rows);
  });
  sheet.replaceChildren(
    h('div', { class: 'ps-head' },
      h('h1', {}, 'Workbook · Adapting to Change'),
      h('p', {}, 'PPK Staf menuju Asisten Manajer OJK 2026 · Kamis, 10 Desember 2026'),
      h('p', {}, `${data.nama || '-'} · ${data.satker || '-'}${data.kelompok ? ` · Kelompok ${data.kelompok}` : ''}`)),
    secs);
}

/* ------------------------------------------------------------------ navigation */
function go(i) {
  if (i > 0 && !identityDone()) { flash('Isi nama dan satuan kerja dulu', 'error'); i = 0; }
  current = Math.max(0, Math.min(STEPS.length - 1, i));
  data._step = STEPS[current].id;
  store.save(data);
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function refreshNav() {
  const nav = document.getElementById('step-nav');
  if (!nav) return;
  nav.querySelectorAll('button').forEach((b, i) => {
    b.classList.toggle('active', i === current);
    b.classList.toggle('done', stepDone(STEPS[i]));
    b.disabled = i > 0 && !identityDone();
  });
  const done = STEPS.filter(stepDone).length;
  document.getElementById('progress-fill').style.width = `${Math.round((done / STEPS.length) * 100)}%`;
  const next = document.querySelector('.step.active [data-next]');
  if (next && current === 0) next.disabled = !identityDone();
}

function stepEl(s, i) {
  const card = h('div', { class: 'card' },
    s.time ? h('span', { class: 'time-tag' }, s.time) : null,
    h('span', { class: 'pill' }, s.pill),
    h('h2', {}, s.title),
    s.welcome ? welcomeEl() : null,
    s.intro ? h('p', { class: s.welcome ? '' : 'muted' }, s.intro) : null,
    taskEl(s.task),
    notesEl(s.notes),
    s.examples ? examplesEl() : null,
    s.caseBlock ? caseEl() : null);

  if (s.fields) {
    const grid = h('div', { class: 'form-grid' });
    for (const f of s.fields) grid.append(fieldEl(f, s.id === 'identitas' ? refreshNav : null));
    card.append(grid);
  }
  if (s.kind === 'test') card.append(testEl(s, i));
  if (s.kind === 'finish') card.append(...finishEl());

  const nextStep = STEPS[i + 1];
  const actions = h('div', { class: 'step-actions' },
    i > 0 ? h('button', { type: 'button', class: 'btn btn-ghost', onclick: () => go(i - 1) }, '← Kembali') : h('span', { class: 'spacer' }),
    nextStep ? h('button', { type: 'button', class: 'btn btn-primary', 'data-next': true, onclick: () => go(i + 1) }, s.next || `Lanjut ke ${nextStep.nav}`) : null);
  if (s.kind !== 'finish' || i > 0) card.append(actions);

  return h('section', { class: `step${i === current ? ' active' : ''}`, 'data-step': s.id }, card);
}

/* ------------------------------------------------------------------ page */
function render() {
  const app = document.getElementById('app');

  const logos = h('div', { class: 'logo-chip' },
    h('img', { src: LOGO_OJK, alt: 'Otoritas Jasa Keuangan', class: 'lg-ojk' }),
    h('img', { src: LOGO_ILM, alt: 'ILM · Creating Happy Leaders', class: 'lg-ilm' }));

  const resume = identityDone() && current > 0
    ? h('div', { class: 'resume-banner' },
      h('span', {}, `Selamat datang kembali, ${data.nama}. Anda sedang di ${STEPS[current].nav}.`),
      h('button', { type: 'button', class: 'link-btn', onclick: () => {
        if (!window.confirm('Mulai ulang akan menghapus semua isian workbook di perangkat ini. Lanjutkan?')) return;
        store.clear(); data = {}; current = 0; render();
      } }, 'mulai ulang'))
    : null;

  const header = h('header', { class: 'app-header no-print' },
    h('div', { class: 'app-header-inner' },
      h('div', { class: 'brand' }, logos,
        h('div', { class: 'brand-titles' },
          h('h1', {}, 'Adapting to Change'),
          h('p', {}, 'PPK Staf menuju Asisten Manajer OJK 2026 · OJK Institute'))),
      h('span', { class: 'badge' }, 'Digital Workbook')),
    resume);

  const nav = h('nav', { class: 'step-nav', id: 'step-nav', 'aria-label': 'Navigasi langkah' },
    STEPS.map((s, i) => h('button', { type: 'button', onclick: () => go(i) }, s.nav)));

  const progress = h('div', { class: 'progress-wrap no-print' },
    h('div', { class: 'progress-bar' }, h('div', { class: 'progress-fill', id: 'progress-fill' })),
    nav);

  const main = h('main', { id: 'app-main' }, STEPS.map(stepEl));

  app.replaceChildren(
    h('div', { id: 'save-indicator', class: 'save-indicator', 'aria-live': 'polite' }),
    header, progress, main,
    h('div', { id: 'print-sheet', class: 'print-only' }),
    h('footer', { class: 'app-footer no-print' }, 'ADAPTING TO CHANGE · PPK STAF MENUJU ASISTEN MANAJER OJK 2026 · OJK INSTITUTE × ILM'));
  refreshNav();
}

window.addEventListener('beforeprint', buildPrintSheet);
render();
