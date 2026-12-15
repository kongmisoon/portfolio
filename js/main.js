// ==========================================================
// 흐름: 사용자 이벤트 -> 상태 변경 -> render 함수가 DOM 갱신
// 상태는 아래 4곳에 있다: themeState, archiveState, projectState, formState
// 이벤트는 모두 addEventListener로 연결한다. HTML에 인라인 이벤트 속성을 쓰지 않아 동작이 이 파일 한곳에 모인다.
// 다시 그려지는 목록(카드, 필터)은 부모 요소 하나에 리스너를 달아 위임한다.
// 자식은 render 때마다 새로 만들어지므로 자식에 직접 달면 사라지기 때문이다.
// ==========================================================

// ----- 설정값 (README에도 명시) -----
const GITHUB_USER = 'Kongmisoon';
// Projects 섹션에서 숨길 저장소 (저장소 자체는 그대로 둔다)
const HIDDEN_REPOS = new Set(['3-2', '2-3-wedding-webpage', 'cody2-1', '-', 'my-prompt-manager']);
const NAV_SCROLL_THRESHOLD = 60;    // px: 이상이면 내비 배경 변경
const SCROLL_TOP_THRESHOLD = 300;   // px: 이상이면 맨 위 버튼 표시
const REVEAL_THRESHOLD = 0.2;       // Intersection Observer

// ----- 공통 도구 -----
const root = document.documentElement;
root.classList.add('js');

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const escapeHTML = (value = '') =>
  String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

// ==========================================================
// 1. 다크 모드: 이벤트(click) -> themeState -> renderTheme
// ==========================================================
const themeToggle = $('.theme-toggle');
const themeLabel = $('.theme-toggle-label');
const plate = document.createElement('div');
plate.className = 'plate';
plate.setAttribute('aria-hidden', 'true');
document.body.append(plate);

const readSavedTheme = () => {
  try {
    const saved = localStorage.getItem('theme');
    return saved === 'light' || saved === 'dark' ? saved : null;
  } catch {
    return null;
  }
};
const systemTheme = () => (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

const themeState = { theme: readSavedTheme() ?? systemTheme() };

const renderTheme = () => {
  const { theme } = themeState;
  root.dataset.theme = theme;
  themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
  themeLabel.textContent = theme === 'dark' ? '라이트 모드' : '다크 모드';
};

// 판이 화면을 덮는 순간(350ms)에 상태를 화면에 반영한다
const sweepThen = (apply) => {
  if (prefersReducedMotion) {
    apply();
    return;
  }
  plate.classList.remove('sweep');
  void plate.offsetWidth; // 애니메이션 재시작
  plate.classList.add('sweep');
  setTimeout(apply, 350);
};

themeToggle.addEventListener('click', () => {
  themeState.theme = themeState.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', themeState.theme); } catch { /* 저장 실패는 무시 */ }
  sweepThen(renderTheme);
});
renderTheme();

// ==========================================================
// 2. 내비게이션: 햄버거, 부드러운 스크롤, 스크롤 반응
// ==========================================================
const header = $('.site-header');
const navToggle = $('.nav-toggle');
const navMenu = $('#nav-menu');
const scrollTopBtn = $('.scroll-top');

const setMenu = (open) => {
  navMenu.classList.toggle('active', open);
  navToggle.classList.toggle('active', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
};

navToggle.addEventListener('click', () => setMenu(!navMenu.classList.contains('active')));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

$$('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const id = link.getAttribute('href');
    const target = id === '#top' ? document.body : $(id);
    if (!target) return;
    event.preventDefault();
    setMenu(false);
    target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
  });
});

const onScroll = () => {
  const { scrollY } = window;
  header.classList.toggle('scrolled', scrollY >= NAV_SCROLL_THRESHOLD);
  scrollTopBtn.classList.toggle('visible', scrollY >= SCROLL_TOP_THRESHOLD);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
});

// ==========================================================
// 3. Hero: 마우스를 따라 두 잉크의 겹침이 움직인다
// ==========================================================
const hero = $('.hero');
const heroTitle = $('.hero-title');

if (!prefersReducedMotion) {
  hero.addEventListener('pointermove', (event) => {
    const { innerWidth, innerHeight } = window;
    heroTitle.style.setProperty('--mx', ((event.clientX / innerWidth - 0.5) * 36).toFixed(1));
    heroTitle.style.setProperty('--my', ((event.clientY / innerHeight - 0.5) * 24).toFixed(1));
  });
  hero.addEventListener('pointerleave', () => {
    heroTitle.style.setProperty('--mx', 6);
    heroTitle.style.setProperty('--my', 4);
  });
}

// ==========================================================
// 4. 스크롤 애니메이션 (Intersection Observer)
// ==========================================================
const revealTargets = $$('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.add('is-visible');
      obs.unobserve(target);
    });
  }, { threshold: REVEAL_THRESHOLD });
  revealTargets.forEach((el) => observer.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add('is-visible'));
}

// ==========================================================
// 5. Archive 필터: 클릭 -> archiveState.category -> renderArchive
// ==========================================================
const archiveFilters = $('#archive-filters');
const archiveList = $('#archive-list');
const archiveCount = $('#archive-count');
const archiveState = { category: 'all', openId: null };

const categoryLabel = (id) => CATEGORIES.find((c) => c.id === id)?.label ?? id;

const archiveCardHTML = ({ id, category, date, title, summary, tags, image, imageAlt, detail }) => `
  <article class="archive-card${detail ? ' has-detail' : ''}" data-category="${escapeHTML(category)}"${detail ? ` data-id="${id}"` : ''}>
    <div class="archive-thumb">
      ${image
        ? `<img src="${escapeHTML(image)}" alt="${escapeHTML(imageAlt ?? title)}" loading="lazy">`
        : '<div class="archive-art" aria-hidden="true"></div>'}
      <div class="archive-thumb-text">
        <span class="archive-cat">${escapeHTML(categoryLabel(category))}</span>
        <h3>${escapeHTML(title)}</h3>
      </div>
    </div>
    <div class="archive-body">
      <time>${escapeHTML(date)}</time>
      <p>${escapeHTML(summary)}</p>
      <ul class="tag-list">
        ${tags.map((tag) => `<li class="tag">#${escapeHTML(tag)}</li>`).join('')}
      </ul>
      ${detail ? `<button class="archive-more" type="button" data-id="${id}" aria-haspopup="dialog">주제별 정리 보기</button>` : ''}
    </div>
  </article>`;

const renderArchive = () => {
  const { category } = archiveState;

  archiveFilters.innerHTML = CATEGORIES.map(({ id, label }) => {
    const count = id === 'all' ? ARCHIVE_ENTRIES.length : ARCHIVE_ENTRIES.filter((e) => e.category === id).length;
    return `<button class="filter-btn" type="button" data-category="${id}" aria-pressed="${id === category}">${label} ${count}</button>`;
  }).join('');

  const visible = category === 'all'
    ? ARCHIVE_ENTRIES
    : ARCHIVE_ENTRIES.filter((entry) => entry.category === category);

  archiveCount.textContent = `${categoryLabel(category)} 기록 ${visible.length}개`;
  archiveList.innerHTML = visible.length
    ? visible.map(archiveCardHTML).join('')
    : `<div class="state-box"><h3>해당 분야의 기록이 아직 없습니다</h3><p>다른 분야를 선택하거나, 새 기록이 올라올 때까지 기다려 주세요.</p></div>`;
};

archiveFilters.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');
  if (!button) return;
  archiveState.category = button.dataset.category;
  renderArchive();
  $(`.filter-btn[data-category="${archiveState.category}"]`, archiveFilters)?.focus();
});
renderArchive();

// 주제별 정리: 카드 클릭 -> archiveState.openId -> renderArchiveDetail
const archiveDialog = $('#archive-dialog');
const archiveDialogBody = $('#archive-dialog-body');
let lastOpener = null;

const detailHTML = ({ title, category, detail: { intro, sections, sources, note } }) => `
  <header class="dialog-head">
    <div>
      <p class="dialog-cat">${escapeHTML(categoryLabel(category))}</p>
      <h3 id="archive-dialog-title">${escapeHTML(title)}</h3>
    </div>
    <button class="dialog-close" type="button" data-close aria-label="닫기">닫기</button>
  </header>
  <p class="dialog-intro">${escapeHTML(intro)}</p>
  ${sections.map(({ heading, items }) => `
    <section class="dialog-section">
      <h4>${escapeHTML(heading)}</h4>
      <ul>${items.map((item) => `<li>${escapeHTML(item)}</li>`).join('')}</ul>
    </section>`).join('')}
  ${sources ? `
    <section class="dialog-section">
      <h4>참고한 논문 (PubMed)</h4>
      <ul>${sources.map(({ label, url }) => `<li><a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)}</a></li>`).join('')}</ul>
    </section>` : ''}
  <p class="dialog-note">${escapeHTML(note)}</p>`;

const renderArchiveDetail = () => {
  const entry = ARCHIVE_ENTRIES.find(({ id }) => id === archiveState.openId);
  if (!entry) {
    if (archiveDialog.open) archiveDialog.close();
    return;
  }
  archiveDialogBody.innerHTML = detailHTML(entry);
  if (!archiveDialog.open) archiveDialog.showModal();
  archiveDialog.scrollTop = 0;
};

archiveList.addEventListener('click', (event) => {
  const card = event.target.closest('.archive-card.has-detail');
  if (!card || event.target.closest('a')) return;
  lastOpener = card.querySelector('.archive-more');
  archiveState.openId = Number(card.dataset.id);
  renderArchiveDetail();
});

archiveDialog.addEventListener('click', (event) => {
  // 닫기 버튼, 또는 창 바깥(배경) 클릭
  if (event.target.closest('[data-close]') || event.target === archiveDialog) {
    archiveState.openId = null;
    renderArchiveDetail();
  }
});

archiveDialog.addEventListener('close', () => {   // Esc 키로 닫힌 경우도 상태를 맞춘다
  archiveState.openId = null;
  lastOpener?.focus();
});

// 사진 출처 (CC BY, CC BY-SA 라이선스는 작가와 라이선스 표기가 필요하다)
const creditsList = $('#credits-list');
creditsList.innerHTML = [{ title: '소개 대표 사진', credit: PROFILE_CREDIT }, ...ARCHIVE_ENTRIES]
  .filter(({ credit }) => credit)
  .map(({ title, credit: { author, license, url } }) => `
    <li>
      <span>${escapeHTML(title)}</span>
      <a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(author)}, ${escapeHTML(license)}</a>
    </li>`)
  .join('');

// ==========================================================
// 6. Projects: fetch -> projectState.status -> renderProjects
//    status: loading | success | error | empty
// ==========================================================
const projectArea = $('#project-area');
const projectFilters = $('#project-filters');
const projectState = { status: 'loading', repos: [], language: 'all', message: '' };

const ALL = 'all';
const NO_LANGUAGE = '기타';
const langOf = ({ language }) => language ?? NO_LANGUAGE;
const formatDate = (iso) => new Date(iso).toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' });

const projectCardHTML = (repo) => {
  const { name, description, html_url, stargazers_count, updated_at } = repo;
  const lang = langOf(repo);
  const langClass = `lang-${lang.toLowerCase().replace(/[^a-z]/g, '') || 'other'}`;
  return `
    <article class="project-card ${langClass}">
      <h3><a href="${escapeHTML(html_url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(name)}</a></h3>
      <p>${description ? escapeHTML(description) : '설명이 아직 없습니다.'}</p>
      <div class="project-meta">
        <span><strong>${escapeHTML(lang)}</strong></span>
        <span>별 ${stargazers_count}</span>
        <span>${formatDate(updated_at)} 업데이트</span>
      </div>
    </article>`;
};

const renderProjectFilters = () => {
  const { status, repos, language } = projectState;
  if (status !== 'success') {
    projectFilters.innerHTML = '';
    return;
  }
  const languages = [ALL, ...new Set(repos.map(langOf))];
  projectFilters.innerHTML = languages.map((lang) => {
    const label = lang === ALL ? '전체' : lang;
    return `<button class="filter-btn" type="button" data-language="${escapeHTML(lang)}" aria-pressed="${lang === language}">${escapeHTML(label)}</button>`;
  }).join('');
};

const renderProjects = () => {
  const { status, repos, language, message } = projectState;
  renderProjectFilters();

  if (status === 'loading') {
    projectArea.innerHTML = `
      <div class="state-box" role="status">
        <div class="spinner" aria-hidden="true"></div>
        <p>프로젝트를 불러오는 중...</p>
      </div>`;
    return;
  }

  if (status === 'error') {
    projectArea.innerHTML = `
      <div class="state-box" role="alert">
        <h3>프로젝트를 불러올 수 없습니다</h3>
        <p>${escapeHTML(message)}</p>
        <button class="btn btn-primary" type="button" data-action="retry">다시 시도</button>
      </div>`;
    return;
  }

  if (status === 'empty') {
    projectArea.innerHTML = `
      <div class="state-box">
        <h3>표시할 프로젝트가 없습니다</h3>
        <p>GitHub에 공개 저장소가 올라오면 이곳에 나타납니다.</p>
      </div>`;
    return;
  }

  const visible = language === ALL ? repos : repos.filter((repo) => langOf(repo) === language);
  projectArea.innerHTML = `<div class="project-grid">${visible.map(projectCardHTML).join('')}</div>`;
};

const errorMessageFor = (error) => {
  if (error.status === 403) return 'GitHub 요청 한도(시간당 60회)에 도달했습니다. 잠시 후 다시 시도해 주세요.';
  if (error.status === 404) return `GitHub 사용자 "${GITHUB_USER}"를 찾을 수 없습니다.`;
  if (error.status) return `GitHub 서버 응답에 문제가 있습니다. (오류 코드 ${error.status})`;
  return '네트워크 연결을 확인한 뒤 다시 시도해 주세요.';
};

const loadProjects = async () => {
  projectState.status = 'loading';
  renderProjects();

  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=30`);
    if (!response.ok) {
      const error = new Error(`HTTP ${response.status}`);
      error.status = response.status;
      throw error;
    }
    const data = await response.json();
    projectState.repos = data.filter(({ fork, name }) => !fork && !HIDDEN_REPOS.has(name));
    projectState.language = ALL;
    projectState.status = projectState.repos.length ? 'success' : 'empty';
  } catch (error) {
    projectState.status = 'error';
    projectState.message = errorMessageFor(error);
  }
  renderProjects();
};

projectArea.addEventListener('click', (event) => {
  if (event.target.closest('[data-action="retry"]')) loadProjects();
});
projectFilters.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');
  if (!button) return;
  projectState.language = button.dataset.language;
  renderProjects();
  [...projectFilters.querySelectorAll('.filter-btn')].find((b) => b.dataset.language === projectState.language)?.focus();
});
loadProjects();

// ==========================================================
// 7. 폼: 입력(input/blur/submit) -> formState.errors -> renderFormErrors
// ==========================================================
const form = $('#contact-form');
const successMessage = $('#form-success');
const fieldNames = ['name', 'email', 'topic', 'message'];

const validators = {
  name: (value) => (value.trim() ? '' : '이름을 입력해 주세요.'),
  email: (value) => {
    if (!value.trim()) return '이메일을 입력해 주세요.';
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) ? '' : '이메일 형식이 올바르지 않습니다. 예: name@example.com';
  },
  topic: (value) => (value ? '' : '문의 종류를 선택해 주세요.'),
  message: (value) => (value.trim().length >= 10 ? '' : '메시지는 10자 이상 입력해 주세요.'),
};

const formState = { errors: {}, touched: new Set(), submitted: false };

const renderFormErrors = () => {
  fieldNames.forEach((fieldName) => {
    const input = form.elements[fieldName];
    const errorEl = $(`#${fieldName}-error`);
    const error = formState.errors[fieldName] ?? '';
    errorEl.textContent = error;
    input.setAttribute('aria-invalid', String(Boolean(error)));
  });
};

const validateField = (fieldName) => {
  formState.errors[fieldName] = validators[fieldName](form.elements[fieldName].value);
};

fieldNames.forEach((fieldName) => {
  const input = form.elements[fieldName];
  // select는 값이 바뀔 때 input 대신 change도 발생하므로 둘 다 같은 흐름으로 처리한다
  const onChange = () => {
    successMessage.textContent = '';
    if (formState.submitted || formState.touched.has(fieldName)) {
      validateField(fieldName);
      renderFormErrors();
    }
  };
  input.addEventListener('input', onChange);
  input.addEventListener('change', onChange);
  input.addEventListener('blur', () => {
    formState.touched.add(fieldName);
    validateField(fieldName);
    renderFormErrors();
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  formState.submitted = true;
  fieldNames.forEach(validateField);
  renderFormErrors();

  const firstInvalid = fieldNames.find((fieldName) => formState.errors[fieldName]);
  if (firstInvalid) {
    form.elements[firstInvalid].focus();
    successMessage.textContent = '';
    return;
  }

  // 데모: 실제 전송은 하지 않는다. (보너스: Formspree/EmailJS 연동 가능)
  const { name } = Object.fromEntries(new FormData(form));
  successMessage.textContent = `${name}님, 입력이 확인되었습니다. 지금은 데모 폼이라 실제로 전송되지는 않습니다.`;
  form.reset();
  formState.errors = {};
  formState.touched.clear();
  formState.submitted = false;
  renderFormErrors();
});

// ----- 푸터 연도 -----
$('#year').textContent = new Date().getFullYear();
