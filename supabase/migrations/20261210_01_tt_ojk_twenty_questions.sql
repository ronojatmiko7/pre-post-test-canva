-- "Adapting to Change" OJK: grow the pre-test and post-test from 10 to 20 questions.
-- 1) Slide references for questions 1–10 shift by one, because the "akses" slide (QR code) now sits at slide 3.
-- 2) Questions 11–20 cover the remaining deck tools. The post-test stays a parallel form: same topics and slides,
--    new situations, answers in different positions.

update tt.questions q set slide_ref = 'Slide ' || ((substring(q.slide_ref from '\d+'))::int + 1)
from tt.sessions s
where q.session_id = s.id and s.slug = 'adapting-to-change-ojk' and q.no between 1 and 10
  and q.slide_ref ~ '^Slide \d+$';

insert into tt.questions (session_id, form, no, topic, body, options, correct, slide_ref)
select s.id, v.form, v.no, v.topic, v.body, v.options::jsonb, v.correct, v.slide_ref
from (select id from tt.sessions where slug = 'adapting-to-change-ojk') s,
(values
  -- PRE-TEST 11–20
  ('pre', 11, 'Perubahan peran', 'Saat menjadi Asisten Manajer, ukuran keberhasilan Anda bergeser menjadi ...',
   $o$[{"key":"A","text":"Hasil kerja tim yang Anda pimpin"},{"key":"B","text":"Jumlah tugas yang Anda selesaikan sendiri"},{"key":"C","text":"Kecepatan Anda menerima arahan"},{"key":"D","text":"Banyaknya jam lembur Anda"}]$o$, 'A', 'Slide 8'),
  ('pre', 12, 'Sumber penolakan (Kanter)', 'Unit Anda mengetahui penggantian sistem secara mendadak lewat surat edaran, tanpa pemberitahuan apa pun sebelumnya. Sumber penolakan yang paling mungkin muncul adalah ...',
   $o$[{"key":"A","text":"Ragu pada kemampuan"},{"key":"B","text":"Beban kerja bertambah"},{"key":"C","text":"Kehilangan muka"},{"key":"D","text":"Kejutan"}]$o$, 'D', 'Slide 11'),
  ('pre', 13, 'Reframing', 'Pertanyaan pertama dalam reframing saat perubahan terasa mengancam adalah ...',
   $o$[{"key":"A","text":"“Siapa yang salah?”"},{"key":"B","text":"“Apa faktanya?”"},{"key":"C","text":"“Kapan ini selesai?”"},{"key":"D","text":"“Bagaimana cara menghindarinya?”"}]$o$, 'B', 'Slide 16'),
  ('pre', 14, 'Six Thinking Hats', 'Dalam Six Thinking Hats (de Bono), topi hitam dipakai untuk membahas ...',
   $o$[{"key":"A","text":"Fakta dan data"},{"key":"B","text":"Perasaan dan intuisi"},{"key":"C","text":"Risiko dan kelemahan"},{"key":"D","text":"Alternatif dan ide baru"}]$o$, 'C', 'Slide 17'),
  ('pre', 15, 'Siklus kelincahan (OODA)', 'Urutan siklus kelincahan (OODA loop) yang benar adalah ...',
   $o$[{"key":"A","text":"Amati – Pahami – Putuskan – Bertindak"},{"key":"B","text":"Putuskan – Amati – Bertindak – Pahami"},{"key":"C","text":"Pahami – Putuskan – Amati – Bertindak"},{"key":"D","text":"Bertindak – Amati – Putuskan – Pahami"}]$o$, 'A', 'Slide 19'),
  ('pre', 16, 'Stop-Start-Continue', 'Rekap manual yang datanya kini sudah tersedia otomatis di sistem baru sebaiknya dimasukkan ke kolom ...',
   $o$[{"key":"A","text":"Start (mulai)"},{"key":"B","text":"Continue (lanjutkan)"},{"key":"C","text":"Ditunda dulu"},{"key":"D","text":"Stop (hentikan)"}]$o$, 'D', 'Slide 22'),
  ('pre', 17, 'Tekanan (Yerkes-Dodson)', 'Menurut hukum Yerkes-Dodson, kinerja paling baik muncul saat tekanan berada pada tingkat ...',
   $o$[{"key":"A","text":"Serendah mungkin"},{"key":"B","text":"Cukup atau sedang"},{"key":"C","text":"Setinggi mungkin"},{"key":"D","text":"Berubah-ubah setiap hari"}]$o$, 'B', 'Slide 24'),
  ('pre', 18, 'After Action Review', 'Dalam After Action Review, pertanyaan “Mengapa hasilnya berbeda?” diarahkan untuk mencari ...',
   $o$[{"key":"A","text":"Orang yang paling bertanggung jawab"},{"key":"B","text":"Alasan untuk membatalkan target"},{"key":"C","text":"Penyebab pada proses dan keputusan"},{"key":"D","text":"Pembenaran atas hasil yang terjadi"}]$o$, 'C', 'Slide 27'),
  ('pre', 19, 'Empat sumber energi', 'Empat sumber energi menurut Loehr dan Schwartz adalah ...',
   $o$[{"key":"A","text":"Waktu, uang, tenaga, pikiran"},{"key":"B","text":"Fisik, finansial, sosial, spiritual"},{"key":"C","text":"Motivasi, disiplin, fokus, target"},{"key":"D","text":"Fisik, emosi, mental, makna"}]$o$, 'D', 'Slide 28'),
  ('pre', 20, 'Peran AM sebagai agen perubahan', 'Mana yang mencerminkan peran “memberi contoh” seorang Asisten Manajer saat perubahan berlangsung?',
   $o$[{"key":"A","text":"Menjadi orang pertama yang mencoba cara baru di depan tim"},{"key":"B","text":"Meneruskan surat edaran kepada tim tanpa penjelasan"},{"key":"C","text":"Menunggu tim mencoba lebih dulu"},{"key":"D","text":"Menyampaikan keberatan pribadi di depan tim"}]$o$, 'A', 'Slide 30'),
  -- POST-TEST 11–20 (parallel form)
  ('post', 11, 'Perubahan peran', 'Sebagai Asisten Manajer baru, Anda masih mengerjakan sendiri hampir semua analisis karena hasilnya lebih cepat. Risiko terbesar dari kebiasaan ini adalah ...',
   $o$[{"key":"A","text":"Kualitas analisis menurun"},{"key":"B","text":"Atasan menilai Anda kurang teliti"},{"key":"C","text":"Tim tidak berkembang dan Anda kehabisan waktu untuk mengarahkan serta meninjau pekerjaan tim"},{"key":"D","text":"Analisis selesai terlalu cepat"}]$o$, 'C', 'Slide 8'),
  ('post', 12, 'Sumber penolakan (Kanter)', 'Anggota tim enggan memakai sistem baru karena ragu bisa menguasainya dan takut terlihat lamban. Cara menyikapi yang paling tepat adalah ...',
   $o$[{"key":"A","text":"Menyediakan pelatihan dan pendamping sebelum menuntut hasil"},{"key":"B","text":"Mengumumkan target pemakaian di rapat tim"},{"key":"C","text":"Membandingkan kecepatannya dengan rekan lain"},{"key":"D","text":"Membiarkannya tetap memakai cara lama"}]$o$, 'A', 'Slide 11'),
  ('post', 13, 'Reframing', 'Aplikasi pelaporan akan diganti bulan depan. Pernyataan mana yang termasuk tafsiran?',
   $o$[{"key":"A","text":"“Aplikasi diganti bulan depan.”"},{"key":"B","text":"“Sesi uji coba diadakan pekan ini.”"},{"key":"C","text":"“Panduan pengguna sudah dibagikan.”"},{"key":"D","text":"“Pekerjaan saya pasti jadi kacau.”"}]$o$, 'D', 'Slide 16'),
  ('post', 14, 'Six Thinking Hats', 'Diskusi tim tentang gagasan baru berubah menjadi saling serang. Prinsip Six Thinking Hats yang paling membantu adalah ...',
   $o$[{"key":"A","text":"Biarkan setiap orang bicara dari sudut pandangnya masing-masing sekaligus"},{"key":"B","text":"Pakai satu sudut pandang pada satu waktu"},{"key":"C","text":"Bahas risiko dengan topi hitam sampai tuntas sebelum yang lain"},{"key":"D","text":"Serahkan keputusan kepada orang yang paling senior"}]$o$, 'B', 'Slide 17'),
  ('post', 15, 'Siklus kelincahan (OODA)', 'Menurut siklus kelincahan, langkah baru sebaiknya dijalankan ...',
   $o$[{"key":"A","text":"Setelah rencananya sempurna"},{"key":"B","text":"Sekaligus dalam skala penuh"},{"key":"C","text":"Dalam skala kecil, lalu hasilnya diamati"},{"key":"D","text":"Hanya setelah semua anggota tim setuju"}]$o$, 'C', 'Slide 19'),
  ('post', 16, 'Stop-Start-Continue', 'Selama perubahan berjalan, seberapa sering daftar Stop-Start-Continue sebaiknya ditinjau ulang bersama tim?',
   $o$[{"key":"A","text":"Sekali saja di awal perubahan"},{"key":"B","text":"Setiap dua minggu"},{"key":"C","text":"Setahun sekali"},{"key":"D","text":"Hanya saat ada keluhan"}]$o$, 'B', 'Slide 22'),
  ('post', 17, 'Tekanan (Yerkes-Dodson)', 'Mana yang termasuk tanda bahwa tekanan yang Anda rasakan sudah berlebihan?',
   $o$[{"key":"A","text":"Menunda keputusan yang biasanya mudah"},{"key":"B","text":"Fokus dan produktif"},{"key":"C","text":"Bersemangat mengejar target"},{"key":"D","text":"Mudah menerima masukan"}]$o$, 'A', 'Slide 24'),
  ('post', 18, 'After Action Review', 'After Action Review setelah proyek meleset dari tenggat sebaiknya dimulai dengan ...',
   $o$[{"key":"A","text":"Mencari siapa yang paling bertanggung jawab"},{"key":"B","text":"Membahas sanksi bagi tim"},{"key":"C","text":"Langsung menyusun target baru"},{"key":"D","text":"Menuliskan target dan asumsi awal"}]$o$, 'D', 'Slide 27'),
  ('post', 19, 'Empat sumber energi', 'Seorang Asisten Manajer merasa pekerjaannya tidak lagi berarti dan hanya rutinitas. Sumber energi yang paling perlu ia isi kembali adalah ...',
   $o$[{"key":"A","text":"Makna"},{"key":"B","text":"Fisik"},{"key":"C","text":"Mental"},{"key":"D","text":"Emosi"}]$o$, 'A', 'Slide 28'),
  ('post', 20, 'Peran AM sebagai agen perubahan', 'Arahan dari kantor pusat masih umum, dan tim bingung apa dampaknya bagi pekerjaan mereka. Peran Asisten Manajer yang paling dibutuhkan saat ini adalah ...',
   $o$[{"key":"A","text":"Mendengarkan"},{"key":"B","text":"Memberi contoh"},{"key":"C","text":"Menerjemahkan"},{"key":"D","text":"Menunggu arahan lanjutan"}]$o$, 'C', 'Slide 30')
) as v(form, no, topic, body, options, correct, slide_ref);
