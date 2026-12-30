{
const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const HIGH = 9; // oznaka za srednju školu

/* Predmeti: c = boja korica, t = boja slova, h/w = veličina knjige.
   topics: [od razreda, do razreda, gradivo]. Ovdje se mijenja ponuda. */
const subjects = [
  { id: 'hrv', name: 'Hrvatski jezik', c: '#d4202b', h: 268, w: 62, say: 'Č ili ć, ije ili je, i lektira koja se neće sama pročitati.', topics: [
    [1, 1, ['Slova i prvo čitanje', 'Pisanje riječi i kratkih rečenica', 'Prepričavanje priče']],
    [2, 2, ['Čitanje s razumijevanjem', 'Veliko početno slovo', 'Izjavne, upitne i usklične rečenice']],
    [3, 4, ['Imenice, glagoli i pridjevi', 'Č i ć, ije i je', 'Sastavak i lektira']],
    [5, 6, ['Vrste riječi i padeži', 'Glagolska vremena', 'Sastavak i lektira']],
    [7, 8, ['Služba riječi u rečenici', 'Složene rečenice', 'Pravopis, sastavak i lektira']],
    [9, 9, ['Gramatika i pravopis', 'Školski esej', 'Književnost i lektira']]] },
  { id: 'mat', name: 'Matematika', c: '#164f8c', h: 286, w: 70, say: 'Kad se brojevi zapetljaju, raspetljamo ih korak po korak.', topics: [
    [1, 1, ['Brojevi do 20', 'Zbrajanje i oduzimanje', 'Geometrijska tijela i likovi']],
    [2, 2, ['Brojevi do 100', 'Tablica množenja i dijeljenja', 'Zadaci riječima']],
    [3, 3, ['Pisano zbrajanje i oduzimanje', 'Množenje i dijeljenje većih brojeva', 'Mjerne jedinice']],
    [4, 4, ['Brojevi do milijun', 'Pisano množenje i dijeljenje', 'Opseg i površina']],
    [5, 5, ['Razlomci', 'Decimalni brojevi', 'Djeljivost brojeva']],
    [6, 6, ['Računanje s razlomcima', 'Cijeli brojevi', 'Trokut, četverokut i jednadžbe']],
    [7, 7, ['Postotak i proporcionalnost', 'Koordinatni sustav', 'Mnogokuti i kružnica']],
    [8, 8, ['Potencije i korijeni', 'Pitagorin poučak', 'Obujam i oplošje tijela']],
    [9, 9, ['Jednadžbe i nejednadžbe', 'Funkcije', 'Trigonometrija i geometrija']]] },
  { id: 'eng', name: 'Engleski jezik', c: '#ffd93b', t: '#16243f', h: 246, w: 58, say: 'Da ti riječi dođu kad ih trebaš, a ne tek kad dođeš doma.', topics: [
    [1, 4, ['Prve riječi i rečenice', 'Čitanje naglas', 'Pisanje i slušanje']],
    [5, 6, ['Sadašnje i prošlo vrijeme', 'Nepravilni glagoli', 'Čitanje i kratki sastavci']],
    [7, 8, ['Sva glagolska vremena', 'Pogodbene rečenice', 'Pisanje i razgovor']],
    [9, 9, ['Gramatika', 'Esej', 'Čitanje i slušanje s razumijevanjem']]] },
  { id: 'pid', name: 'Priroda i društvo', c: '#3a9c56', h: 256, w: 74, say: 'Sve oko tebe, od godišnjih doba do karte Hrvatske.', topics: [
    [1, 2, ['Godišnja doba i vrijeme', 'Sat i kalendar', 'Obitelj, promet i zdravlje']],
    [3, 4, ['Strane svijeta i karta', 'Zavičaj i Hrvatska', 'Ljudsko tijelo']]] },
  { id: 'pri', name: 'Priroda', c: '#3a9c56', h: 232, w: 64, say: 'Pokusi, staništa i sve što raste, pliva i leti.', topics: [
    [5, 6, ['Tvari i energija', 'Životni uvjeti i staništa', 'Ljudsko tijelo i zdravlje']]] },
  { id: 'bio', name: 'Biologija', c: '#3a9c56', h: 262, w: 60, say: 'Od jedne stanice do cijelog čovjeka.', topics: [
    [7, 7, ['Stanica i građa živih bića', 'Prehrana i disanje', 'Kako organizam radi kao cjelina']],
    [8, 8, ['Razmnožavanje i razvoj', 'Nasljeđivanje', 'Evolucija']]] },
  { id: 'kem', name: 'Kemija', c: '#5bb3de', t: '#16243f', h: 228, w: 56, say: 'Formule su samo još jedna abeceda.', topics: [
    [7, 7, ['Tvari i smjese', 'Građa atoma', 'Periodni sustav i formule']],
    [8, 8, ['Kemijske jednadžbe', 'Kiseline, lužine i soli', 'Ugljikovodici']]] },
  { id: 'fiz', name: 'Fizika', c: '#a9121c', h: 274, w: 58, say: 'Prvo shvatimo zašto, a tek onda računamo.', topics: [
    [7, 7, ['Mjerenje, masa i gustoća', 'Sile', 'Rad, energija i toplina']],
    [8, 8, ['Električna struja', 'Gibanje', 'Valovi i svjetlost']]] },
  { id: 'pov', name: 'Povijest', c: '#e98a3c', t: '#16243f', h: 250, w: 66, say: 'Godine se lakše pamte kad znaš priču iza njih.', topics: [
    [5, 5, ['Prapovijest', 'Stari Egipat', 'Stara Grčka i Rim']],
    [6, 6, ['Srednji vijek', 'Hrvatska u srednjem vijeku', 'Humanizam i renesansa']],
    [7, 7, ['Francuska revolucija', 'Hrvatski narodni preporod', 'Prvi svjetski rat']],
    [8, 8, ['Svijet između dva rata', 'Drugi svjetski rat', 'Domovinski rat']]] },
  { id: 'geo', name: 'Geografija', c: '#2f7fd6', h: 240, w: 62, say: 'Uz nas slijepa karta progleda.', topics: [
    [5, 6, ['Karta i orijentacija', 'Reljef, vode i klima', 'Stanovništvo i gospodarstvo']],
    [7, 8, ['Europa i Europska unija', 'Hrvatska', 'Slijepa karta']]] },
  { id: 'inf', name: 'Informatika', c: '#16243f', h: 234, w: 56, say: 'Računalo radi točno ono što mu kažeš. Naučimo kako mu to reći.', topics: [
    [1, 4, ['Prvi koraci na računalu', 'Sigurnost na internetu', 'Prvi programi s blokovima']],
    [5, 8, ['Programiranje', 'Tablice i prezentacije', 'Binarni brojevi']]] },
  { id: 'teh', name: 'Tehnička kultura', c: '#dff2fc', t: '#164f8c', h: 266, w: 58, say: 'Ravnalo, oštra olovka i malo strpljenja.', topics: [
    [5, 6, ['Tehničko crtanje', 'Mjerila i kotiranje', 'Papir, drvo i drugi materijali']],
    [7, 8, ['Projekcije tijela', 'Strojevi i mehanizmi', 'Električni krug']]] },
];
const topicsFor = (s, g) => s.topics.find(t => g >= t[0] && g <= t[1])?.[2];
const gradeName = g => g === HIGH ? 'Srednja škola' : g + '. razred';
const grades = [1, 2, 3, 4, 5, 6, 7, 8, HIGH];
let grade = 5, subject = 'mat';

$('grades').insertAdjacentHTML('beforeend', grades.map(g =>
  `<label><input type="radio" name="grade" id="g${g}" value="${g}"${g === grade ? ' checked' : ''} aria-label="${gradeName(g)}"><span>${g === HIGH ? 'Srednja škola' : g + '.'}</span></label>`).join(''));
$('shelf').innerHTML = subjects.map(s =>
  `<div class="slot" data-id="${s.id}" style="view-transition-name:b-${s.id};--w:${s.w}px"><button type="button" class="book" style="--c:${s.c};--t:${s.t || '#fff'};--h:${s.h}px"><span>${s.name}</span></button></div>`).join('');
$('f-grade').innerHTML = grades.map(g => `<option>${gradeName(g)}</option>`).join('');
$('f-subj').innerHTML = subjects.map(s => `<option>${s.name}</option>`).join('') + '<option>Drugi predmet</option>';

function draw() {
  if (!topicsFor(subjects.find(s => s.id === subject), grade)) subject = 'mat';
  for (const slot of $('shelf').children) {
    const s = subjects.find(x => x.id === slot.dataset.id);
    slot.hidden = !topicsFor(s, grade);
    slot.firstChild.setAttribute('aria-pressed', s.id === subject);
  }
  const s = subjects.find(x => x.id === subject);
  $('open').style.setProperty('--c', s.id === 'teh' ? '#5da9cf' : s.c);
  $('s-name').textContent = s.name;
  $('s-say').textContent = s.say;
  $('s-head').textContent = (grade === HIGH ? 'U srednjoj školi' : `U ${grade}. razredu`) + ' vježbamo, primjerice';
  $('s-list').innerHTML = topicsFor(s, grade).map(t => `<li>${t}</li>`).join('');
  $('s-note').textContent = grade === HIGH
    ? 'Za srednju školu radimo i neke druge opće predmete. Nazovi i pitaj za svoj.'
    : 'Ne vidiš svoj predmet? Radimo sve predmete osnovne škole, samo pitaj.';
}
function replay(el, name) { el.classList.remove(name); void el.offsetWidth; el.classList.add(name); }
function show(g, s) {
  const moved = g !== grade;
  grade = g; subject = s;
  $('g' + g).checked = true;
  if (moved && document.startViewTransition && !calm.matches) document.startViewTransition(draw).ready.catch(() => {}); else draw();
  replay(document.querySelector('.leaf'), 'flip');
}
$('grades').addEventListener('change', e => show(+e.target.value, subject));
$('shelf').addEventListener('click', e => { const b = e.target.closest('.slot'); if (!b) return; show(grade, b.dataset.id);
  if (innerWidth <= 860) $('open').scrollIntoView({ block: 'center' }); });
$('s-go').addEventListener('click', () => {
  $('f-grade').value = gradeName(grade);
  $('f-subj').value = subjects.find(s => s.id === subject).name;
  save();
});
draw();

/* Predmeti koji iskaču iz knjige: klik samo pokreće animaciju, stranica ostaje gdje jest */
const tricks = { rocket: ['go', 2450], flask: ['pour', 2450], tower: ['wave', 3150], globe: ['spin', 2350], tree: ['fall', 2850], hello: ['hey', 550] }; // klasa, trajanje (ms)
const flips = { letters: 'swap', square: 'flop' }; // ostaju promijenjeni, idući klik ih vraća
const greetings = ['Hello!', 'Hi!', 'Bye!'];
function play(el) {
  const flip = flips[el.id];
  if (flip) {
    if (el.classList.contains(flip)) el.getAnimations({ subtree: true }).filter(a => ['toright', 'toleft', 'flop'].includes(a.animationName)).forEach(a => a.reverse());
    else el.classList.add(flip);
    return;
  }
  const [name, time] = tricks[el.id];
  if (el.classList.contains(name)) return;
  el.classList.add(name);
  setTimeout(() => el.classList.remove(name), time);
  if (el.id === 'hello') { const t = el.querySelector('text'); t.textContent = greetings[(greetings.indexOf(t.textContent) + 1) % greetings.length]; }
}
if (!calm.matches) for (const el of document.querySelectorAll('#scene .pop')) {
  el.setAttribute('role', 'button');
  el.setAttribute('tabindex', '0');
  el.addEventListener('click', () => play(el));
  el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(el); } });
}

/* Kviz */
const quiz = [
  ['Matematika', 'Koliko je 7 · 8?', ['54', '56', '63'], 1, 'Zapamti niz 5, 6, 7, 8: 56\u00a0=\u00a07\u00a0·\u00a08.'],
  ['Hrvatski jezik', 'Kako se piše?', ['uvjek', 'uvijek', 'uviek'], 1, 'Piše se ije, kao u riječima lijep i mlijeko.'],
  ['Priroda', 'Koliko nogu ima pauk?', ['6', '8', '10'], 1, 'Kukci imaju šest nogu, pa pauk nije kukac.'],
  ['Geografija', 'Koja je najviša planina u Hrvatskoj?', ['Medvednica', 'Velebit', 'Dinara'], 2, 'Njezin vrh Sinjal visok je 1831 metar.'],
  ['Fizika', 'Zašto munju vidiš prije nego što čuješ grom?', ['Svjetlost je brža od zvuka', 'Grom nastane kasnije', 'Oči su bliže nebu'], 0, 'Nastanu istodobno, ali svjetlost do tebe stigne gotovo odmah.'],
];
let at = 0, stars = [];
const star = got => `<svg viewBox="0 0 32 32"${got ? ' class="got"' : ''}><path d="M16 3l4 8.500 9.200 1.200-6.800 6.400 1.700 9.200L16 23.800 7.900 28.300l1.700-9.200-6.800-6.400L12 11.500z"/></svg>`;
function drawStars() {
  $('stars').innerHTML = quiz.map((_, i) => star(stars[i])).join('');
  $('stars').setAttribute('aria-label', 'Zvjezdice: ' + stars.filter(Boolean).length + ' od ' + quiz.length);
}
function ask() {
  const [sub, text, opts] = quiz[at];
  $('q-sub').textContent = `${sub}, pitanje ${at + 1} od ${quiz.length}`;
  $('q-text').textContent = text;
  $('q-opts').innerHTML = opts.map((o, i) => `<button type="button" data-i="${i}">${o}</button>`).join('');
  $('q-why').textContent = '';
  $('q-next').hidden = true;
}
$('q-opts').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b || b.disabled) return;
  const right = quiz[at][3], ok = +b.dataset.i === right, all = $('q-opts').children;
  for (const x of all) x.disabled = true;
  all[right].classList.add('yes');
  if (!ok) b.classList.add('no');
  stars[at] = ok;
  if (ok) { $('stars').children[at].outerHTML = star(true); $('stars').setAttribute('aria-label', 'Zvjezdice: ' + stars.filter(Boolean).length + ' od ' + quiz.length); }
  $('q-why').textContent = (ok ? 'Točno! ' : 'Nije to. ') + quiz[at][4];
  $('q-next').textContent = at + 1 < quiz.length ? 'Sljedeće pitanje' : 'Pogledaj rezultat';
  $('q-next').hidden = false;
  $('q-next').focus({ preventScroll: true });
});
$('q-next').addEventListener('click', () => {
  at++;
  if (at > quiz.length) { at = 0; stars = []; drawStars(); }
  if (at < quiz.length) ask();
  else {
    const n = stars.filter(Boolean).length;
    $('q-sub').textContent = 'Gotovo';
    $('q-text').textContent = n === quiz.length ? 'Svih pet! Mozak je zagrijan.' : `Zvjezdice: ${n} od ${quiz.length}`;
    $('q-opts').innerHTML = '';
    $('q-why').textContent = n === quiz.length ? 'Pokaži roditeljima, zaslužuješ pohvalu.' : 'Probaj još jednom. A ako ti neki predmet stalno bježi, javi nam se.';
    $('q-next').textContent = 'Igraj ponovno';
  }
  replay($('card'), 'flip');
});
drawStars(); ask();

/* Upit: stranica ga ne šalje, nego ga otvara u programu za e-mail */
const fields = ['f-name', 'f-grade', 'f-subj', 'f-msg'];
function save() { try { sessionStorage.setItem('poruka', JSON.stringify(fields.map(f => $(f).value))); } catch {} }
$('f-grade').value = gradeName(grade); $('f-subj').value = 'Matematika';
try { JSON.parse(sessionStorage.getItem('poruka'))?.forEach((v, i) => { $(fields[i]).value = v; }); } catch {}
$('form').addEventListener('input', save);
function letter() {
  const [name, g, s, msg] = fields.map(f => $(f).value.trim());
  return { subject: `Upit za instrukcije: ${s}, ${g}`, body: ['Dobar dan,', `zanimaju me instrukcije. Predmet: ${s}. Razred: ${g}.`, msg, name && 'Lijep pozdrav,\n' + name].filter(Boolean).join('\n\n') };
}
$('form').addEventListener('submit', e => {
  e.preventDefault();
  const m = letter();
  $('f-out').textContent = 'Ako se e-mail nije otvorio, kopirajte upit i pošaljite ga na ivica1611@gmail.com.';
  location.href = `mailto:ivica1611@gmail.com?subject=${encodeURIComponent(m.subject)}&body=${encodeURIComponent(m.body)}`;
});
$('f-copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(letter().body); $('f-out').textContent = 'Upit je kopiran. Zalijepite ga u e-mail ili SMS.'; }
  catch { $('f-out').textContent = 'Kopiranje nije uspjelo. Pišite nam izravno na ivica1611@gmail.com.'; }
});

/* Izbornik, olovka koja crta crtu i ulazak sekcija */
const menu = open => { $('links').classList.toggle('show', open); $('menu').setAttribute('aria-expanded', open); };
$('menu').addEventListener('click', () => menu($('menu').getAttribute('aria-expanded') !== 'true'));
$('links').addEventListener('click', () => menu(false));
addEventListener('keydown', e => e.key === 'Escape' && menu(false));
const track = () => {
  const d = document.documentElement;
  const p = Math.min(1, scrollY / Math.max(1, d.scrollHeight - innerHeight));
  $('nav').style.setProperty('--p', p);
  $('nav').style.setProperty('--x', p * (d.clientWidth - 44) + 'px');
  /* Koliko je podnožja otkriveno: 0 = skriveno, 1 = cijelo */
  const foot = $('dno'), room = Math.min(foot.offsetHeight, innerHeight - 88);
  const seen = Math.max(0, Math.min(1, (innerHeight - $('vrh').getBoundingClientRect().bottom) / room));
  foot.style.setProperty('--r', seen.toFixed(3));
  if (seen > .93) foot.classList.add('hop'); else if (seen < .5) foot.classList.remove('hop');
};
addEventListener('scroll', track, { passive: true }); addEventListener('resize', track); track();

const footRO = new ResizeObserver(() => { $('dno').style.setProperty('--fh', $('dno').offsetHeight + 'px'); track(); });
footRO.observe($('dno'));

const risers = document.querySelectorAll('.lib,.spread,#card,#form');
const riseIO = new IntersectionObserver(list => list.forEach(x => {
  if (!x.isIntersecting) return;
  x.target.classList.remove('pre'); x.target.classList.add('in'); riseIO.unobserve(x.target);
}), { rootMargin: '0px 0px -12% 0px' });
risers.forEach((el, i) => {
  if (el.getBoundingClientRect().top < innerHeight) return;
  el.style.setProperty('--tilt', (i % 2 ? -1.5 : 1.5) + 'deg');
  el.classList.add('pre'); void el.offsetWidth; el.classList.add('rise'); riseIO.observe(el);
});
const spyIO = new IntersectionObserver(list => list.forEach(x => {
  document.querySelector(`#links a[href="#${x.target.id}"]`).classList.toggle('on', x.isIntersecting);
}), { rootMargin: '-45% 0px -50% 0px' });
for (const id of ['predmeti', 'kako', 'kviz', 'kontakt']) spyIO.observe($(id));
}
