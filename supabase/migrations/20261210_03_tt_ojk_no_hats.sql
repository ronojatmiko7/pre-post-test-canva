-- "Adapting to Change" OJK: Six Thinking Hats removed from the session. Question 14 now tests the circle of
-- influence; slide references after slide 17 shift down by one because that slide left the deck.
update tt.questions q set slide_ref = 'Slide ' || ((substring(q.slide_ref from '\d+'))::int - 1)
from tt.sessions s where q.session_id=s.id and s.slug='adapting-to-change-ojk'
  and q.slide_ref ~ '^Slide \d+$' and (substring(q.slide_ref from '\d+'))::int > 17;
update tt.questions q set topic='Lingkar pengaruh',
  body='Memberi masukan kepada atasan tentang kesiapan tim sebelum sistem baru diluncurkan termasuk lingkar ...',
  options=$o$[{"key":"A","text":"Kendali"},{"key":"B","text":"Perhatian"},{"key":"C","text":"Pengaruh"},{"key":"D","text":"Di luar ketiga lingkar"}]$o$::jsonb,
  correct='C', slide_ref='Slide 15'
from tt.sessions s where q.session_id=s.id and s.slug='adapting-to-change-ojk' and q.form='pre' and q.no=14;
update tt.questions q set topic='Lingkar pengaruh',
  body='Kekhawatiran Anda tentang jadwal penerapan sistem baru termasuk lingkar Pengaruh. Langkah yang paling tepat adalah ...',
  options=$o$[{"key":"A","text":"Menunggu sampai keputusannya berubah dengan sendirinya"},{"key":"B","text":"Menyampaikan masukan yang konkret kepada pihak yang memutuskan"},{"key":"C","text":"Mengabaikannya karena berada di luar kendali Anda"},{"key":"D","text":"Mengeluhkan keputusan itu kepada rekan kerja"}]$o$::jsonb,
  correct='B', slide_ref='Slide 15'
from tt.sessions s where q.session_id=s.id and s.slug='adapting-to-change-ojk' and q.form='post' and q.no=14;
