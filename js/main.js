// 흐름: 이벤트 → 상태 변경 → 화면 업데이트

const NAV_THRESHOLD = 60;      // 이 값 이상 스크롤하면 네비게이션 색 변경
const TOP_THRESHOLD = 300;     // 이 값 이상 스크롤하면 맨 위로 버튼 표시
const REVEAL_THRESHOLD = 0.2;  // 요소가 20% 보이면 나타남

const root = document.documentElement;
const header = document.querySelector('#header');
const menu = document.querySelector('#menu');
const menuToggle = document.querySelector('#menu-toggle');
const themeToggle = document.querySelector('#theme-toggle');
const topButton = document.querySelector('#to-top');

const state = {
  menuOpen: false,
  theme: localStorage.getItem('theme') === 'dark' ? 'dark' : 'light',
};

// ===== 1. 햄버거 메뉴 =====
const renderMenu = () => {
  const { menuOpen } = state;
  menu.classList.toggle('active', menuOpen);
  menuToggle.setAttribute('aria-expanded', String(menuOpen));
  menuToggle.setAttribute('aria-label', menuOpen ? '메뉴 닫기' : '메뉴 열기');
};

menuToggle.addEventListener('click', () => {
  state.menuOpen = !state.menuOpen;
  renderMenu();
});

// ===== 2. 부드러운 스크롤 =====
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;

    event.preventDefault();
    state.menuOpen = false;
    renderMenu();
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ===== 3, 4. 스크롤에 따른 네비게이션과 맨 위로 버튼 =====
const renderScroll = () => {
  const { scrollY } = window;
  header.classList.toggle('scrolled', scrollY >= NAV_THRESHOLD);
  topButton.classList.toggle('show', scrollY >= TOP_THRESHOLD);
};

window.addEventListener('scroll', renderScroll);

topButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== 5. 다크 모드 =====
const renderTheme = () => {
  const { theme } = state;
  root.dataset.theme = theme;
  themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
};

themeToggle.addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', state.theme);
  renderTheme();
});

// ===== 6. 스크롤 애니메이션 =====
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.add('visible');
      // 애니메이션이 끝나면 클래스를 지워 원래 hover 효과만 남김
      target.addEventListener('transitionend', () => target.classList.remove('reveal', 'visible'), { once: true });
      observer.unobserve(target); // 한 번 나타나면 관찰 종료
    });
  },
  { threshold: REVEAL_THRESHOLD }
);

// 키가 큰 섹션 전체는 20%가 한 화면에 안 들어올 수 있어, 작은 요소를 관찰
document
  .querySelectorAll('section h2, #about img, #about article, #skills ul, #contact-form')
  .forEach((element) => {
    element.classList.add('reveal');
    observer.observe(element);
  });

// ===== 7. 폼 유효성 검사 =====
const form = document.querySelector('#contact-form');
const fields = document.querySelectorAll('#contact-form input, #contact-form textarea');
const successMessage = document.querySelector('#form-success');
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 값 하나를 검사해 에러 문장을 돌려줌 (정상이면 빈 문자열)
const validate = ({ name, value }) => {
  const text = value.trim();
  if (!text) return '필수 입력 항목입니다.';
  if (name === 'email' && !EMAIL_PATTERN.test(text)) return '이메일 형식이 올바르지 않습니다. (예: me@example.com)';
  return '';
};

const renderError = (field, message) => {
  document.querySelector(`#${field.id}-error`).textContent = message;
  field.setAttribute('aria-invalid', String(Boolean(message)));
};

fields.forEach((field) => {
  field.addEventListener('input', () => {
    successMessage.textContent = '';
    // 이미 에러가 보이는 칸만 입력 중에 다시 검사
    if (field.getAttribute('aria-invalid') === 'true') renderError(field, validate(field));
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  successMessage.textContent = '';

  const results = [...fields].map((field) => ({ field, message: validate(field) }));
  results.forEach(({ field, message }) => renderError(field, message));

  const invalid = results.filter(({ message }) => message);
  if (invalid.length > 0) {
    invalid[0].field.focus();
    return;
  }

  form.reset();
  successMessage.textContent = '입력이 확인되었습니다. 감사합니다!';
});

// ===== 8. GitHub 저장소 (loading → success / empty / error) =====
const REPOS_URL = 'https://api.github.com/users/kongmisoon/repos?sort=updated&per_page=100';
const projectList = document.querySelector('#project-list');
const projects = { status: 'loading', repos: [] };

// API에서 받은 글자가 HTML 태그로 해석되지 않게 바꿈
const escapeHtml = (text) =>
  String(text).replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

const createCard = ({ name, description, language, stargazers_count: stars, html_url: url }) => `
  <article>
    <h3><a href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(name)}</a></h3>
    <p>${escapeHtml(description ?? '설명이 없습니다.')}</p>
    <p class="meta">${escapeHtml(language ?? '언어 정보 없음')} · ★ ${stars}</p>
  </article>`;

const views = {
  loading: () => '<div class="status"><div class="spinner"></div><p>로딩 중...</p></div>',
  error: () => `
    <div class="status">
      <p>프로젝트를 불러올 수 없습니다.</p>
      <button type="button" class="retry">다시 시도</button>
    </div>`,
  empty: () => '<p class="status">표시할 프로젝트가 없습니다.</p>',
  success: ({ repos }) => repos.map(createCard).join(''),
};

const renderProjects = () => {
  projectList.innerHTML = views[projects.status](projects);
};

const loadProjects = async () => {
  projects.status = 'loading';
  renderProjects();

  try {
    const response = await fetch(REPOS_URL);
    // fetch는 403, 404를 에러로 던지지 않으므로 직접 확인
    if (!response.ok) throw new Error(`GitHub API ${response.status}`);

    projects.repos = await response.json();
    projects.status = projects.repos.length ? 'success' : 'empty';
  } catch (error) {
    console.warn(error);
    projects.status = 'error';
  }

  renderProjects();
};

// 다시 시도 버튼은 나중에 생기므로 부모 요소에서 클릭을 받음
projectList.addEventListener('click', (event) => {
  if (event.target.closest('.retry')) loadProjects();
});

// ===== 처음 화면 =====
renderTheme();
renderScroll();
loadProjects();
