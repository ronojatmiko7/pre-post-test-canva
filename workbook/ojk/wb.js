// Digital workbook for "Adapting to Change" (PPK Staf menuju Asisten Manajer OJK 2026).
// Every answer stays in this browser (localStorage). Nothing is sent anywhere.
// Pre-test, post-test and evaluation run on this same site under /s/adapting-to-change-ojk.

const TESTS = '/s/adapting-to-change-ojk';
const STORE = 'wb:adapting-to-change-ojk:v1';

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

// Field types: text, area, radio, check, date, select.
const SECTIONS = [
  {
    id: 'identitas', title: 'Identitas', time: 'Sebelum 19.00',
    intro: 'Isi sekali saja. Nama dan satuan kerja ikut tercetak di workbook Anda.',
    fields: [
      { k: 'nama', t: 'text', label: 'Nama lengkap', auto: 'name' },
      { k: 'satker', t: 'text', label: 'Satuan kerja' },
      { k: 'kelompok', t: 'select', label: 'Nomor kelompok', hint: 'Diumumkan fasilitator saat diskusi.', options: ['', '1', '2', '3', '4', '5', '6', '7', '8'] },
    ],
    tests: [{ label: 'Kerjakan pre-test', note: 'Kerjakan sebelum sesi dimulai, sekitar 5 menit. Gunakan nama yang sama dengan di atas.', path: '/pre' }],
  },
  {
    id: 'refleksi', title: 'Refleksi pembuka', time: '19.00–19.10',
    intro: 'Ingat satu perubahan di tempat kerja yang awalnya Anda tolak, lalu akhirnya Anda terima. Tulis selama 1 menit, lalu bagikan kepada rekan di sebelah.',
    fields: [
      { k: 'r_tolak', t: 'area', label: 'Perubahan apa yang dulu saya tolak?' },
      { k: 'r_alasan', t: 'area', label: 'Apa yang membuat saya menolaknya?' },
      { k: 'r_berubah', t: 'area', label: 'Apa yang akhirnya membuat sikap saya berubah?', hint: 'Satu kalimat.' },
      { k: 'r_rekan', t: 'area', label: 'Satu hal menarik yang saya dengar dari rekan' },
    ],
  },
  {
    id: 'm1', title: 'Modul I · Memahami perubahan', time: '19.10–19.20',
    notes: {
      summary: 'Ringkasan: change curve, sumber penolakan, SCARF',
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
        'Enam sumber penolakan (Kanter): kehilangan kendali, ketidakpastian, kejutan, ragu pada kemampuan, beban kerja bertambah, kehilangan muka.',
        'SCARF (Rock): perubahan mengancam Status, Certainty, Autonomy, Relatedness, dan Fairness. Redakan ancamannya dulu, baru jelaskan logikanya.',
      ],
    },
    fields: [
      { k: 'm1_tahap', t: 'radio', label: 'Untuk perubahan peran menjadi Asisten Manajer, saya sekarang berada di tahap…', options: ['Penyangkalan', 'Penolakan', 'Eksplorasi', 'Komitmen'], cols: 2 },
      { k: 'm1_bukti', t: 'area', label: 'Buktinya dalam perilaku saya sehari-hari' },
      { k: 'm1_scarf', t: 'check', label: 'Huruf SCARF yang paling mungkin terganggu pada tim saya', options: ['Status', 'Certainty (kepastian)', 'Autonomy (otonomi)', 'Relatedness (kedekatan)', 'Fairness (keadilan)'] },
    ],
  },
  {
    id: 'm2', title: 'Modul II · Pola pikir adaptif', time: '19.20–19.29',
    notes: {
      summary: 'Ringkasan: growth mindset, lingkaran kendali, reframing, enam sudut pandang',
      bullets: [
        'Growth mindset (Dweck): kemampuan berkembang lewat usaha, strategi, dan bantuan orang lain. Kata kuncinya “belum”.',
        'Lingkaran kendali (Covey): kerjakan lingkar Kendali (sikap, usaha, cara merespons) dan lingkar Pengaruh (masukan ke atasan, cara tim menjalankan perubahan). Lingkar Perhatian cukup dipantau.',
        'Reframing: apa faktanya, apa peluangnya, apa langkah kecil berikutnya.',
        'Six Thinking Hats (de Bono): putih fakta, merah perasaan, hitam risiko, kuning manfaat, hijau alternatif, biru proses. Satu sudut pada satu waktu.',
      ],
    },
    fields: [
      { k: 'm2_khawatir', t: 'area', label: 'Satu kekhawatiran saya tentang peran baru' },
      { k: 'm2_lingkar', t: 'radio', label: 'Kekhawatiran itu ada di lingkar…', options: ['Kendali', 'Pengaruh', 'Perhatian'], cols: 2 },
      { k: 'm2_fakta', t: 'area', label: 'Faktanya (tanpa tafsiran)' },
      { k: 'm2_peluang', t: 'area', label: 'Peluang yang bisa saya ambil' },
      { k: 'm2_langkah', t: 'area', label: 'Langkah kecil saya minggu ini' },
    ],
  },
  {
    id: 'm3', title: 'Modul III · Kelincahan', time: '19.29–19.38',
    notes: {
      summary: 'Ringkasan: siklus kelincahan, prioritas, jenis keputusan',
      bullets: [
        'Siklus kelincahan (OODA, Boyd): amati, pahami, putuskan, bertindak dalam skala kecil, lalu ulangi.',
        'Matriks Eisenhower: kerjakan yang penting dan mendesak, jadwalkan yang penting tetapi belum mendesak, delegasikan yang mendesak tetapi tidak penting, kurangi sisanya.',
        'Pintu dua arah (bisa diperbaiki): putuskan cepat dengan sekitar 70% informasi. Pintu satu arah (sulit dibatalkan): kaji lebih lama, libatkan atasan, lakukan pre-mortem 5 menit.',
      ],
    },
    fields: [
      { k: 'm3_stop', t: 'area', label: 'Hentikan (stop): yang perlu tim saya hentikan' },
      { k: 'm3_start', t: 'area', label: 'Mulai (start): yang perlu tim saya mulai' },
      { k: 'm3_cont', t: 'area', label: 'Lanjutkan (continue): yang sudah baik dan perlu dijaga' },
      { k: 'm3_delegasi', t: 'area', label: 'Satu tugas yang bisa saya delegasikan minggu depan' },
    ],
  },
  {
    id: 'm4', title: 'Modul IV · Ketangguhan pribadi', time: '19.38–19.46',
    notes: {
      summary: 'Ringkasan: tekanan, STOP, optimisme, AAR, energi',
      bullets: [
        'Tekanan yang pas membuat tajam; tekanan berlebih menurunkan kinerja (Yerkes-Dodson).',
        'STOP: Stop, Tarik napas, Observasi (sebut emosinya), Pilih respons. Untuk tim, pakai kalimat label: “Sepertinya Anda khawatir…”',
        'Optimisme (Seligman): jelaskan kemunduran sebagai hal yang sementara, terbatas pada satu bagian, dan tidak sepenuhnya salah Anda.',
        'After Action Review: apa yang direncanakan, apa yang terjadi, mengapa berbeda, apa langkah berikutnya.',
        'Empat sumber energi (Loehr & Schwartz): fisik, emosi, mental, makna.',
      ],
    },
    fields: [
      { k: 'm4_tanda', t: 'check', label: 'Tanda yang saya alami dua minggu terakhir', options: ['Sulit fokus dan sering lupa hal kecil', 'Mudah tersinggung pada tim', 'Tidur terganggu', 'Menunda keputusan yang biasanya mudah', 'Merasa semua harus dikerjakan sendiri'], live: 'overload' },
      { k: 'm4_energi', t: 'radio', label: 'Sumber energi yang paling kosong minggu ini', options: ['Fisik', 'Emosi', 'Mental', 'Makna'], cols: 2 },
      { k: 'm4_isi', t: 'area', label: 'Satu langkah untuk mengisinya kembali' },
    ],
  },
  {
    id: 'm5', title: 'Modul V · Agen perubahan', time: '19.46–19.50',
    notes: {
      summary: 'Ringkasan: tiga peran AM dan ADKAR',
      bullets: [
        'Tiga peran AM: menerjemahkan arahan menjadi arti praktis, mendengarkan keberatan sejak awal, memberi contoh dengan mencoba lebih dulu.',
        'ADKAR (Prosci): Awareness (paham alasannya), Desire (mau terlibat), Knowledge (tahu caranya), Ability (bisa melakukannya), Reinforcement (perubahan bertahan).',
        'Cara pakai: cari huruf pertama yang macet, lalu kerjakan huruf itu.',
      ],
    },
    fields: [
      { k: 'm5_situasi', t: 'area', label: 'Satu perubahan yang akan saya bawa ke tim' },
      { k: 'm5_huruf', t: 'radio', label: 'Huruf ADKAR yang paling mungkin macet di tim saya', options: ['Awareness', 'Desire', 'Knowledge', 'Ability', 'Reinforcement'], cols: 2 },
      { k: 'm5_langkah', t: 'area', label: 'Langkah konkret saya untuk huruf itu' },
    ],
  },
  {
    id: 'diskusi', title: 'Diskusi kelompok', time: '19.50–20.05',
    intro: 'Kelompok berisi 5 orang, 12 menit. Bagi peran: fasilitator, pencatat waktu, dan juru bicara.',
    caseBlock: true,
    fields: [
      { k: 'd_q1', t: 'area', label: '1. Di tahap change curve mana orang-orang dalam kasus ini? Apa sumber penolakannya?' },
      { k: 'd_q2', t: 'area', label: '2. Apa yang bisa dikendalikan, dipengaruhi, dan cukup dipantau oleh AM?' },
      { k: 'd_q3', t: 'area', label: '3. Apa prioritas AM di dua minggu pertama, dan bagaimana AM menjaga ketangguhan dirinya?' },
      { k: 'd_q4', t: 'area', label: '4. Dengan ADKAR, huruf mana yang macet? Apa langkah konkret AM?' },
      { k: 'd_temuan', t: 'area', label: 'Tiga temuan utama untuk dibagikan (maksimal 2 menit)' },
    ],
  },
  {
    id: 'kasus', title: 'Kasus sendiri', time: '20.05–20.20',
    intro: 'Isi sendiri 4 menit, lalu bahas berpasangan 4 menit. Saat menjadi pendengar, ajukan pertanyaan klarifikasi saja selama dua menit pertama.',
    fields: [
      { k: 'k1', t: 'area', label: '1. Perubahan yang sedang saya hadapi' },
      { k: 'k2', t: 'radio', label: '2. Tahap change curve saya saat ini', options: ['Penyangkalan', 'Penolakan', 'Eksplorasi', 'Komitmen'], cols: 2 },
      { k: 'k3', t: 'area', label: '3. Yang bisa saya kendalikan dan pengaruhi' },
      { k: 'k4', t: 'area', label: '4. Satu langkah yang saya ambil minggu ini' },
      { k: 'k5', t: 'text', label: '5. Orang yang perlu saya ajak bicara' },
      { k: 'k_masukan', t: 'area', label: 'Masukan dari pasangan diskusi' },
    ],
  },
  {
    id: 'qa', title: 'Tanya jawab', time: '20.20–20.45',
    fields: [
      { k: 'qa_tanya', t: 'area', label: 'Pertanyaan yang ingin saya ajukan' },
      { k: 'qa_jawab', t: 'area', label: 'Jawaban dan catatan yang saya dapat' },
    ],
  },
  {
    id: 'komitmen', title: 'Komitmen pribadi', time: '20.45–21.00',
    intro: 'Tulis komitmen yang bisa dicek orang lain: sebutkan perilaku, waktu, dan cara mengeceknya.',
    examples: true,
    fields: [
      { k: 'c1', t: 'area', label: '1. Perubahan terbesar yang saya hadapi sebagai AM' },
      { k: 'c2', t: 'area', label: '2. Satu kebiasaan yang akan saya mulai' },
      { k: 'c3', t: 'area', label: '3. Satu kebiasaan yang akan saya hentikan' },
      { k: 'c4', t: 'area', label: '4. Cara saya membantu tim beradaptasi' },
      { k: 'c5', t: 'text', label: '5. Orang yang saya minta mengingatkan saya' },
      { k: 'c6', t: 'date', label: '6. Tanggal saya meninjau komitmen ini' },
    ],
    share: true,
  },
  {
    id: 'penutup', title: 'Post-test dan evaluasi', time: 'Setelah 21.00', dark: true,
    intro: 'Dua langkah terakhir, sekitar 10 menit. Gunakan nama yang sama dengan pre-test agar hasilnya bisa dibandingkan.',
    tests: [
      { label: 'Kerjakan post-test', note: 'Dibuka fasilitator di akhir sesi.', path: '/post' },
      { label: 'Isi evaluasi sesi', note: 'Masukan Anda membantu sesi berikutnya.', path: '/evaluasi' },
    ],
    fields: [],
  },
];

const ALL_KEYS = SECTIONS.flatMap((s) => s.fields.map((f) => f.k));

/* ------------------------------------------------------------------ helpers */
const filled = (k) => {
  const v = data[k];
  return Array.isArray(v) ? v.length > 0 : typeof v === 'string' && v.trim() !== '';
};
const sectionDone = (s) => s.fields.length > 0 && s.fields.every((f) => filled(f.k));

let saveTimer;
function persist() {
  const ok = store.save(data);
  const dot = document.querySelector('.save-dot');
  if (dot) {
    dot.textContent = ok ? 'Tersimpan' : 'Gagal menyimpan';
    dot.classList.toggle('on', ok);
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => { dot.textContent = ''; dot.classList.remove('on'); }, 1600);
  }
  updateProgress();
}

function updateProgress() {
  const n = ALL_KEYS.filter(filled).length;
  const pct = Math.round((n / ALL_KEYS.length) * 100);
  const fill = document.querySelector('.bar-fill');
  const txt = document.querySelector('.bar-text');
  if (fill) fill.style.width = pct + '%';
  if (txt) txt.textContent = `${pct}% terisi`;
  for (const s of SECTIONS) {
    const a = document.querySelector(`.toc a[href="#${s.id}"]`);
    if (a) a.classList.toggle('done', sectionDone(s));
  }
}

function toast(msg) {
  const t = document.querySelector('.toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2200);
}

/* ------------------------------------------------------------------ field renderers */
function fieldEl(f) {
  const id = `f_${f.k}`;
  const hint = f.hint ? h('span', { class: 'hint' }, f.hint) : null;
  const set = (v) => { data[f.k] = v; persist(); };

  if (f.t === 'text' || f.t === 'date') {
    const input = h('input', { id, type: f.t, autocomplete: f.auto || 'off' });
    input.value = data[f.k] || '';
    input.addEventListener('input', () => set(input.value));
    return h('div', { class: 'field' }, h('label', { for: id }, f.label, hint), input);
  }
  if (f.t === 'area') {
    const ta = h('textarea', { id, rows: '3' });
    ta.value = data[f.k] || '';
    const grow = () => { ta.style.height = 'auto'; ta.style.height = Math.max(96, ta.scrollHeight + 4) + 'px'; };
    ta.addEventListener('input', () => { set(ta.value); grow(); });
    requestAnimationFrame(grow);
    return h('div', { class: 'field' }, h('label', { for: id }, f.label, hint), ta);
  }
  if (f.t === 'select') {
    const sel = h('select', { id }, f.options.map((o) => h('option', { value: o }, o === '' ? 'Pilih…' : `Kelompok ${o}`)));
    sel.value = data[f.k] || '';
    sel.addEventListener('change', () => { set(sel.value); renderCase(); });
    return h('div', { class: 'field' }, h('label', { for: id }, f.label, hint), sel);
  }
  if (f.t === 'radio' || f.t === 'check') {
    const multi = f.t === 'check';
    const cur = multi ? (Array.isArray(data[f.k]) ? data[f.k] : []) : data[f.k];
    const live = f.live === 'overload' ? h('div', { class: 'live' }) : null;
    const updateLive = () => {
      if (!live) return;
      live.replaceChildren();
      const n = (data[f.k] || []).length;
      if (n >= 3) live.append(h('div', { class: 'callout' }, `${n} dari 5 tanda. Ini sinyal untuk menurunkan beban: delegasikan, minta kejelasan prioritas kepada atasan, atau bicarakan dengan HR.`));
      else if (n > 0) live.append(h('div', { class: 'callout ok' }, `${n} dari 5 tanda. Tetap waspadai, terutama saat beban kerja naik.`));
    };
    const box = h('div', { class: `choices${f.cols === 2 ? ' cols2' : ''}`, role: multi ? 'group' : 'radiogroup', 'aria-labelledby': `${id}_l` },
      f.options.map((o) => {
        const inp = h('input', { type: multi ? 'checkbox' : 'radio', name: id, value: o });
        inp.checked = multi ? cur.includes(o) : cur === o;
        inp.addEventListener('change', () => {
          if (multi) {
            const arr = new Set(Array.isArray(data[f.k]) ? data[f.k] : []);
            inp.checked ? arr.add(o) : arr.delete(o);
            set(f.options.filter((x) => arr.has(x)));
          } else set(o);
          updateLive();
        });
        return h('label', { class: 'choice' }, inp, h('span', {}, o));
      }));
    const wrap = h('div', { class: 'field' }, h('div', { class: 'label', id: `${id}_l` }, f.label, hint), box, live);
    updateLive();
    return wrap;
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

function testsEl(tests, dark) {
  if (!tests) return null;
  return h('div', { class: 'btn-row' }, tests.map((t) => h('div', { class: 'test-card', style: 'flex:1 1 220px' },
    h('a', { class: `btn ${dark ? 'light' : 'dark'}`, href: TESTS + t.path, target: '_blank', rel: 'noopener' }, `${t.label} ↗`),
    h('p', { class: 'hint', style: dark ? 'color:#C9D1DB' : '' }, t.note))));
}

let caseHost;
function renderCase() {
  if (!caseHost) return;
  caseHost.replaceChildren();
  const g = data.kelompok;
  const key = caseForGroup(g);
  if (!key) {
    caseHost.append(h('div', { class: 'callout' }, 'Pilih nomor kelompok di bagian Identitas agar kasus kelompok Anda muncul di sini.'));
    return;
  }
  const c = CASES[key];
  caseHost.append(h('div', { class: 'case' },
    h('p', { class: 'tag' }, `KASUS ${key} · KELOMPOK ${g}`),
    h('h3', {}, c.title),
    h('p', { style: 'margin:0' }, c.text)));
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

function commitmentText() {
  const d = (k) => (data[k] || '').trim() || '-';
  let tgl = d('c6');
  if (/^\d{4}-\d{2}-\d{2}$/.test(tgl)) {
    const [y, m, dd] = tgl.split('-').map(Number);
    tgl = new Date(y, m - 1, dd).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  }
  return [
    `Komitmen saya sebagai Asisten Manajer (${d('nama')})`,
    '',
    `1. Perubahan terbesar: ${d('c1')}`,
    `2. Kebiasaan yang saya mulai: ${d('c2')}`,
    `3. Kebiasaan yang saya hentikan: ${d('c3')}`,
    `4. Cara saya membantu tim beradaptasi: ${d('c4')}`,
    `5. Pengingat saya: ${d('c5')}`,
    `6. Tanggal peninjauan: ${tgl}`,
    '',
    'Tolong ingatkan saya kalau saya mulai keluar jalur.',
  ].join('\n');
}

function shareEl() {
  const copy = async () => {
    try { await navigator.clipboard.writeText(commitmentText()); toast('Komitmen tersalin.'); }
    catch { toast('Tidak bisa menyalin di browser ini.'); }
  };
  const wa = () => window.open(`https://wa.me/?text=${encodeURIComponent(commitmentText())}`, '_blank', 'noopener');
  return h('div', { class: 'no-print' },
    h('p', { class: 'hint', style: 'margin-top:18px' }, 'Kirim komitmen ini kepada orang di nomor 5 agar ia bisa mengingatkan Anda.'),
    h('div', { class: 'btn-row', style: 'margin-top:8px' },
      h('button', { class: 'btn', type: 'button', onclick: wa }, 'Kirim lewat WhatsApp'),
      h('button', { class: 'btn ghost', type: 'button', onclick: copy }, 'Salin teks'),
      h('button', { class: 'btn ghost', type: 'button', onclick: () => window.print() }, 'Simpan sebagai PDF')));
}

function sectionEl(s) {
  const sec = h('section', { class: `sec${s.dark ? ' dark' : ''}`, id: s.id },
    h('div', { class: 'sec-head' }, h('h2', {}, s.title), h('span', { class: 'time' }, s.time)),
    s.intro ? h('p', { class: 'intro' }, s.intro) : null,
    notesEl(s.notes),
    s.examples ? examplesEl() : null);
  if (s.caseBlock) { caseHost = h('div'); sec.append(caseHost); }
  for (const f of s.fields) sec.append(fieldEl(f));
  if (s.tests) sec.append(testsEl(s.tests, s.dark));
  if (s.share) sec.append(shareEl());
  return sec;
}

/* ------------------------------------------------------------------ page */
function render() {
  const app = document.getElementById('app');
  const hero = h('header', { class: 'hero' }, h('div', { class: 'wrap' },
    h('p', { class: 'eyebrow' }, 'PPK Staf menuju Asisten Manajer OJK 2026'),
    h('h1', {}, 'Adapting to Change'),
    h('p', { class: 'sub' }, 'Navigating Change with Agility and Resilience · Workbook peserta'),
    h('p', { class: 'meta' }, 'Kamis, 10 Desember 2026 · 19.00–21.00 WIB · Fasilitator: Rono Jatmiko'),
    h('p', { class: 'saved-note no-print' }, 'Jawaban Anda tersimpan otomatis di perangkat ini dan tidak dikirim ke mana pun. Buka workbook dari browser yang sama agar isian tidak hilang.')));

  const bar = h('div', { class: 'bar no-print' }, h('div', { class: 'wrap' },
    h('div', { class: 'bar-track', role: 'progressbar', 'aria-label': 'Kemajuan pengisian' }, h('div', { class: 'bar-fill' })),
    h('span', { class: 'bar-text' }, '0% terisi'),
    h('span', { class: 'save-dot', 'aria-live': 'polite' })));

  const toc = h('ul', { class: 'toc no-print' }, SECTIONS.map((s) => h('li', {}, h('a', { href: `#${s.id}` }, s.title.replace(/^Modul (\w+) · .*/, 'Modul $1')))));

  const reset = () => {
    if (!window.confirm('Hapus semua isian workbook di perangkat ini? Isian yang terhapus tidak bisa dikembalikan.')) return;
    store.clear(); data = {}; render(); toast('Isian dihapus.');
  };

  const main = h('main', { class: 'wrap' }, toc, SECTIONS.map(sectionEl),
    h('footer', {},
      h('p', {}, 'Workbook · Adapting to Change · PPK Staf menuju Asisten Manajer OJK 2026'),
      h('button', { type: 'button', onclick: reset }, 'Hapus semua isian di perangkat ini')));

  app.replaceChildren(hero, bar, main, h('div', { class: 'toast', role: 'status' }));
  renderCase();
  updateProgress();
}

render();
window.addEventListener('beforeprint', () => document.querySelectorAll('textarea').forEach((t) => { t.style.height = 'auto'; t.style.height = (t.scrollHeight + 4) + 'px'; }));
