(() => {
  const { CONFIG, LESSON } = window;
  // Nối 5 video thành một dòng thời gian: start/end của mỗi chapter cộng dồn từ thời lượng.
  let total = 0;
  const chapters = LESSON.chapters.map((c) => ({ ...c, start: total, end: (total += c.seconds) }));
  const duration = total;
  const $ = (id) => document.getElementById(id);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const clock = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const icon = (name) => `<svg><use href="#i-${name}"/></svg>`;

  const store = {
    get(key, fallback) {
      try { return JSON.parse(localStorage.getItem(`${LESSON.id}:${key}`)) ?? fallback; } catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(`${LESSON.id}:${key}`, JSON.stringify(value)); } catch { /* chế độ riêng tư */ }
    },
  };

  let position = Math.min(Math.max(Number(store.get('position2', 0)) || 0, 0), duration);
  let completed = store.get('completed2', false);
  const watched = new Set(store.get('watched2', []));
  let current = -1;
  let showAll = false;

  const chapterAt = (t) => chapters.reduce((found, c, i) => (t >= c.start ? i : found), 0);

  /* ---------- Kiến thức ---------- */
  function chapterHtml(c) {
    return `
      ${c.highlight ? `<p class="quote">${esc(c.highlight)}</p>` : ''}
      ${c.lead ? `<p class="lead">${esc(c.lead)}</p><p class="muted">Lời dẫn biên tập cho bản demo, không trích nguyên văn lời giảng.</p>` : ''}
      ${c.stats ? `<div class="stats">${c.stats.map((s) => `<div class="stat"><b>${esc(s.value)}</b>${esc(s.label)}</div>`).join('')}</div>` : ''}
      <div class="topics">${c.sections.map((s) => `
        <article class="topic">
          <h4>${esc(s.heading)}</h4>
          <ul>${s.items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
          ${s.remember ? `<p class="remember"><strong>Ghi nhớ:</strong> ${esc(s.remember)}</p>` : ''}
        </article>`).join('')}
      </div>`;
  }

  function renderLearn() {
    $('learnTitle').textContent = showAll ? 'Toàn bộ kiến thức' : `${current + 1}. ${chapters[current].title}`;
    $('learn').innerHTML = showAll
      ? chapters.map((c, i) => `<div class="group"><h3>${i + 1}. ${esc(c.title)}</h3>${chapterHtml(c)}</div>`).join('')
      : chapterHtml(chapters[current]);
    $('allBtn').textContent = showAll ? 'Chỉ xem chapter đang phát' : 'Xem tất cả chapter';
    $('allBtn').setAttribute('aria-pressed', String(showAll));
  }

  /* ---------- Tài liệu tập huấn ---------- */
  let docMode = 'chapter';

  // Bỏ phân biệt hoa thường và chuẩn hóa Unicode để tìm tiếng Việt gõ kiểu nào cũng khớp.
  const fold = (s) => s.normalize('NFC').toLocaleLowerCase('vi');

  function renderDoc() {
    const query = fold($('docSearch').value.trim());
    let list = window.DOC.map((b, id) => ({ ...b, id }));
    let status = '';
    if (query) {
      // Giữ đoạn khớp kèm tiêu đề mục gần nhất để biết đoạn đó nằm ở đâu.
      const keep = new Set();
      let heading = null;
      let count = 0;
      list.forEach((b) => {
        if (b.h) heading = b.id;
        if (!fold(b.t).includes(query)) return;
        count += 1;
        keep.add(b.id);
        if (heading !== null) keep.add(heading);
      });
      list = list.filter((b) => keep.has(b.id));
      status = count ? `${count} đoạn khớp trong toàn bộ tài liệu` : 'Không tìm thấy trong tài liệu.';
    } else if (docMode === 'chapter') {
      list = list.filter((b) => b.c === current);
      status = `Trích phần ứng với chapter ${current + 1}: ${chapters[current].title}`;
    }
    const mark = (t) => {
      const at = query ? fold(t).indexOf(query) : -1;
      return at < 0 ? esc(t) : `${esc(t.slice(0, at))}<mark>${esc(t.slice(at, at + query.length))}</mark>${esc(t.slice(at + query.length))}`;
    };
    $('docText').innerHTML = list.map((b) => {
      if (b.h) return `<h${b.h + 2} data-id="${b.id}">${mark(b.t)}</h${b.h + 2}>`;
      return `<p${b.li ? ` class="li${b.li}"` : ''}>${mark(b.t)}</p>`;
    }).join('');
    $('docText').scrollTop = 0;
    $('docStatus').textContent = status;
    $('docToc').hidden = docMode !== 'full' || Boolean(query);
  }

  function setDocMode(mode) {
    docMode = mode;
    $('docSearch').value = '';
    [...$('docMode').children].forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
    renderDoc();
  }

  /* ---------- Câu hỏi chèn trong clip ---------- */
  // Rút câu một lần rồi lưu lại, để tải lại trang không bị đổi câu; đặt lại tiến độ thì rút mới.
  function drawPlan() {
    const plan = chapters.map((c) => {
      const pool = [...c.checkPool];
      const count = Math.min(2 + Math.floor(Math.random() * 2), pool.length);
      return Array.from({ length: count }, () => pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    });
    store.set('checkPlan', plan);
    return plan;
  }

  // Rải đều trong clip, câu cuối cách hết clip 4 giây.
  const buildChecks = (plan) => chapters.flatMap((c, i) => plan[i].map((question, n) => {
    const at = Math.round((c.seconds * (n + 1)) / plan[i].length) - 4;
    return { question, chapter: i, n, of: plan[i].length, t: c.start + at, item: LESSON.quiz[question - 1] };
  }));

  const saved = store.get('checkPlan', null);
  const valid = saved?.length === chapters.length && saved.every((list, i) => list.every((q) => chapters[i].checkPool.includes(q)));
  let checks = buildChecks(valid ? saved : drawPlan());
  let checkAnswers = store.get('checks2', {});
  let asking = null;
  const skipped = new Set(); // đã bấm "Bỏ qua" thì không hỏi lại trong lần mở trang này
  const isDue = (k) => !(k.question in checkAnswers) && !skipped.has(k.question);

  function renderMarks() {
    $$('.mark').forEach((el) => el.remove());
    $('track').insertAdjacentHTML('beforeend', checks.map((k) =>
      `<span class="mark${k.question in checkAnswers ? ' done' : ''}" style="left:${(k.t / duration) * 100}%" aria-hidden="true"></span>`).join(''));
  }

  function closeCheck() {
    asking = null;
    $('check').hidden = true;
  }

  // then: việc cần làm sau khi học viên bấm tiếp tục.
  function ask(k, then) {
    asking = { ...k, then };
    if (ready) player.pauseVideo();
    showPlaying(false);
    $('check').innerHTML = `<div class="check-box">
      <p class="q-topic">Câu hỏi kiểm tra ${k.n + 1}/${k.of} · Chapter ${k.chapter + 1}</p>
      <h3 id="checkTitle">${esc(k.item.q)}</h3>
      ${k.item.options.map((o, n) => `<button type="button" class="check-option" data-choice="${n}"><b>${'ABC'[n]}</b>${esc(o)}</button>`).join('')}
      <p class="check-note" role="status"></p>
      <button type="button" class="text-btn" data-continue>Bỏ qua</button>
    </div>`;
    $('check').hidden = false;
    $('check').querySelector('button').focus({ preventScroll: true });
  }

  function answerCheck(choice) {
    const { item, question } = asking;
    checkAnswers = { ...checkAnswers, [question]: choice };
    store.set('checks2', checkAnswers);
    $$('.check-option').forEach((el, n) => {
      el.disabled = true;
      if (n === choice) el.classList.add('chosen');
      if (item.answer === null) return;
      if (n === item.answer) el.classList.add('right');
      else if (n === choice) el.classList.add('wrong');
    });
    const note = item.answer === null ? 'Đã ghi nhận câu trả lời.' : choice === item.answer ? 'Chính xác.' : 'Chưa đúng.';
    $('check').querySelector('.check-note').textContent = note;
    const next = $('check').querySelector('[data-continue]');
    next.textContent = 'Tiếp tục xem →';
    next.className = 'btn';
    next.focus({ preventScroll: true });
    renderMarks();
  }

  /* ---------- Slide ---------- */
  const slideHtml = (i) => {
    const c = chapters[i];
    const image = CONFIG.pageImages[c.page];
    return image
      ? `<img src="${esc(image)}" alt="Tài liệu trang ${c.page}: ${esc(c.title)}">`
      : `<span>Trang ${c.page}: ${esc(c.title)} (chưa có ảnh trang)</span>`;
  };

  let lbPage = 0;
  let lbFollow = true;
  function renderLightbox() {
    if (lbFollow) lbPage = current;
    const label = `Trang ${chapters[lbPage].page} · ${chapters[lbPage].title}`;
    if ($('lbLabel').textContent !== label) {
      $('lbLabel').textContent = label;
      $('lbBody').innerHTML = slideHtml(lbPage);
    }
    $('lbPrev').disabled = lbPage === 0;
    $('lbNext').disabled = lbPage === chapters.length - 1;
    $('lbSync').hidden = lbFollow;
  }
  function openLightbox() {
    lbFollow = true;
    renderLightbox();
    $('lightbox').showModal();
  }
  function turnPage(step) {
    lbPage = Math.min(Math.max(lbPage + step, 0), chapters.length - 1);
    lbFollow = lbPage === current;
    renderLightbox();
  }

  /* ---------- Hiển thị theo thời gian ---------- */
  function renderProgress() {
    $$('.seg').forEach((seg, i) => {
      const fill = (position - chapters[i].start) / chapters[i].seconds;
      seg.firstElementChild.style.width = `${Math.min(Math.max(fill, 0), 1) * 100}%`;
    });
    $$('#chapters li').forEach((li, i) => {
      const { start, end } = chapters[i];
      let seen = 0;
      for (let s = start; s < end; s += 1) if (watched.has(s)) seen += 1;
      const ratio = seen / (end - start);
      li.querySelector('.mini i').style.width = `${ratio * 100}%`;
      li.classList.toggle('seen', ratio >= 0.9);
    });
    const percent = Math.min(100, Math.floor((watched.size / duration) * 100));
    $('percent').textContent = `${percent}%`;
    $('ring').style.setProperty('--p', percent);
  }

  function render() {
    const i = chapterAt(position);
    if (i !== current) {
      current = i;
      $('page').innerHTML = slideHtml(i);
      $('pageLabel').textContent = `Trang ${chapters[i].page}`;
      $('chapterNow').textContent = chapters[i].title;
      $$('[data-chapter]').forEach((el) => el.setAttribute('aria-current', String(Number(el.dataset.chapter) === i)));
      if (!showAll) renderLearn();
      if (docMode === 'chapter' && !$('docSearch').value.trim()) renderDoc();
    }
    if ($('lightbox').open) renderLightbox();
    $('timeNow').textContent = clock(position);
    $('noteTime').textContent = clock(position);
    $('track').setAttribute('aria-valuenow', Math.floor(position));
    $('track').setAttribute('aria-valuetext', `${clock(position)}, ${chapters[i].title}`);
    $('prevBtn').disabled = i === 0 && position < 3;
    $('nextBtn').disabled = i === chapters.length - 1;

    if (position >= duration - 1 && !completed) {
      completed = true;
      store.set('completed2', true);
    }
    $('doneBanner').hidden = !completed;
    renderProgress();
  }

  let savedAt = -1;
  // playing = true khi thời gian trôi tự nhiên, để chỉ tính phần thực sự đã xem (không tính tua).
  function setPosition(t, playing = false) {
    const before = position;
    position = Math.min(Math.max(t, 0), duration);
    if (playing && position > before && position - before <= 5) {
      for (let s = Math.floor(before); s < Math.floor(position); s += 1) watched.add(s);
    }
    if (Math.floor(position) !== savedAt) {
      savedAt = Math.floor(position);
      store.set('position2', position);
      store.set('watched2', [...watched]);
    }
    render();
    // Chỉ hỏi khi video tự chạy qua mốc, không hỏi khi người học tua.
    if (playing && !asking) {
      const hit = checks.find((k) => isDue(k) && before < k.t && position >= k.t);
      if (hit) ask(hit, () => player.playVideo());
    }
  }

  /* ---------- Trình phát YouTube: một player, đổi video theo chapter ---------- */
  let player = null;
  let ready = false;
  let loaded = chapterAt(position); // chapter đang nạp trong player
  let holdUntil = 0; // bỏ qua thời gian cũ ngay sau khi tua hoặc đổi video

  function showPlaying(on) {
    $('playIcon').setAttribute('href', on ? '#i-pause' : '#i-play');
    $('playBtn').setAttribute('aria-label', on ? 'Tạm dừng' : 'Phát');
  }

  const videoError = (message) => {
    $('videoMsg').textContent = message;
    $('videoMsg').hidden = false;
    $('videoMsg').style.background = '#0d0b0c';
    $('videoMsg').style.zIndex = 1;
  };
  const clearError = () => { $('videoMsg').hidden = true; };

  function playAt(t) {
    const i = chapterAt(t);
    const local = Math.min(t - chapters[i].start, chapters[i].seconds - 1);
    holdUntil = Date.now() + 800;
    clearError();
    if (i === loaded) {
      player.seekTo(local, true);
      player.playVideo();
    } else {
      loaded = i;
      player.loadVideoById({ videoId: chapters[i].video, startSeconds: local });
    }
  }

  function onStateChange(e) {
    showPlaying(e.data === window.YT.PlayerState.PLAYING || e.data === window.YT.PlayerState.BUFFERING);
    // Sự kiện muộn của video trước khi đã chuyển chapter thì bỏ qua.
    if (e.data !== window.YT.PlayerState.ENDED || player.getVideoData().video_id !== chapters[loaded].video) return;
    setPosition(chapters[loaded].end, true);
    const goNext = () => { if (loaded < chapters.length - 1) seek(chapters[loaded + 1].start); };
    // Còn câu chưa hỏi (người học tua qua mốc) thì hỏi lần lượt trước khi sang chapter sau.
    const finish = () => {
      const missed = checks.find((k) => k.chapter === loaded && isDue(k));
      if (missed) ask(missed, finish);
      else goNext();
    };
    if (asking) asking.then = finish;
    else finish();
  }

  function createPlayer() {
    loaded = chapterAt(position);
    const resume = position >= duration - 1 ? 0 : position - chapters[loaded].start;
    player = new window.YT.Player('player', {
      videoId: chapters[loaded].video,
      // fs: 0 vì toàn màn hình của YouTube sẽ che mất câu hỏi; dùng nút toàn màn hình của trang.
      playerVars: { rel: 0, playsinline: 1, fs: 0, start: Math.floor(resume) },
      events: {
        onReady: () => {
          ready = true;
          clearError();
          // Người học có thể đã chọn mốc khác trong lúc chờ tải.
          if (chapterAt(position) !== loaded) {
            loaded = chapterAt(position);
            player.cueVideoById({ videoId: chapters[loaded].video, startSeconds: position - chapters[loaded].start });
          }
        },
        onStateChange,
        onError: () => videoError(`Không phát được video của chapter ${loaded + 1}. Hãy mở trang qua http và kiểm tra quyền nhúng.`),
      },
    });
  }

  setInterval(() => {
    if (!ready || Date.now() < holdUntil) return;
    const state = player.getPlayerState();
    const { PLAYING, PAUSED, BUFFERING } = window.YT.PlayerState;
    if (![PLAYING, PAUSED, BUFFERING].includes(state)) return;
    const c = chapters[loaded];
    if (player.getVideoData().video_id !== c.video) return;
    // Giữ trong chapter hiện tại, việc sang chapter sau do sự kiện ENDED xử lý.
    setPosition(c.start + Math.min(player.getCurrentTime(), c.seconds - 0.1), state === PLAYING);
  }, 250);

  function togglePlay() {
    if (!ready || asking) return;
    if (player.getPlayerState() === window.YT.PlayerState.PLAYING) return player.pauseVideo();
    if (position >= duration || chapterAt(position) !== loaded) return seek(position >= duration ? 0 : position);
    player.playVideo();
  }

  function seek(t) {
    const target = Math.min(Math.max(t, 0), duration);
    closeCheck();
    if (ready) playAt(target);
    $('toast').hidden = true;
    setPosition(target);
  }

  const goChapter = (i) => seek(chapters[Math.min(Math.max(i, 0), chapters.length - 1)].start);
  // Đang xem quá 3 giây thì "chapter trước" quay về đầu chapter hiện tại.
  const prevChapter = () => goChapter(position - chapters[current].start > 3 ? current : current - 1);

  /* ---------- Dựng giao diện ---------- */
  $('chapters').innerHTML = chapters.map((c, i) => `
    <li><button type="button" data-chapter="${i}">
      <span class="thumb">${CONFIG.pageImages[c.page] ? `<img src="${esc(CONFIG.pageImages[c.page])}" alt="">` : ''}<span class="state">${icon('check')}</span></span>
      <span>
        <span class="ch-title">${i + 1}. ${esc(c.title)}</span>
        <span class="ch-meta">${clock(c.start)}–${clock(c.end)} · Trang ${c.page}</span>
        <span class="mini"><i></i></span>
      </span>
    </button></li>`).join('');
  $$('[data-chapter]').forEach((el) => el.addEventListener('click', () => goChapter(Number(el.dataset.chapter))));

  $('track').insertAdjacentHTML('afterbegin', chapters.map((c, i) =>
    `<span class="seg" style="left:${(c.start / duration) * 100}%;width:calc(${(c.seconds / duration) * 100}% - 3px)"><i></i></span>`,
  ).join(''));

  renderMarks();

  const timeAt = (e) => {
    const box = $('track').getBoundingClientRect();
    return Math.min(Math.max((e.clientX - box.left) / box.width, 0), 1) * duration;
  };
  $('track').addEventListener('click', (e) => seek(timeAt(e)));
  $('track').addEventListener('pointermove', (e) => {
    const t = timeAt(e);
    const tip = $('tip');
    tip.hidden = false;
    tip.textContent = `${clock(t)} · ${chapters[chapterAt(t)].title}`;
    const width = $('track').clientWidth;
    const half = tip.offsetWidth / 2;
    tip.style.left = `${Math.min(Math.max((t / duration) * width, half), width - half)}px`;
  });
  $('track').addEventListener('pointerleave', () => { $('tip').hidden = true; });

  $('playBtn').addEventListener('click', togglePlay);
  $('prevBtn').addEventListener('click', prevChapter);
  $('nextBtn').addEventListener('click', () => goChapter(current + 1));
  $('backBtn').addEventListener('click', () => seek(position - 10));
  $('fwdBtn').addEventListener('click', () => seek(position + 10));

  $('page').addEventListener('click', openLightbox);
  $('expandBtn').addEventListener('click', openLightbox);
  $('lbClose').addEventListener('click', () => $('lightbox').close());
  $('lbPrev').addEventListener('click', () => turnPage(-1));
  $('lbNext').addEventListener('click', () => turnPage(1));
  $('lbSync').addEventListener('click', () => { lbFollow = true; renderLightbox(); });
  $('lightbox').addEventListener('click', (e) => { if (e.target === $('lightbox')) $('lightbox').close(); });

  function setView(view) {
    $('stage').dataset.view = view;
    $$('#views button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
    store.set('view', view);
  }
  $$('#views button').forEach((b) => b.addEventListener('click', () => setView(b.dataset.view)));

  function selectTab(group, name) {
    const list = document.querySelector(`[data-group="${group}"]`);
    [...list.children].forEach((tab) => {
      const on = tab.dataset.tab === name;
      tab.setAttribute('aria-selected', String(on));
      list.parentElement.querySelector(`[data-panel="${tab.dataset.tab}"]`).hidden = !on;
    });
  }
  $$('[role="tablist"]').forEach((list) => [...list.children].forEach((tab) => {
    tab.addEventListener('click', () => selectTab(list.dataset.group, tab.dataset.tab));
  }));
  const goQuiz = () => {
    selectTab('more', 'quiz');
    $('more').scrollIntoView();
  };
  $('goQuiz').addEventListener('click', goQuiz);
  document.querySelector('[data-go="quiz"]').addEventListener('click', goQuiz);
  [...$('docMode').children].forEach((b) => b.addEventListener('click', () => setDocMode(b.dataset.mode)));
  $('docSearch').addEventListener('input', renderDoc);
  $('docToc').innerHTML = '<option value="">Đi tới mục…</option>' + window.DOC.map((b, id) => (b.h
    ? `<option value="${id}">${'\u00a0\u00a0'.repeat(b.h - 1)}${esc(b.t)}</option>` : '')).join('');
  $('docToc').addEventListener('change', () => {
    const target = $('docText').querySelector(`[data-id="${$('docToc').value}"]`);
    if (target) $('docText').scrollTop = target.offsetTop - $('docText').offsetTop;
  });
  $('allBtn').addEventListener('click', () => { showAll = !showAll; renderLearn(); });
  $('objectives').innerHTML = LESSON.objectives.map((o) => `<li>${esc(o)}</li>`).join('');

  $('themeBtn').addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch { /* chế độ riêng tư */ }
  });

  $('resetBtn').addEventListener('click', () => {
    if (ready) player.pauseVideo();
    closeCheck();
    skipped.clear();
    checkAnswers = {};
    store.set('checks2', checkAnswers);
    checks = buildChecks(drawPlan());
    renderMarks();
    watched.clear();
    completed = false;
    store.set('completed2', false);
    savedAt = -1;
    if (ready) {
      loaded = 0;
      player.cueVideoById(chapters[0].video);
    }
    setPosition(0);
  });

  $('check').addEventListener('click', (e) => {
    const button = e.target.closest('button');
    if (!button || !asking) return;
    if (button.dataset.choice !== undefined) return answerCheck(Number(button.dataset.choice));
    const { then, question } = asking;
    skipped.add(question);
    closeCheck();
    then();
  });

  const videoBox = document.querySelector('.video-box');
  $('fullBtn').hidden = !videoBox.requestFullscreen; // iPhone không hỗ trợ
  $('fullBtn').addEventListener('click', () => videoBox.requestFullscreen());

  /* ---------- Ghi chú ---------- */
  let notes = store.get('notes', []);
  function renderNotes() {
    $('noteCount').textContent = notes.length || '';
    $('noteList').innerHTML = notes.length
      ? notes.map((n, k) => `<li>
          <button type="button" class="text-btn" data-seek="${k}">▶ ${clock(n.t)}</button>
          <button type="button" class="text-btn" data-del="${k}" aria-label="Xóa ghi chú lúc ${clock(n.t)}">Xóa</button>
          <p>${esc(n.text)}</p></li>`).join('')
      : '<li class="empty">Chưa có ghi chú. Ghi chú được gắn với mốc thời gian đang xem.</li>';
  }
  $('noteForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const text = $('noteInput').value.trim();
    if (!text) return $('noteInput').focus();
    notes = [...notes, { t: Math.floor(position), text }].sort((a, b) => a.t - b.t);
    store.set('notes', notes);
    $('noteInput').value = '';
    renderNotes();
  });
  $('noteList').addEventListener('click', (e) => {
    const { seek: at, del } = e.target.closest('button')?.dataset ?? {};
    if (at !== undefined) seek(notes[at].t);
    if (del !== undefined) {
      notes.splice(Number(del), 1);
      store.set('notes', notes);
      renderNotes();
    }
  });

  /* ---------- Bài ôn tập: mỗi lần một câu ---------- */
  const { quiz } = LESSON;
  let state = store.get('quiz28', { answers: {}, submitted: false });
  let at = 0;
  const saveQuiz = () => store.set('quiz28', state);

  function renderQuiz() {
    const box = $('quiz');
    if (state.submitted) {
      const graded = quiz.every((q) => q.answer !== null);
      const score = quiz.filter((q, n) => q.answer === state.answers[n]).length;
      box.innerHTML = `<div class="quiz-box">
        <p class="result" id="result" role="status">${graded
          ? `Đã hoàn thành. Điểm: ${score}/${quiz.length}`
          : 'Đã nộp bài và lưu câu trả lời. Chưa chấm điểm vì đáp án chính thức chưa được phê duyệt.'}</p>
        ${quiz.map((q, n) => {
          const chosen = state.answers[n];
          const mark = q.answer === null ? '' : chosen === q.answer ? 'right' : 'wrong';
          return `<div class="review">
            <strong>Câu ${n + 1}. ${esc(q.q)}</strong>
            <p class="${mark}">Bạn chọn: ${'ABC'[chosen]}. ${esc(q.options[chosen])}</p>
            ${mark === 'wrong' ? `<p class="right">Đáp án: ${'ABC'[q.answer]}. ${esc(q.options[q.answer])}</p>` : ''}
          </div>`;
        }).join('')}
        <div class="q-nav"><button type="button" class="btn ghost" data-act="retry">Làm lại</button></div>
      </div>`;
      return;
    }
    const q = quiz[at];
    const done = Object.keys(state.answers).length;
    box.innerHTML = `<div class="quiz-box">
      <div class="dots">${quiz.map((_, n) => `<button type="button" data-go-q="${n}" aria-label="Câu ${n + 1}"
        class="${n in state.answers ? 'answered' : ''}" ${n === at ? 'aria-current="step"' : ''}>${n + 1}</button>`).join('')}</div>
      <p class="q-topic">Câu ${at + 1}/${quiz.length} · ${esc(q.topic)}</p>
      <fieldset style="border:0;margin:0;padding:0;min-width:0">
        <legend class="q-text">${esc(q.q)}</legend>
        ${q.options.map((o, k) => `<label class="option">
          <input type="radio" name="q" value="${k}" ${state.answers[at] === k ? 'checked' : ''}><b>${'ABC'[k]}</b>${esc(o)}</label>`).join('')}
      </fieldset>
      <div class="q-nav">
        <button type="button" class="btn ghost" data-go-q="${at - 1}" ${at === 0 ? 'disabled' : ''}>← Câu trước</button>
        ${at < quiz.length - 1
          ? `<button type="button" class="btn" data-go-q="${at + 1}">Câu tiếp →</button>`
          : '<button type="button" class="btn" data-act="submit">Nộp bài</button>'}
      </div>
      <p class="q-status" id="result" role="status">Đã trả lời ${done}/${quiz.length}</p>
    </div>`;
  }

  $('quiz').addEventListener('change', (e) => {
    state.answers[at] = Number(e.target.value);
    saveQuiz();
    const done = Object.keys(state.answers).length;
    $('quiz').querySelector(`.dots [data-go-q="${at}"]`).classList.add('answered');
    $('result').textContent = `Đã trả lời ${done}/${quiz.length}`;
  });
  $('quiz').addEventListener('click', (e) => {
    const button = e.target.closest('button');
    if (!button) return;
    const { goQ, act } = button.dataset;
    if (goQ !== undefined) at = Number(goQ);
    else if (act === 'retry') {
      state = { answers: {}, submitted: false };
      at = 0;
    } else if (act === 'submit') {
      const missing = quiz.findIndex((_, n) => !(n in state.answers));
      if (missing >= 0) {
        at = missing;
        renderQuiz();
        $('result').textContent = `Bạn chưa trả lời câu ${missing + 1}.`;
        return;
      }
      state.submitted = true;
    }
    saveQuiz();
    renderQuiz();
  });

  /* ---------- Phím tắt ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if ($('lightbox').open) {
      if (e.key === 'ArrowLeft') turnPage(-1);
      if (e.key === 'ArrowRight') turnPage(1);
      return;
    }
    if (e.target.closest('input, textarea, select, .doc-text')) return;
    if ((e.key === ' ' || e.key === 'k') && !(e.key === ' ' && e.target.closest('button'))) togglePlay();
    else if (e.key === 'ArrowLeft') seek(position - 10);
    else if (e.key === 'ArrowRight') seek(position + 10);
    else if (e.key === '[') prevChapter();
    else if (e.key === ']') goChapter(current + 1);
    else if (e.key.toLowerCase() === 's') openLightbox();
    else return;
    e.preventDefault();
  });

  /* ---------- Khởi động ---------- */
  setView(store.get('view', 'split'));
  renderNotes();
  renderQuiz();
  render();

  if (position > 5 && position < duration - 1) {
    $('toastText').textContent = `Tiếp tục từ ${clock(position)}`;
    $('toast').hidden = false;
    setTimeout(() => { $('toast').hidden = true; }, 8000);
  }
  $('restartBtn').addEventListener('click', () => seek(0));
  $('toastClose').addEventListener('click', () => { $('toast').hidden = true; });

  $('timeTotal').textContent = clock(duration);
  $('totalQuestions').textContent = LESSON.quiz.length;
  $('totalMinutes').textContent = Math.round(duration / 60);
  $('track').setAttribute('aria-valuemax', duration);

  window.onYouTubeIframeAPIReady = createPlayer;
  const script = document.createElement('script');
  script.src = 'https://www.youtube.com/iframe_api';
  script.onerror = () => videoError('Không tải được trình phát YouTube. Hãy kiểm tra kết nối mạng.');
  document.head.append(script);
})();
