import { course, featured, midterm, earlier, finalProject } from './data.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const mb = (kb) => (kb >= 1000 ? (kb / 1024).toFixed(1).replace('.', ',') + ' MB' : kb + ' KB');

const allDocs = new Map();
allDocs.set(featured.id, { ...featured, kicker: 'Module 9 · Sản phẩm chấm điểm' });
midterm.forEach((m) => allDocs.set(m.id, { ...m, kicker: `Module ${m.no} · ${m.skill}` }));
earlier.forEach((m) => allDocs.set(m.id, { ...m, kicker: `Module ${m.no} · ${m.kind}` }));
const fileName = (d) => `Nhom1_FLF3001-2_${d.id.replace(/-/g, '_')}.pdf`;

const icon = {
  arrow: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  back: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  read: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5C6.5 4.5 9.5 4.5 12 6c2.5-1.5 5.5-1.5 8-.5v13c-2.5-1-5.5-1-8 .5-2.5-1.5-5.5-1.5-8-.5z"/><path d="M12 6v13"/></svg>',
  down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 19h14"/></svg>',
  play: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20"/><path d="M20 16l12 8-12 8z"/></svg>',
};

/* ------------------------------------------------------------ views */

function homeView() {
  const titles = {
    1: 'Tổng quan về AI trong giáo dục ngoại ngữ',
    2: 'Giáo dục ngoại ngữ lấy con người làm trung tâm',
    3: 'Đạo đức và trách nhiệm khi dùng AI',
    4: 'Kỹ thuật tạo prompt hiệu quả',
  };
  midterm.forEach((m) => (titles[m.no] = m.skill));
  titles[9] = 'Kỹ năng nói · sản phẩm chấm điểm';
  const x = (i) => 3 + (i - 1) * (81 / 8);
  const nodes = Array.from({ length: 9 }, (_, k) => {
    const i = k + 1;
    const cls = i === 9 ? 'star' : i >= 5 ? 'mid' : '';
    const href = i === 9 ? '#/giua-ky' : i >= 5 ? `#/giua-ky/module-${i}` : '#/giua-ky?mo=truoc';
    return `<a class="node ${cls}" href="${href}" style="left:${x(i)}%;animation-delay:${0.25 + k * 0.09}s">
      <span class="tip">Module ${i}: ${esc(titles[i])}</span><span class="dot"></span><span class="lbl">M${i}</span></a>`;
  }).join('');
  const fx = 96;
  return `
  <section class="home view"><div class="wrap">
    <p class="eyebrow rise">Học phần</p>
    <h1 class="rise" style="animation-delay:.05s">Ứng dụng công nghệ <span class="hl">trí tuệ nhân tạo</span> trong <span class="nw">dạy-học</span> ngoại ngữ</h1>
    <div class="meta-line rise" style="animation-delay:.12s">
      <span class="big"><span>Lớp</span>${esc(course.classCode)}</span>
      <span class="big">${esc(course.group)}</span>
      <span class="small">Giảng viên: ${esc(course.lecturer)}</span>
    </div>

    <div class="journey" aria-label="Tiến trình học phần">
      <div class="journey-head rise" style="animation-delay:.2s"><p>Hành trình 9 module của nhóm</p><p>Rê chuột vào từng điểm để xem tên module</p></div>
      <div class="track">
        <svg viewBox="0 0 1000 112" preserveAspectRatio="none" aria-hidden="true">
          <path class="track-line" d="M30 47 H840"/>
          <path class="track-line amber" d="M435 47 H840"/>
          <path class="track-line dash" d="M840 47 H970" stroke="#A9701A"/>
        </svg>
        <div class="bracket" style="left:${x(5) - 3}%;width:${x(9) - x(5) + 6}%"><span>Giữa kỳ</span></div>
        <div class="bracket final" style="left:${fx - 4.5}%;width:7%"><span>Cuối khóa</span></div>
        ${nodes}
        <a class="node final" href="#/cuoi-ky" style="left:${fx}%;animation-delay:1.2s"><span class="tip">Dự án cuối khóa: báo cáo và web sản phẩm</span><span class="dot"></span><span class="lbl">Dự án</span></a>
      </div>
    </div>

    <div class="doors">
      <a class="door primary rise" href="#/giua-ky" style="animation-delay:.35s">
        <div>
          <div class="k">Bài tập Giữa kỳ</div>
          <h2>Module 5 đến Module 9</h2>
          <p>Năm bài nộp theo tiến độ. Module 9 (kỹ năng nói) là sản phẩm nhóm chọn để chấm điểm, gồm báo cáo PDF và video.</p>
        </div>
        <span class="go"><i>${icon.arrow}</i>Xem bài làm</span>
        <div class="stack" aria-hidden="true">
          <img src="thumbs/module-7.webp" alt="" loading="lazy"><img src="thumbs/module-8.webp" alt="" loading="lazy"><img src="thumbs/module-9.webp" alt="">
        </div>
      </a>
      <a class="door rise" href="#/cuoi-ky" style="animation-delay:.45s">
        <div>
          <div class="k">Dự án Cuối khóa</div>
          <h2>Báo cáo và web sản phẩm</h2>
          <p>Báo cáo dự án dạng PDF, dẫn tới web sản phẩm của nhóm.</p>
          ${finalProject.report || finalProject.web ? '' : '<span class="soon">Đang hoàn thiện</span>'}
        </div>
        <span class="go"><i>${icon.arrow}</i>Xem dự án</span>
      </a>
    </div>

    <div class="team rise" style="animation-delay:.55s">
      <h3>Thành viên</h3>
      <ul>${course.members.map((m) => `<li>${esc(m.name)}<small>${esc(m.id)} · ${esc(m.role)}</small></li>`).join('')}</ul>
    </div>
  </div></section>`;
}

function midtermView(query) {
  const f = featured;
  const strip = [...midterm, f].sort((a, b) => a.no - b.no)
    .map((m) => `<a href="${m.no === 9 ? '#feat' : `#/giua-ky/${m.id}`}" class="${m.no === 9 ? 'on' : ''}" ${m.no === 9 ? 'data-scroll="feat"' : `data-open="${m.id}"`}><b>${m.no}</b>${m.no === 9 ? 'Kỹ năng nói (chấm điểm)' : esc(m.skill)}</a>`).join('');

  const video = f.video && f.video.embed
    ? `<div class="video"><iframe src="${esc(f.video.embed)}" title="Video sản phẩm Module 9" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div>`
    : `<div class="video empty"><div>${icon.play}Video sản phẩm Module 9 đang được cập nhật.</div></div>`;
  const videoLink = f.video && f.video.link ? `<p class="video-link"><a href="${esc(f.video.link)}" target="_blank" rel="noopener">Mở video trong tab mới</a></p>` : '';

  return `
  <section class="view"><div class="wrap">
    <header class="page-head">
      <a class="crumb" href="#/">${icon.back} Trang chính</a>
      <h1>Bài tập Giữa kỳ</h1>
      <p class="lead">Năm bài nộp từ Module 5 đến Module 9. Nhóm chọn <strong style="font-weight:400">Module 9</strong> làm sản phẩm để chấm điểm; Module 5 đến 8 được đính kèm để kiểm đếm số lượng bài.</p>
      <nav class="count-strip" aria-label="Các module giữa kỳ">${strip}</nav>
    </header>

    <article class="featured" id="feat" aria-labelledby="feat-title">
      <div>
        <span class="tag">Sản phẩm chấm điểm</span>
        <div class="f-num"><span class="n">09</span><span class="m">Module</span></div>
        <h2 id="feat-title">${esc(f.title)}</h2>
        <p class="act">${esc(f.activity)}</p>
        <p class="sum">${esc(f.summary)}</p>
        <dl class="facts">${f.facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
        <div class="actions">
          <button class="btn" data-open="${f.id}" data-page="1">${icon.read} Đọc báo cáo</button>
          <a class="btn ghost" href="${f.file}" download="${fileName(f)}">${icon.down} Tải PDF · ${mb(f.sizeKB)}</a>
        </div>
      </div>
      <div class="fan" aria-label="Xem nhanh một số trang">
        ${f.fan.map((p) => `<button data-open="${f.id}" data-page="${p.page}" aria-label="Mở trang ${p.page}"><img src="${p.thumb}" alt="Trang ${p.page} của báo cáo Module 9" ${p.page === 1 ? '' : 'loading="lazy"'}><span>Trang ${p.page}</span></button>`).join('')}
      </div>
      <div class="toc">
        <h3>Đi thẳng tới phần cần chấm</h3>
        <ol>${f.toc.map(([t, p]) => `<li><button data-open="${f.id}" data-page="${p}">${esc(t)} <em>tr. ${p}</em></button></li>`).join('')}</ol>
      </div>
      <div class="video-wrap">
        <h3>Video sản phẩm</h3>
        ${video}${videoLink}
      </div>
    </article>

    <div class="sec-head">
      <h2>Module 5 đến Module 8</h2>
      <p>Bài nộp theo tiến độ, đính kèm để kiểm đếm. Bấm vào một bài để xem ngay trên trang.</p>
    </div>
    <div class="cards">
      ${midterm.map((m) => `
      <button class="card" data-open="${m.id}" data-page="1" aria-label="Mở Module ${m.no}: ${esc(m.title)}">
        <div class="cover"><img src="${m.thumb}" alt="" loading="lazy"><span class="no">${m.no}</span></div>
        <div class="body">
          <span class="skill">${esc(m.skill)}</span>
          <h3>${esc(m.title)}</h3>
          <p>${esc(m.summary)}</p>
          <div class="chips">${m.tools.map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>
          <div class="foot"><span>${m.pages} trang</span><span>PDF · ${mb(m.sizeKB)}</span></div>
        </div>
      </button>`).join('')}
    </div>

    <details class="archive" id="truoc" ${query.get('mo') === 'truoc' ? 'open' : ''}>
      <summary>
        <div><h2>Các module trước giữa kỳ</h2><p>Module 1 đến Module 4, lưu lại để tham khảo</p></div>
        <span class="plus" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span>
      </summary>
      <ul class="rows">
        ${earlier.map((m) => `<li><button class="row" data-open="${m.id}" data-page="1">
          <span class="rn">M${m.no}</span><img src="${m.thumb}" alt="" loading="lazy">
          <span class="rt">${esc(m.title)}<small>${esc(m.kind)}</small></span><span class="rp">${m.pages} trang</span>
        </button></li>`).join('')}
      </ul>
    </details>
  </div></section>`;
}

function finalView() {
  const r = finalProject.report;
  const w = finalProject.web;
  return `
  <section class="view"><div class="wrap">
    <header class="page-head">
      <a class="crumb" href="#/">${icon.back} Trang chính</a>
      <h1>Dự án Cuối khóa</h1>
      <p class="lead">Báo cáo dự án dạng PDF và web sản phẩm của nhóm.${r || w ? '' : ' Nội dung sẽ được cập nhật khi dự án hoàn tất.'}</p>
    </header>
    <div class="slots">
      <div class="slot ${r ? 'ready' : ''}">
        <div><div class="k">Báo cáo dự án</div><h2>${r ? esc(r.title || 'Báo cáo PDF') : 'Báo cáo PDF'}</h2></div>
        ${r ? `<div class="actions"><button class="btn" data-open="final-report" data-page="1">${icon.read} Đọc báo cáo</button><a class="btn ghost" href="${r.file}" download>${icon.down} Tải PDF</a></div>` : '<p>Chưa đăng tải.</p>'}
      </div>
      <div class="slot ${w ? 'ready' : ''}">
        <div><div class="k">Web sản phẩm</div><h2>${w ? esc(w.title || 'Web sản phẩm') : 'Web sản phẩm'}</h2></div>
        ${w ? `<div class="actions"><a class="btn" href="${esc(w.url)}" target="_blank" rel="noopener">Mở web sản phẩm ${icon.arrow}</a></div>` : '<p>Chưa đăng tải.</p>'}
      </div>
    </div>
  </div></section>`;
}

function footer() {
  return `<footer class="foot"><div class="wrap"><span>${esc(course.title)} · Lớp ${esc(course.classCode)}</span><span>${esc(course.group)}</span></div></footer>`;
}

if (finalProject.report) allDocs.set('final-report', { id: 'final-report', ...finalProject.report, kicker: 'Dự án cuối khóa', title: finalProject.report.title || 'Báo cáo dự án' });

/* ------------------------------------------------------------ router */

const main = $('#main');
let currentView = null;
let currentQuery = '';

function parse() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [path, qs] = raw.split('?');
  const parts = path.split('/').filter(Boolean);
  return { view: parts[0] || 'home', doc: parts[1] || null, query: new URLSearchParams(qs || '') };
}

function route() {
  const { view, doc, query } = parse();
  const viewKey = ['giua-ky', 'cuoi-ky'].includes(view) ? view : 'home';
  const qKey = viewKey + '|' + (query.get('mo') || '');
  if (viewKey !== currentView || (!doc && qKey !== currentQuery)) {
    const html = viewKey === 'giua-ky' ? midtermView(query) : viewKey === 'cuoi-ky' ? finalView() : homeView();
    const swap = () => {
      main.innerHTML = html + footer();
      document.body.dataset.view = viewKey;
      $$('.bar-nav a').forEach((a) => a.classList.toggle('active', a.dataset.nav === viewKey));
      if (currentView !== null) { window.scrollTo({ top: 0, behavior: 'instant' }); main.focus({ preventScroll: true }); }
      if (query.get('mo') === 'truoc') setTimeout(() => $('#truoc')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
      document.title = (viewKey === 'giua-ky' ? 'Bài tập Giữa kỳ · ' : viewKey === 'cuoi-ky' ? 'Dự án Cuối khóa · ' : '') + 'FLF3001 2 · Nhóm 1';
    };
    if (document.startViewTransition && currentView !== null && !doc) document.startViewTransition(swap); else swap();
    currentView = viewKey;
    currentQuery = qKey;
  }
  if (doc && allDocs.has(doc)) Reader.open(allDocs.get(doc), parseInt(query.get('p') || '1', 10));
  else if (Reader.isOpen) Reader.close(true);
}

main.addEventListener('click', (e) => {
  const opener = e.target.closest('[data-open]');
  if (opener) {
    e.preventDefault();
    Reader.trigger = opener;
    const base = currentView === 'cuoi-ky' ? 'cuoi-ky' : 'giua-ky';
    const p = opener.dataset.page || '1';
    Reader.pushed = true;
    location.hash = `#/${base}/${opener.dataset.open}${p !== '1' ? `?p=${p}` : ''}`;
    return;
  }
  const sc = e.target.closest('[data-scroll]');
  if (sc) { e.preventDefault(); document.getElementById(sc.dataset.scroll)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
});

window.addEventListener('hashchange', route);
window.addEventListener('scroll', () => $('#bar').classList.toggle('scrolled', window.scrollY > 8), { passive: true });

/* ------------------------------------------------------------ reader */

let pdfjsPromise = null;
function loadPdfjs() {
  if (!pdfjsPromise) {
    pdfjsPromise = import('../vendor/pdfjs/pdf.min.mjs').then((lib) => {
      lib.GlobalWorkerOptions.workerSrc = new URL('../vendor/pdfjs/pdf.worker.min.mjs', import.meta.url).href;
      return lib;
    });
  }
  return pdfjsPromise;
}

const Reader = {
  el: $('#reader'),
  scroll: $('#reader-scroll'),
  pagesEl: $('#reader-pages'),
  rail: $('#reader-rail'),
  isOpen: false,
  pushed: false,
  trigger: null,
  doc: null,
  pdf: null,
  zoom: 1,
  pages: [],
  current: 1,
  token: 0,
  cache: new Map(),

  async open(meta, page = 1) {
    const same = this.isOpen && this.doc && this.doc.id === meta.id;
    if (same) { this.goTo(page, true); return; }
    this.doc = meta;
    this.isOpen = true;
    const t = ++this.token;
    this.el.hidden = false;
    this.el.classList.remove('opening'); void this.el.offsetWidth; this.el.classList.add('opening');
    document.body.classList.add('locked');
    $('#reader-kicker').textContent = meta.kicker || '';
    $('#reader-title').textContent = meta.title;
    $('#reader-total').textContent = meta.pages || '…';
    $('#reader-page').value = page;
    $('#reader-open').href = meta.file;
    const dl = $('#reader-download'); dl.href = meta.file; dl.setAttribute('download', fileName(meta));
    this.zoom = 1; this.updateZoomLabel();
    this.pagesEl.innerHTML = ''; this.rail.innerHTML = '';
    this.pages = [];
    this.current = 0;
    $('[data-act="close"]', this.el).focus();
    this.showHint();

    // placeholders right away so layout and scroll position are stable
    const n = meta.pages || 1;
    for (let i = 1; i <= n; i++) this.addPlaceholder(i, meta.ratio || 1.414);
    this.layout();
    requestAnimationFrame(() => this.goTo(page, true));

    try {
      const lib = await loadPdfjs();
      let pdf = this.cache.get(meta.file);
      if (!pdf) {
        pdf = await lib.getDocument({
          url: meta.file,
          cMapUrl: new URL('../vendor/pdfjs/cmaps/', import.meta.url).href,
          cMapPacked: true,
          standardFontDataUrl: new URL('../vendor/pdfjs/standard_fonts/', import.meta.url).href,
        }).promise;
        this.cache.set(meta.file, pdf);
      }
      if (t !== this.token) return;
      this.pdf = pdf;
      if (pdf.numPages !== this.pages.length) {
        this.pagesEl.innerHTML = ''; this.rail.innerHTML = ''; this.pages = [];
        for (let i = 1; i <= pdf.numPages; i++) this.addPlaceholder(i, meta.ratio || 1.414);
        $('#reader-total').textContent = pdf.numPages;
        this.layout();
        this.goTo(page, true);
      }
      this.observe();
    } catch (err) {
      console.error(err);
      this.pagesEl.innerHTML = `<div class="reader-err"><p>Không hiển thị được tệp trong trình xem.</p><p><a class="btn" href="${meta.file}" target="_blank" rel="noopener">Mở PDF gốc</a></p></div>`;
    }
  },

  addPlaceholder(i, ratio) {
    const pg = document.createElement('div');
    pg.className = 'pg'; pg.dataset.n = i;
    pg.innerHTML = `<span class="pn">${i}</span>`;
    this.pagesEl.appendChild(pg);
    const rb = document.createElement('button');
    rb.className = 'rail-item'; rb.dataset.n = i; rb.setAttribute('aria-label', `Trang ${i}`);
    rb.innerHTML = `<div class="rc" style="aspect-ratio:1/${ratio}"></div><span>${i}</span>`;
    this.rail.appendChild(rb);
    this.pages.push({ n: i, el: pg, rail: rb, ratio, rendered: 0, task: null, thumb: false });
  },

  baseWidth() {
    const avail = this.scroll.clientWidth - (window.innerWidth > 720 ? 120 : 24);
    const isWide = (this.doc?.ratio || 1.414) < 1;
    return Math.max(260, Math.min(avail, isWide ? 1100 : 860));
  },

  layout() {
    const w = Math.round(this.baseWidth() * this.zoom);
    this.pages.forEach((p) => { p.el.style.width = w + 'px'; p.el.style.height = Math.round(w * p.ratio) + 'px'; });
  },

  observe() {
    this.io?.disconnect(); this.railIo?.disconnect();
    this.io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        const p = this.pages[+en.target.dataset.n - 1];
        if (en.isIntersecting) this.render(p); else this.release(p);
      });
    }, { root: this.scroll, rootMargin: '120% 0px' });
    this.pages.forEach((p) => this.io.observe(p.el));
    this.railIo = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) this.renderThumb(this.pages[+en.target.dataset.n - 1]); });
    }, { root: this.rail, rootMargin: '200px 0px' });
    this.pages.forEach((p) => this.railIo.observe(p.rail));
  },

  async render(p) {
    if (!this.pdf) return;
    const cssW = p.el.clientWidth;
    if (p.rendered === cssW) return;
    const t = this.token;
    try {
      const page = await this.pdf.getPage(p.n);
      if (t !== this.token) return;
      const v1 = page.getViewport({ scale: 1 });
      const ratio = v1.height / v1.width;
      if (Math.abs(ratio - p.ratio) > 0.01) { p.ratio = ratio; p.el.style.height = Math.round(cssW * ratio) + 'px'; }
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      const vp = page.getViewport({ scale: (cssW / v1.width) * dpr });
      const canvas = document.createElement('canvas');
      canvas.width = Math.floor(vp.width); canvas.height = Math.floor(vp.height);
      p.task?.cancel();
      p.task = page.render({ canvasContext: canvas.getContext('2d', { alpha: false }), viewport: vp });
      await p.task.promise;
      if (t !== this.token) return;
      p.el.querySelector('canvas')?.remove();
      p.el.appendChild(canvas);
      requestAnimationFrame(() => canvas.classList.add('ok'));
      p.el.classList.add('done');
      p.rendered = cssW;
    } catch (e) { if (e?.name !== 'RenderingCancelledException') console.warn(e); }
  },

  release(p) {
    p.task?.cancel();
    const c = p.el.querySelector('canvas');
    if (c) { c.width = 0; c.height = 0; c.remove(); }
    p.el.classList.remove('done');
    p.rendered = 0;
  },

  async renderThumb(p) {
    if (p.thumb || !this.pdf) return;
    p.thumb = true;
    try {
      const page = await this.pdf.getPage(p.n);
      const v1 = page.getViewport({ scale: 1 });
      const vp = page.getViewport({ scale: 200 / v1.width });
      const c = document.createElement('canvas');
      c.width = vp.width; c.height = vp.height;
      await page.render({ canvasContext: c.getContext('2d', { alpha: false }), viewport: vp }).promise;
      p.rail.querySelector('.rc').appendChild(c);
    } catch (e) { p.thumb = false; }
  },

  goTo(n, instant) {
    n = Math.max(1, Math.min(this.pages.length, n || 1));
    const p = this.pages[n - 1];
    if (!p) return;
    this.scroll.scrollTo({ top: p.el.offsetTop - 16, behavior: instant ? 'instant' : 'smooth' });
    this.setCurrent(n);
  },

  setCurrent(n) {
    if (n === this.current && $('#reader-page').value == n) return;
    const prev = this.pages[this.current - 1];
    prev?.rail.classList.remove('on');
    this.current = n;
    const p = this.pages[n - 1];
    if (!p) return;
    p.rail.classList.add('on');
    if (document.activeElement !== $('#reader-page')) $('#reader-page').value = n;
    const r = p.rail; const rr = this.rail;
    if (r.offsetTop < rr.scrollTop || r.offsetTop + r.offsetHeight > rr.scrollTop + rr.clientHeight) rr.scrollTo({ top: r.offsetTop - rr.clientHeight / 3, behavior: 'smooth' });
    const base = location.hash.split('?')[0];
    history.replaceState(null, '', n > 1 ? `${base}?p=${n}` : base);
  },

  onScroll() {
    const s = this.scroll;
    const max = s.scrollHeight - s.clientHeight;
    $('#reader-progress').style.width = (max > 0 ? (s.scrollTop / max) * 100 : 0) + '%';
    const mid = s.scrollTop + s.clientHeight * 0.35;
    let lo = 0, hi = this.pages.length - 1, best = 0;
    while (lo <= hi) { const m = (lo + hi) >> 1; if (this.pages[m].el.offsetTop <= mid) { best = m; lo = m + 1; } else hi = m - 1; }
    this.setCurrent(best + 1);
  },

  setZoom(z) {
    const keep = this.current;
    const p = this.pages[keep - 1];
    const frac = p ? (this.scroll.scrollTop - p.el.offsetTop) / p.el.offsetHeight : 0;
    this.zoom = Math.max(0.5, Math.min(2.5, Math.round(z * 100) / 100));
    this.layout();
    this.updateZoomLabel();
    if (p) this.scroll.scrollTop = p.el.offsetTop + frac * p.el.offsetHeight;
    clearTimeout(this.zt);
    this.zt = setTimeout(() => this.pages.forEach((q) => { if (q.rendered) { q.rendered = -1; this.render(q); } }), 120);
  },
  updateZoomLabel() { $('#reader-zoom').textContent = Math.round(this.zoom * 100) + '%'; },

  showHint() {
    if (window.innerWidth < 720 || sessionStorage.getItem('hint')) return;
    try { sessionStorage.setItem('hint', '1'); } catch (e) { /* ignore */ }
    const h = $('#reader-hint');
    setTimeout(() => h.classList.add('show'), 600);
    setTimeout(() => h.classList.remove('show'), 3800);
  },

  close(fromRoute) {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.token++;
    this.io?.disconnect(); this.railIo?.disconnect();
    this.pages.forEach((p) => this.release(p));
    this.el.hidden = true;
    document.body.classList.remove('locked');
    this.doc = null;
    if (!fromRoute) {
      if (this.pushed) history.back();
      else location.hash = `#/${currentView === 'cuoi-ky' ? 'cuoi-ky' : 'giua-ky'}`;
    }
    this.pushed = false;
    this.trigger?.focus?.({ preventScroll: true });
  },
};

Reader.scroll.addEventListener('scroll', () => {
  if (Reader.raf) return;
  Reader.raf = requestAnimationFrame(() => { Reader.raf = 0; Reader.onScroll(); });
}, { passive: true });
Reader.rail.addEventListener('click', (e) => { const b = e.target.closest('.rail-item'); if (b) Reader.goTo(+b.dataset.n); });
Reader.el.addEventListener('click', (e) => {
  const a = e.target.closest('[data-act]'); if (!a) return;
  const act = a.dataset.act;
  if (act === 'close') Reader.close();
  if (act === 'zoom-in') Reader.setZoom(Reader.zoom + 0.25);
  if (act === 'zoom-out') Reader.setZoom(Reader.zoom - 0.25);
  if (act === 'fit') Reader.setZoom(1);
});
$('#reader-page').addEventListener('change', (e) => Reader.goTo(parseInt(e.target.value, 10)));
$('#reader-page').addEventListener('keydown', (e) => { if (e.key === 'Enter') { Reader.goTo(parseInt(e.target.value, 10)); e.target.blur(); } });
document.addEventListener('keydown', (e) => {
  if (!Reader.isOpen || e.target.tagName === 'INPUT') return;
  if (e.key === 'Escape') { e.preventDefault(); Reader.close(); }
  else if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); Reader.goTo(Reader.current + 1); }
  else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); Reader.goTo(Reader.current - 1); }
  else if (e.key === '+' || e.key === '=') Reader.setZoom(Reader.zoom + 0.25);
  else if (e.key === '-') Reader.setZoom(Reader.zoom - 0.25);
  else if (e.key === 'Home') Reader.goTo(1);
  else if (e.key === 'End') Reader.goTo(Reader.pages.length);
});
let rt;
window.addEventListener('resize', () => { if (!Reader.isOpen) return; clearTimeout(rt); rt = setTimeout(() => Reader.setZoom(Reader.zoom), 150); });

// warm up the reader library after the page settles
window.addEventListener('load', () => setTimeout(loadPdfjs, 1500));

route();
