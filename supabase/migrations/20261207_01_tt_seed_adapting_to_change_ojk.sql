-- Seed: "Adapting to Change: Navigating Change with Agility and Resilience"
-- PPK Staf menuju Asisten Manajer OJK 2026, Kamis 10 Desember 2026, 19.00–21.00 WIB.
-- Pre-test = 10 questions, one per key tool in the deck.
-- Post-test = a parallel form: same 10 topics and slide references, new situations, answers in different positions.

insert into tt.sessions (slug, title, client, trainer, held_on, pre_open, post_open, eval_open)
values ('adapting-to-change-ojk', 'Adapting to Change: Navigating Change with Agility and Resilience',
        'OJK Institute · PPK Staf menuju Asisten Manajer OJK 2026', 'Rono Jatmiko', '2026-12-10', true, false, false);

insert into tt.questions (session_id, form, no, topic, body, options, correct, slide_ref)
select s.id, v.form, v.no, v.topic, v.body, v.options::jsonb, v.correct, v.slide_ref
from (select id from tt.sessions where slug = 'adapting-to-change-ojk') s,
(values
  -- PRE-TEST
  ('pre', 1, 'Change curve', 'Urutan tahap reaksi individu terhadap perubahan menurut change curve (Scott & Jaffe) adalah ...',
   $o$[{"key":"A","text":"Eksplorasi – Penyangkalan – Penolakan – Komitmen"},{"key":"B","text":"Penyangkalan – Penolakan – Eksplorasi – Komitmen"},{"key":"C","text":"Penolakan – Penyangkalan – Komitmen – Eksplorasi"},{"key":"D","text":"Penyangkalan – Eksplorasi – Penolakan – Komitmen"}]$o$, 'B', 'Slide 8'),
  ('pre', 2, 'Respons pada tahap penolakan', 'Seorang anggota tim berkata, “Cara lama sudah terbukti, kenapa harus diganti?” Respons Asisten Manajer yang paling tepat adalah ...',
   $o$[{"key":"A","text":"Langsung menjelaskan manfaat sistem baru secara rinci"},{"key":"B","text":"Mengingatkan bahwa keputusan sudah final dan tidak bisa ditawar"},{"key":"C","text":"Mendengarkan keberatannya dan menyebutkan emosi yang ditangkap"},{"key":"D","text":"Membiarkannya sampai ia menerima dengan sendirinya"}]$o$, 'C', 'Slide 9'),
  ('pre', 3, 'SCARF', 'Rekan senior merasa keahliannya tidak lagi dihargai setelah sistem baru diluncurkan. Dalam model SCARF, ia sedang mengalami ancaman pada ...',
   $o$[{"key":"A","text":"Certainty (kepastian)"},{"key":"B","text":"Autonomy (otonomi)"},{"key":"C","text":"Status"},{"key":"D","text":"Fairness (keadilan)"}]$o$, 'C', 'Slide 11'),
  ('pre', 4, 'Growth mindset', 'Kalimat yang paling mencerminkan growth mindset adalah ...',
   $o$[{"key":"A","text":"“Saya belum menguasai sistem ini, jadi saya akan minta diajari.”"},{"key":"B","text":"“Saya memang tidak berbakat di bidang data.”"},{"key":"C","text":"“Rekan saya lebih cepat karena dia memang pintar.”"},{"key":"D","text":"“Tugas ini di luar bidang saya.”"}]$o$, 'A', 'Slide 13'),
  ('pre', 5, 'Lingkaran kendali', 'Tanggal berlakunya peraturan baru yang sudah diundangkan termasuk dalam lingkar ...',
   $o$[{"key":"A","text":"Kendali"},{"key":"B","text":"Pengaruh"},{"key":"C","text":"Perhatian"},{"key":"D","text":"Tanggung jawab pribadi"}]$o$, 'C', 'Slide 14'),
  ('pre', 6, 'Matriks Eisenhower', 'Menurut matriks Eisenhower, belajar sistem kerja baru yang belum diwajibkan dalam waktu dekat sebaiknya ...',
   $o$[{"key":"A","text":"Dikerjakan sekarang juga"},{"key":"B","text":"Dijadwalkan"},{"key":"C","text":"Didelegasikan"},{"key":"D","text":"Dikurangi"}]$o$, 'B', 'Slide 19'),
  ('pre', 7, 'Pintu satu arah dan dua arah', 'Keputusan “pintu dua arah” (bisa dibatalkan atau diperbaiki) sebaiknya diambil dengan cara ...',
   $o$[{"key":"A","text":"Menunggu sampai informasinya lengkap 100%"},{"key":"B","text":"Selalu meminta persetujuan pimpinan tertinggi"},{"key":"C","text":"Menundanya sampai situasi stabil"},{"key":"D","text":"Memutuskan cepat dengan sekitar 70% informasi, lalu memperbaikinya bila perlu"}]$o$, 'D', 'Slide 20'),
  ('pre', 8, 'Teknik STOP', 'Kepanjangan teknik STOP untuk mengelola emosi adalah ...',
   $o$[{"key":"A","text":"Stop, Tarik napas, Observasi, Pilih respons"},{"key":"B","text":"Stop, Tunda, Obrolkan, Putuskan"},{"key":"C","text":"Sabar, Tenang, Optimis, Positif"},{"key":"D","text":"Simpan, Tahan, Olah, Pendam"}]$o$, 'A', 'Slide 24'),
  ('pre', 9, 'Optimisme (3P Seligman)', 'Menurut Martin Seligman, penjelasan yang optimis atas sebuah kemunduran adalah ...',
   $o$[{"key":"A","text":"“Ini akan selalu begini.”"},{"key":"B","text":"“Semuanya jadi berantakan.”"},{"key":"C","text":"“Ini sementara dan hanya satu bagian. Bagian saya bisa diperbaiki.”"},{"key":"D","text":"“Ini semua salah saya.”"}]$o$, 'C', 'Slide 25'),
  ('pre', 10, 'ADKAR', 'Anggota tim sudah paham alasan perubahan dan sudah dilatih memakai sistem baru, tetapi tetap enggan memakainya. Menurut ADKAR, tahap yang paling mungkin macet adalah ...',
   $o$[{"key":"A","text":"Awareness"},{"key":"B","text":"Desire"},{"key":"C","text":"Knowledge"},{"key":"D","text":"Reinforcement"}]$o$, 'B', 'Slide 30'),
  -- POST-TEST (parallel form)
  ('post', 1, 'Change curve', 'Seorang rekan mulai mencoba sistem baru sambil mencari cara terbaik memakainya. Menurut change curve, ia berada di tahap ...',
   $o$[{"key":"A","text":"Penyangkalan"},{"key":"B","text":"Penolakan"},{"key":"C","text":"Komitmen"},{"key":"D","text":"Eksplorasi"}]$o$, 'D', 'Slide 8'),
  ('post', 2, 'Respons pada tahap penolakan', 'Anggota tim mengeluh, “Sistem baru ini cuma menambah kerjaan.” Kalimat pertama yang paling tepat dari Asisten Manajer adalah ...',
   $o$[{"key":"A","text":"“Sepertinya Anda khawatir beban kerja jadi bertambah, ya?”"},{"key":"B","text":"“Ini keputusan kantor pusat, kita ikuti saja.”"},{"key":"C","text":"“Nanti juga terbiasa sendiri.”"},{"key":"D","text":"“Coba lihat sisi positifnya saja.”"}]$o$, 'A', 'Slide 9'),
  ('post', 3, 'SCARF', 'Tim tidak diberi pilihan apa pun tentang cara menjalankan prosedur baru karena semuanya sudah diatur rinci dari atas. Ancaman SCARF yang paling terasa adalah ...',
   $o$[{"key":"A","text":"Status"},{"key":"B","text":"Certainty (kepastian)"},{"key":"C","text":"Relatedness (kedekatan)"},{"key":"D","text":"Autonomy (otonomi)"}]$o$, 'D', 'Slide 11'),
  ('post', 4, 'Growth mindset', 'Hasil analisis pertama Anda dikembalikan atasan dengan banyak catatan. Respons yang mencerminkan growth mindset adalah ...',
   $o$[{"key":"A","text":"“Saya memang tidak cocok menjadi Asisten Manajer.”"},{"key":"B","text":"“Atasan saya terlalu perfeksionis.”"},{"key":"C","text":"“Catatan mana yang paling penting untuk saya perbaiki lebih dulu?”"},{"key":"D","text":"“Lain kali tugas seperti ini saya serahkan ke rekan saja.”"}]$o$, 'C', 'Slide 13'),
  ('post', 5, 'Lingkaran kendali', 'Mana yang termasuk lingkar Kendali seorang Asisten Manajer?',
   $o$[{"key":"A","text":"Jadwal peluncuran sistem secara nasional"},{"key":"B","text":"Cara ia merespons keberatan anggota tim"},{"key":"C","text":"Keputusan anggaran organisasi"},{"key":"D","text":"Peraturan yang baru diundangkan"}]$o$, 'B', 'Slide 14'),
  ('post', 6, 'Matriks Eisenhower', 'Permintaan rekap data rutin dari unit lain harus selesai hari ini, dan anggota tim Anda mampu mengerjakannya. Menurut matriks Eisenhower, tugas ini sebaiknya ...',
   $o$[{"key":"A","text":"Dikerjakan sendiri sekarang juga"},{"key":"B","text":"Dijadwalkan bulan depan"},{"key":"C","text":"Didelegasikan"},{"key":"D","text":"Diabaikan"}]$o$, 'C', 'Slide 19'),
  ('post', 7, 'Pintu satu arah dan dua arah', 'Mana yang termasuk keputusan “pintu satu arah” sehingga perlu dikaji lebih lama dan melibatkan atasan?',
   $o$[{"key":"A","text":"Format notulen rapat tim"},{"key":"B","text":"Komunikasi resmi kepada industri yang berdampak hukum"},{"key":"C","text":"Pembagian tugas untuk minggu depan"},{"key":"D","text":"Uji coba template laporan internal"}]$o$, 'B', 'Slide 20'),
  ('post', 8, 'Teknik STOP', 'Anda kesal karena tenggat tiba-tiba dimajukan. Menurut teknik STOP, langkah pertama yang Anda lakukan adalah ...',
   $o$[{"key":"A","text":"Langsung membalas email dengan nada tegas"},{"key":"B","text":"Mengeluh kepada rekan kerja"},{"key":"C","text":"Mengabaikan perasaan itu dan terus bekerja"},{"key":"D","text":"Berhenti sejenak sebelum bereaksi"}]$o$, 'D', 'Slide 24'),
  ('post', 9, 'Optimisme (3P Seligman)', 'Proyek pertama tim Anda meleset dari tenggat. Penjelasan yang mencerminkan optimisme realistis adalah ...',
   $o$[{"key":"A","text":"“Tim kita memang selalu gagal.”"},{"key":"B","text":"“Tenggat meleset karena dua kendala yang bisa kita perbaiki di proyek berikutnya.”"},{"key":"C","text":"“Semua yang kita kerjakan jadi kacau.”"},{"key":"D","text":"“Ini sepenuhnya kesalahan saya.”"}]$o$, 'B', 'Slide 25'),
  ('post', 10, 'ADKAR', 'Anggota tim antusias dan sudah dilatih, tetapi masih sering keliru saat memakai sistem baru dalam pekerjaan nyata. Menurut ADKAR, tahap yang macet adalah ...',
   $o$[{"key":"A","text":"Ability"},{"key":"B","text":"Awareness"},{"key":"C","text":"Desire"},{"key":"D","text":"Knowledge"}]$o$, 'A', 'Slide 30')
) as v(form, no, topic, body, options, correct, slide_ref);

insert into tt.eval_items (session_id, no, section, kind, body, required)
select s.id, v.no, v.section, v.kind, v.body, v.required
from (select id from tt.sessions where slug = 'adapting-to-change-ojk') s,
(values
  (1,  'Materi',                'scale', 'Materi relevan dengan tantangan saya sebagai calon Asisten Manajer.', true),
  (2,  'Materi',                'scale', 'Tujuan pembelajaran sesi ini tercapai.', true),
  (3,  'Materi',                'scale', 'Konsep disampaikan runtut dan mudah dipahami.', true),
  (4,  'Materi',                'scale', 'Diskusi kelompok dan latihan refleksi membantu saya memahami materi.', true),
  (5,  'Fasilitator',           'scale', 'Fasilitator menguasai materi.', true),
  (6,  'Fasilitator',           'scale', 'Fasilitator menyampaikan materi dengan jelas dan mudah diikuti.', true),
  (7,  'Fasilitator',           'scale', 'Contoh yang diberikan relevan dengan pekerjaan saya di OJK.', true),
  (8,  'Fasilitator',           'scale', 'Fasilitator menanggapi pertanyaan peserta dengan baik.', true),
  (9,  'Penyelenggaraan',       'scale', 'Durasi 120 menit cukup untuk materi yang dibahas.', true),
  (10, 'Penyelenggaraan',       'scale', 'Waktu pelaksanaan sesi sesuai.', true),
  (11, 'Penyelenggaraan',       'scale', 'Ruangan dan fasilitas mendukung proses belajar.', true),
  (12, 'Dampak',                'scale', 'Saya tahu langkah konkret untuk membantu tim beradaptasi saat menjadi Asisten Manajer.', true),
  (13, 'Dampak',                'scale', 'Workbook digital membantu saya mencatat dan menyusun komitmen.', true),
  (14, 'Dampak',                'scale', 'Saya akan menjalankan komitmen pribadi yang saya susun di sesi ini.', true),
  (15, 'Penilaian keseluruhan', 'nps',   'Seberapa besar kemungkinan Anda merekomendasikan sesi ini kepada rekan yang akan menjadi Asisten Manajer?', true),
  (16, 'Masukan',               'text',  'Bagian sesi mana yang paling bermanfaat bagi Anda?', false),
  (17, 'Masukan',               'text',  'Apa yang perlu diperbaiki dari sesi ini?', false),
  (18, 'Masukan',               'text',  'Topik lanjutan apa yang ingin Anda pelajari?', false)
) as v(no, section, kind, body, required);
