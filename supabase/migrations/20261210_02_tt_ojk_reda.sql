-- "Adapting to Change" OJK: question 8 (pre and post) follows the deck's REDA technique
-- (Rehat sejenak, Embuskan napas, Deteksi emosi, Ambil respons), which replaces STOP.
update tt.questions q set topic='Teknik REDA',
  body='Kepanjangan teknik REDA untuk mengelola emosi adalah ...',
  options=$o$[{"key":"A","text":"Rehat sejenak, Embuskan napas, Deteksi emosi, Ambil respons"},{"key":"B","text":"Redam, Endapkan, Diamkan, Abaikan"},{"key":"C","text":"Rencanakan, Eksekusi, Diskusikan, Analisis"},{"key":"D","text":"Rehat, Evaluasi, Delegasikan, Abaikan"}]$o$::jsonb,
  correct='A'
from tt.sessions s where q.session_id=s.id and s.slug='adapting-to-change-ojk' and q.form='pre' and q.no=8;
update tt.questions q set topic='Teknik REDA',
  body='Anda kesal karena tenggat tiba-tiba dimajukan. Menurut teknik REDA, langkah pertama yang Anda lakukan adalah ...',
  options=$o$[{"key":"A","text":"Langsung membalas email dengan nada tegas"},{"key":"B","text":"Mengeluh kepada rekan kerja"},{"key":"C","text":"Mengabaikan perasaan itu dan terus bekerja"},{"key":"D","text":"Rehat sejenak dan menahan reaksi pertama"}]$o$::jsonb,
  correct='D'
from tt.sessions s where q.session_id=s.id and s.slug='adapting-to-change-ojk' and q.form='post' and q.no=8;
