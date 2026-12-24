const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const data = async name => (await fetch('data/' + name + '.json')).json();
const svg = name => '<svg aria-hidden="true"><use href="icons.svg#' + name + '"/></svg>';
const money = number => number.toLocaleString('en-IN');
const media = data('media');
const digits = s => s.replace(/[૦-૯]/g, n => n.charCodeAt(0) - 0xAE6);
let gu = false, stores = [], page = 0;
const say = (en, local) => gu ? local : en;
const cityNames = { Ahmedabad:'અમદાવાદ', Amreli:'અમરેલી', Bhavnagar:'ભાવનગર', Deesa:'ડીસા', Gandhinagar:'ગાંધીનગર', Lunawada:'લુણાવાડા', Patan:'પાટણ', Petlad:'પેટલાદ', Savarkundla:'સાવરકુંડલા', Surat:'સુરત', Talaja:'તળાજા', Vyara:'વ્યારા' };

// Navigation and language
const menu = $('#menu'), nav = $('nav');
function toggle(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.onclick = () => toggle(!nav.classList.contains('open'));
document.addEventListener('click', e => { if (!menu.contains(e.target)) toggle(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { toggle(false); menu.focus(); }
});
const links = all('nav a:not(.mobileJoin)');
function highlight() {
  const current = links.filter(a => $(a.hash).getBoundingClientRect().top <= 130).pop();
  const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
  const active = bottom ? links.at(-1) : current;
  if (active?.hasAttribute('aria-current')) return;
  nav.querySelector('[aria-current]')?.removeAttribute('aria-current');
  active?.setAttribute('aria-current', 'location');
}
addEventListener('scroll', highlight, {passive:true});
$('#language').onclick = () => {
  gu = !gu;
  document.documentElement.lang = say('en','gu');
  for (const el of all('[data-gu]')) {
    el.dataset.en ??= el.innerHTML;
    el.innerHTML = say(el.dataset.en, el.dataset.gu);
  }
  $('#language span').lang = say('gu','en');
  $('#query').placeholder = say('Search by name, area or PIN code','નામ, વિસ્તાર કે પિન કોડથી શોધો');
  calculate(); renderShops(); highlight();
};

// One free coupon for every complete ₹10,000
const amount = $('#amount');
function calculate() {
  const input = digits(amount.value.trim());
  const value = Number(input.replace(/[₹,\s]/g,''));
  const count = Math.floor(value / 10000);
  for (const b of all('.amounts button')) b.setAttribute('aria-pressed', b.textContent === '₹' + money(value));
  $('#count').textContent = /^[₹\d,\s]*$/.test(input)
    ? say(money(count) + ' free Lucky Coupon' + (count === 1 ? '' : 's'), money(count) + ' લકી કૂપન મફત')
    : say('Enter a whole rupee amount', 'રકમ પૂરા રૂપિયામાં લખો');
}
amount.oninput = calculate;
calculate();
all('.amounts button').forEach(b => b.onclick = () => { amount.value = b.textContent.slice(1); calculate(); });

// Swipe or use the arrows to browse the prize catalogue
const strip = $('#prizeList');
media.then(({prizes}) => {
  prizes.forEach(({name, edition, src}, i) => {
    const tag = i === 0 ? `<span class="ribbon" data-en="Bumper Prize" data-gu="બમ્પર ઇનામ">${say('Bumper Prize','બમ્પર ઇનામ')}</span>` : '';
    strip.insertAdjacentHTML('beforeend', `<article class="prize">${tag}<img src="${src}" alt="" loading="lazy"><h3>${name}</h3><small>${edition}</small></article>`);
  });
});
function arrows(parent, change) {
  $(parent + ' .back').onclick = () => change(-1);
  $(parent + ' .forward').onclick = () => change(1);
}
arrows('.slider', step => {
  const max = strip.scrollWidth - strip.clientWidth;
  if (strip.children.length < 2) return;
  const advance = strip.children[1].offsetLeft - strip.children[0].offsetLeft;
  const left = step > 0 && strip.scrollLeft >= max - 2 ? 0 : step < 0 && strip.scrollLeft <= 2 ? max : strip.scrollLeft + step * advance;
  strip.scrollTo({left, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
});

// Render one page of matches. All searches run in the visitor's browser.
const city = $('#city'), query = $('#query'), size = 6;
const esc = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function renderShops() {
  const words = digits(query.value).toLowerCase().trim().split(/\s+/);
  const matches = stores.filter(s => (!city.value || city.value === s.city) && words.every(w => s.search.includes(w)));
  const start = page * size, pages = Math.ceil(matches.length / size);
  $('#reset').hidden = !city.value && !query.value;
  $('#status').textContent = matches.length
    ? say(`${matches.length} member jeweller${matches.length===1?'':'s'}`, `${matches.length} સભ્ય જ્વેલર્સ`)
    : say('No matches. Try another area or select all cities.', 'બીજો વિસ્તાર શોધો અથવા તમામ શહેરો પસંદ કરો.');
  $('#shops').innerHTML = matches.slice(start, start + size).map(({name,city,phone,address}) => {
    const map = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(name + ', ' + address);
    const directions = address ? `<a href="${map}" target="_blank" rel="noopener">${say('Directions','દિશા જુઓ')}${svg('open')}</a>` : '';
    return `<article><small>${svg('pin')}${say(city,cityNames[city])}</small><h3>${esc(name)}</h3>
      <p>${esc(address) || say('Call for the showroom address.', 'સરનામા માટે ફોન કરો.')}</p>
      <div class="actions"><a href="tel:+91${phone}">${svg('phone')}${phone}</a>${directions}</div></article>`;
  }).join('');
  $('#jewellers .pager').hidden = pages < 2;
  $('#jewellers .back').disabled = page === 0;
  $('#jewellers .forward').disabled = page + 1 >= pages;
  $('#page').textContent = (page + 1) + ' / ' + pages;
}
data('jewellers').then(rows => {
  stores = rows.map(s => ({...s, search:[s.name,s.city,cityNames[s.city],s.address,s.phone].join(' ').toLowerCase()}));
  for (const name of Object.keys(cityNames)) {
    const option = new Option(say(name, cityNames[name]), name);
    option.dataset.en = name;
    option.dataset.gu = cityNames[name];
    city.add(option);
  }
  query.oninput = city.onchange = () => { page = 0; renderShops(); };
  $('#reset').onclick = () => {
    query.value = city.value = '';
    page = 0;
    renderShops();
    query.focus({preventScroll:true});
  };
  renderShops();
}).catch(() => { $('#status').innerHTML = '<a class="link" href="https://www.headway.guru/members-2026">Open the member directory ↗</a>'; });
arrows('#jewellers', step => { page += step; renderShops(); $('#jewellers').scrollIntoView(); });

// Load just the requested photo, brochure page or video.
const gallery = $('#gallery'), viewer = $('#viewer');
let items, index, video;
function slide(step) {
  index = (index + step + items.length) % items.length;
  const src = items[index];
  const title = $('#albumTitle').textContent + ' ' + (index + 1);
  viewer.innerHTML = video
    ? `<iframe src="https://www.youtube-nocookie.com/embed/${src}" title="${title}" allowfullscreen></iframe><a href="https://youtu.be/${src}" target="_blank" rel="noopener">YouTube ↗</a>`
    : `<a href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="${title}"></a>`;
  $('#slide').textContent = (index + 1) + ' / ' + items.length;
}
all('[data-album]').forEach(button => button.onclick = async () => {
  const key = button.dataset.album;
  items = (await media)[key]; index = 0;
  video = ['draw','videos'].includes(key);
  $('#notice').hidden = !['surat','gujarat'].includes(key);
  $('#albumTitle').textContent = button.textContent;
  slide(0); gallery.showModal();
});
arrows('#gallery', slide);
gallery.onkeydown = e => { if (['ArrowLeft','ArrowRight'].includes(e.key)) slide(e.key === 'ArrowLeft' ? -1 : 1); };
$('#close').onclick = () => gallery.close();
gallery.onclose = () => viewer.replaceChildren();

$('#share').onclick = async () => {
  const url = location.href.split("#")[0];
  try {
    if (navigator.share) return await navigator.share({title:document.title,url});
    await navigator.clipboard.writeText(url);
    $('#share').textContent = say('Link copied','લિંક કૉપી થઈ');
    setTimeout(() => $('#share').textContent = say('Share this page','પેજ શેર કરો'), 2200);
  } catch(e) {
    if (e.name !== 'AbortError') prompt(say('Copy this link','લિંક કૉપી કરો'), url);
  }
};
