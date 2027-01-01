import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const routes = [
  '/',
  '/experience/',
  '/about/',
  '/engineering/',
  '/engineering/voice-input/',
  '/engineering/streaming-chat/',
  '/contact/',
  '/resume/',
  '/work/',
  '/work/chairside/',
  '/work/kiosk/',
  '/work/elva/',
  '/work/drh/',
  '/work/tsuishin/',
  '/work/ui-kit/',
  '/work/manabi/',
];
const read = (path) => readFileSync('dist' + path, 'utf8');
const sitemap = read('/sitemap-0.xml');
for (const route of routes) {
  test(route, () => {
    const html = read(route + 'index.html');
    const url = 'https://sajad-ahmadi-s.github.io' + route;
    assert.ok(sitemap.includes('<loc>' + url + '</loc>'));
    assert.ok(html.includes('rel="canonical" href="' + url + '"'));
    assert.match(html, /<meta name="description" content="[^"]+"/);
    assert.equal(html.match(/<h1\b/g)?.length, 1);
    for (const [, href] of html.matchAll(/<a\b[^>]* href="(\/[^"]*)"/g)) {
      if (href.startsWith('/apps/') || href.endsWith('.pdf')) {
        assert.ok(readFileSync('dist' + href).length > 0);
      } else {
        assert.ok(routes.includes(href), 'Missing page ' + href);
      }
    }
  });
}
test('shared content and field notes', () => {
  for (const path of ['/resume/', '/experience/']) {
    assert.equal(read(path + 'index.html').match(/<article\b/g)?.length, 4);
  }
  assert.equal(read('/engineering/index.html').match(/<details\b/g)?.length, 3);
  for (const name of ['Elva Chairside', 'Elva', 'Dr. H']) {
    for (const path of ['/', '/work/', '/resume/'])
      assert.ok(read(path + 'index.html').includes(name));
  }
});

test('project cards follow the section heading level', () => {
  for (const [route, level] of [
    ['/', 3],
    ['/work/', 2],
  ]) {
    const cards =
      read(route + 'index.html').match(/<a class="card".*?<\/a>/gs) ?? [];
    assert.equal(cards.length, route === '/work/' ? 6 : 3);
    assert.ok(cards.some((card) => card.includes('href="/work/elva/"')));
    assert.ok(!cards.some((card) => card.includes('/work/kiosk/')));
    for (const card of cards.slice(0, 3))
      assert.ok(card.includes('<h' + level + ' '));
    for (const card of cards.slice(3)) assert.ok(card.includes('<h3 '));
  }
});

test('case studies link to their official stores and full-size screenshots', () => {
  for (const [id, store, images] of [
    ['chairside', 'apps.apple.com', ['chairside.jpg']],
    ['elva', 'apps.apple.com', ['elva-ai.jpg', 'elva-messages.jpg']],
    ['kiosk', 'apps.apple.com', ['kiosk.jpg']],
    ['drh', 'play.google.com', ['drh-glucose.png', 'drh-meals.png']],
  ]) {
    const page = read('/work/' + id + '/index.html');
    assert.ok(page.includes('href="https://' + store + '/'));
    for (const file of images)
      assert.ok(page.includes('href="/apps/' + file + '"'));
  }
});

test('recruiters can open the HTML résumé or download the PDF', () => {
  const pdf = '/Sajad_Ahmadi_Resume.pdf';
  assert.equal(read(pdf).slice(0, 5), '%PDF-');
  for (const route of ['/', '/experience/', '/resume/']) {
    const html = read(route + 'index.html');
    assert.match(html, /<header\b[^>]*>.*href="\/resume\/".*<\/header>/s);
    assert.match(
      html,
      /<a\b[^>]*href="\/Sajad_Ahmadi_Resume\.pdf"[^>]*download/,
    );
  }
});

test('contact options are email and GitHub only', () => {
  for (const route of routes) {
    assert.doesNotMatch(read(route + 'index.html'), /linkedin/i);
  }
  for (const route of ['/about/', '/contact/']) {
    const main = read(route + 'index.html')
      .split('<main')[1]
      .split('</main>')[0];
    assert.ok(main.includes('href="mailto:sajad.ahmadi.dev@gmail.com"'));
    assert.ok(main.includes('href="https://github.com/sajad-ahmadi-s"'));
  }
});

test('each case study identifies the role, work, and engineering decision', () => {
  for (const route of routes.filter(
    (path) => path.startsWith('/work/') && path !== '/work/',
  )) {
    const html = read(route + 'index.html');
    assert.match(
      html,
      route === '/work/tsuishin/'
        ? /<dd[^>]*>Personal project · iOS and Android<\/dd>/
        : route === '/work/manabi/'
          ? /<dd[^>]*>Personal project · iOS, Android and Web<\/dd>/
        : route === '/work/ui-kit/'
          ? /<dd[^>]*>Personal project · Flutter package<\/dd>/
          : /<dd[^>]*>Lead Developer · (Elva AI|Arsam Vandad)<\/dd>/,
    );
    assert.match(html, /<h2[^>]*>The challenge<\/h2>/);
    assert.match(html, /<h2[^>]*>My contribution<\/h2>/);
    assert.match(html, /<h2[^>]*>Engineering perspective<\/h2>/);
    assert.ok((html.match(/<li\b/g) ?? []).length >= 2);
  }
});

test('project cards show the stack and both phone screenshots', () => {
  for (const path of ['/', '/work/']) {
    const html = read(path + 'index.html');
    for (const file of [
      'elva-ai.jpg',
      'elva-messages.jpg',
      'drh-glucose.png',
      'drh-meals.png',
    ])
      assert.ok(
        html.includes('src="/previews/' + file.split('.')[0] + '.webp"'),
      );
    assert.equal(html.match(/class="tech"/g)?.length, 3);
  }
});
test('all secondary releases have entries and Kiosk stays accessible', () => {
  const html = read('/work/index.html');
  for (const name of [
    'Astromind',
    'Adonis',
    'Adonis Pro',
    'Vibes',
    'Irandokht',
    'WanderLuv',
  ])
    assert.ok(html.includes('>' + name + '</h3>'));
  assert.ok(html.includes('href="/work/kiosk/"'));
});

test('engineering index and articles link to each other', () => {
  const index = read('/engineering/index.html');
  const pages = ['/engineering/voice-input/', '/engineering/streaming-chat/'];
  for (const [i, path] of pages.entries()) {
    const page = read(path + 'index.html');
    assert.ok(index.includes('href="' + path + '"'));
    assert.ok(page.includes('href="' + pages[1 - i] + '"'));
    assert.ok(page.includes('href="/engineering/"'));
    assert.match(page, /<figcaption\b/);
    assert.match(page, /<ol\b/);
  }
});

test('sharing metadata identifies Sajad and credits article authorship', () => {
  const card = readFileSync('dist/social.png');
  assert.deepEqual([card.readUInt32BE(16), card.readUInt32BE(20)], [1200, 630]);
  for (const path of routes) {
    const html = read(path + 'index.html');
    assert.ok(
      html.includes(
        'property="og:image" content="https://sajad-ahmadi-s.github.io/social.png"',
      ),
    );
    assert.ok(
      html.includes('name="twitter:card" content="summary_large_image"'),
    );
    const data = JSON.parse(
      html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1],
    );
    const article =
      path.startsWith('/engineering/') && path !== '/engineering/';
    assert.equal(data['@type'], article ? 'TechArticle' : 'Person');
    const person = article ? data.author : data;
    assert.equal(person.name, 'Sajad Ahmadi');
    assert.equal(person.jobTitle, 'Senior Mobile Engineer');
    assert.deepEqual(person.sameAs, ['https://github.com/sajad-ahmadi-s']);
  }
});

test('404 page offers recovery links and stays outside the sitemap', () => {
  const html = read('/404.html');
  assert.ok(html.includes('name="robots" content="noindex"'));
  assert.ok(html.includes('href="/work/"') && html.includes('href="/"'));
  assert.ok(!sitemap.includes('/404'));
});
test('inline portfolio images use generated WebP files', () => {
  const files = new Set();
  for (const path of routes) {
    for (const [, src] of read(path + 'index.html').matchAll(
      /<img\b[^>]*src="([^"]+)"/g,
    )) {
      assert.match(src, /^\/(previews|apps)\/.+\.webp$/);
      assert.equal(readFileSync('dist' + src).toString('ascii', 8, 12), 'WEBP');
      files.add(src);
    }
  }
  assert.equal(files.size, 32);
  assert.ok(
    read('/index.html').includes(
      'download="Sajad-Ahmadi-Senior-Mobile-Engineer-Resume.pdf"',
    ),
  );
  assert.deepEqual(
    readFileSync('dist/Sajad_Ahmadi_Resume.pdf'),
    readFileSync('public/Sajad_Ahmadi_Resume.pdf'),
  );
});

test('homepage and case studies lead to the related engineering articles', () => {
  for (const [project, slug] of [
    ['chairside', 'voice-input'],
    ['elva', 'streaming-chat'],
  ]) {
    const article = '/engineering/' + slug + '/';
    const work = '/work/' + project + '/';
    for (const path of ['/', work])
      assert.ok(read(path + 'index.html').includes('href="' + article + '"'));
    assert.ok(read(article + 'index.html').includes('href="' + work + '"'));
  }
});
test('published qualifications and employment dates match across pages', () => {
  for (const path of ['about', 'resume']) {
    const html = read('/' + path + '/index.html');
    assert.match(html, /English \(professional working proficiency\)/);
    assert.match(html, /Japanese \(studying toward JLPT N4\)/);
  }
  for (const path of ['experience', 'resume'])
    assert.match(
      read('/' + path + '/index.html'),
      /March to August 2022 with both companies/,
    );
  const resume = read('/resume/index.html');
  assert.ok(resume.includes('href="https://sajad-ahmadi-s.github.io/"'));
  assert.match(
    resume,
    /Open to remote work and relocation with visa sponsorship/,
  );
});

test('personal projects have distinct artwork, navigation and source links', () => {
  const work = read('/work/index.html');
  const page = read('/work/tsuishin/index.html');
  const source = 'https://github.com/sajad-ahmadi-s/tsuishin';
  for (const html of [work, page]) {
    assert.ok(html.includes('Tsuishin (追伸)'));
    assert.ok(html.includes('iPhone simulator · Fictional demo data'));
    assert.doesNotMatch(html, /concept mockups/i);
    for (const screen of ['dark', 'thread'])
      assert.ok(html.includes('src="/apps/tsuishin-' + screen + '.webp"'));
  }
  assert.ok(work.includes('src="/apps/ui-kit-gallery.webp"'));
  assert.ok(work.includes('href="/work/tsuishin/"'));
  assert.ok(page.includes('href="' + source + '"'));
  assert.ok(page.includes('href="' + source + '#try-the-demo"'));
  assert.match(page, /Production deployment is pending/);
  assert.match(page, /pro_image_editor/);
  assert.doesNotMatch(
    page,
    /App Store|Google Play|apps\.apple\.com|play\.google\.com|cafebazaar\.ir|src="\/(?:apps|previews)\/(?!tsuishin-)/,
  );
  assert.ok(read('/work/kiosk/index.html').includes('href="/work/tsuishin/"'));
  assert.ok(page.includes('href="/work/ui-kit/"'));
  const kit = read('/work/ui-kit/index.html');
  assert.ok(kit.includes('href="/work/manabi/"'));
  assert.ok(work.includes('href="/work/ui-kit/"'));
  for (const html of [kit, page])
    assert.ok(html.includes('href="https://github.com/sajad-ahmadi-s/ui_kit"'));
  assert.doesNotMatch(kit, /App Store|Google Play|src="\/apps\/(?!ui-kit-)/);
  for (const path of ['/', '/resume/', '/experience/'])
    assert.doesNotMatch(read(path + 'index.html'), /Tsuishin/);
});

test('project galleries have distinct full-size links and labeled screenshots', () => {
  for (const [id, count] of [
    ['tsuishin', 8],
    ['ui-kit', 6],
    ['manabi', 6],
  ]) {
    const html = read('/work/' + id + '/index.html');
    const track = html.split('class="track"')[1].split('<dialog')[0];
    const links = Array.from(
      track.matchAll(/href="([^"]+)"/g),
      (match) => match[1],
    );
    assert.equal(new Set(links).size, count);
    for (const href of links) {
      assert.ok(href.startsWith('/apps/' + id + '-'));
      assert.ok(track.includes('src="' + href + '"'));
    }
    assert.equal(track.match(/alt="[^"]+"/g)?.length, count);
  }
});


test('Manabi showcases the app, backend and local demo', () => {
  const page = read('/work/manabi/index.html');
  assert.ok(read('/work/index.html').includes('href="/work/manabi/"'));
  assert.ok(page.includes('https://github.com/sajad-ahmadi-s/manabi-backend'));
  assert.ok(page.includes('https://github.com/sajad-ahmadi-s/manabi/blob/main/DEMO.md'));
  assert.match(page, /simulated/);
  assert.match(page, /Production deployment is pending/);
  assert.doesNotMatch(page, /App Store|Google Play/);
});
