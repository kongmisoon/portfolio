# Kongmisoon: 포트폴리오 겸 아카이브

마음을 듣고, 몸을 살피고, 식탁을 차리는 사람의 개인 브랜딩 페이지입니다. 배움에서 멈추지 않고 곁에서, 식탁 위에서 실천한 기록을 담았습니다.
상담심리, 암환자 간호, 요양보호, 식품영양을 공부하며 정리한 기록(Archive)과 GitHub 프로젝트를 한곳에 모았습니다.

- 배포 URL: https://kongmisoon.github.io/portfolio/
- 저장소: https://github.com/Kongmisoon/portfolio

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱 화면](images/screenshot-desktop.png) | ![모바일 화면](images/screenshot-mobile.png) | ![다크 모드 화면](images/screenshot-dark.png) |

## 사용 기술

순수 HTML, CSS, JavaScript만 사용했습니다. 외부 라이브러리는 없고, 웹 폰트(Bricolage Grotesque, Pretendard)만 불러옵니다.

## 폴더 구조

```
index.html        메인 페이지 (시맨틱 마크업)
css/style.css     스타일 (CSS 변수, 다크 모드, 반응형)
js/data.js        Archive 샘플 데이터
js/main.js        인터랙션, 상태 관리, API 연동
images/           프로필, 파비콘
```

HTML, CSS, JS를 파일로 나눈 이유는 역할이 달라서입니다.

- `index.html`: 내용과 구조만 담습니다. 스타일과 동작은 넣지 않습니다(인라인 `style`, `onclick` 없음).
- `css/style.css`: 모양만 담당합니다. 색과 간격은 변수로 한곳에서 바꿉니다.
- `js/data.js`: 글과 사진 같은 내용 데이터만 담습니다. 내용을 바꿀 때 동작 코드는 건드리지 않아도 됩니다.
- `js/main.js`: 동작과 상태를 담당합니다. `data.js`를 먼저 읽도록 두 파일 모두 `defer`로 불러옵니다.

## 기능 임계값

| 기능 | 기준값 |
| --- | --- |
| 내비게이션 배경 변경 | 스크롤 60px 이상 |
| 맨 위로 버튼 표시 | 스크롤 300px 이상 |
| 스크롤 애니메이션 (Intersection Observer threshold) | 0.2 |
| 반응형 브레이크포인트 | 768px, 1024px |

## 상태 -> 렌더링 흐름

| 사용자 이벤트 | 바뀌는 상태 | 화면 변화 |
| --- | --- | --- |
| 다크 모드 버튼 클릭 | `themeState.theme` | `data-theme` 변경, localStorage 저장 |
| 페이지 로드, 다시 시도 클릭 | `projectState.status` (loading, success, error, empty) | Projects 영역 교체 |
| 입력, blur, 제출 | `formState.errors` | 필드별 에러 메시지 표시와 숨김 |
| Archive, 언어 필터 클릭 | `archiveState.category`, `projectState.language` | 목록 재렌더링 (`filter` + `map`) |

## 설계 결정과 이유

### 시맨틱 태그를 고른 기준

div 대신 의미가 있는 태그를 써서, 스크린리더와 검색 엔진이 페이지 구조를 읽을 수 있게 했습니다.

| 태그 | 쓴 곳 | 고른 이유 |
| --- | --- | --- |
| `header` | 사이트 상단 | 로고와 메뉴를 묶는 머리말 영역입니다. |
| `nav` | 주 메뉴 | 페이지 안 이동 링크 모음입니다. `aria-label="주 메뉴"`로 다른 내비게이션과 구분합니다. |
| `main` | 본문 전체 | 문서에서 하나뿐인 핵심 내용입니다. 키보드와 스크린리더 사용자가 반복되는 머리말을 건너뛰고 바로 갈 수 있습니다. |
| `section` | Hero, About, Archive, Skills, Projects, Contact | 제목(`h2`)이 있는 주제 단위입니다. `aria-labelledby`로 제목과 연결했습니다. |
| `article` | Archive 카드, 프로젝트 카드, 스킬 블록 | 따로 떼어 놓아도 읽히는 독립 단위입니다. |
| `figure` | 소개 사진 | 설명이 필요한 이미지를 하나로 묶습니다. |
| `dialog` | 학습 기록 상세 창 | 열면 뒤 화면이 잠기고 Esc로 닫히는 동작을 브라우저가 기본 제공합니다. |
| `footer` | 맨 아래 | 저작권과 사진 출처 같은 부가 정보입니다. |
| `button`, `a` | 곳곳 | 동작(필터, 토글)은 `button`, 이동은 `a`로 나눴습니다. 키보드 조작이 기본으로 됩니다. |

### 이벤트는 `addEventListener`로, 목록은 이벤트 위임으로

- **`addEventListener`를 쓴 이유:** 과제 규칙인 `onclick` 같은 인라인 속성을 쓰지 않기 위해서이고, HTML과 동작 코드를 분리하면 어디서 무엇이 실행되는지 `main.js` 한곳에서 찾을 수 있어 유지보수가 쉽습니다. 한 요소에 리스너를 여러 개 붙일 수 있고, `scroll`에는 `{ passive: true }`를 지정해 스크롤 성능을 지킵니다.
- **이벤트 위임을 쓴 이유:** Archive 목록, 프로젝트 목록, 필터 버튼은 `innerHTML`로 다시 그려집니다. 카드마다 리스너를 달면 다시 그릴 때마다 사라지거나 중복되므로, 사라지지 않는 부모 요소(`archiveList`, `projectArea`, `projectFilters`) 하나에 리스너를 달고 `event.target.closest()`로 어떤 카드나 버튼인지 찾습니다. 리스너 수가 줄고, 카드가 늘어도 코드를 바꿀 필요가 없습니다.

### 모바일 퍼스트를 택한 이유

- 기본 CSS는 좁은 화면(한 열)을 기준으로 쓰고, `@media (min-width: 768px)`와 `(min-width: 1024px)`에서 열 수와 여백을 점진적으로 늘렸습니다.
- **점진적 확장:** 가장 단순한 레이아웃에서 시작해 화면이 넓어질 때만 규칙을 추가하므로, 큰 화면 규칙을 작은 화면에서 되돌리는 코드가 필요 없습니다.
- **성능:** 모바일은 연결과 기기 성능이 더 제한적이라 불필요한 규칙을 덜 적용하는 쪽이 유리합니다. 이 페이지는 이미지도 `loading="lazy"`로 불러옵니다.
- **이용 환경:** 링크를 휴대폰으로 여는 경우가 많아, 가장 자주 쓰일 화면을 기본값으로 삼았습니다.

### 레이아웃 선택 (Flexbox와 Grid)

| 컴포넌트 | 선택 | 이유 |
| --- | --- | --- |
| 내비게이션, 필터 버튼, 태그, 버튼 줄 | Flexbox | 한 줄로 늘어놓고 간격과 정렬을 맞추는 1차원 배치입니다. |
| Archive 카드 목록, 프로젝트 목록 | Grid (`auto-fit`, `minmax`) | 칸 수가 화면 폭에 맞춰 자동으로 바뀌는 2차원 배치입니다. 미디어쿼리 없이도 줄어듭니다. |
| 소개 섹션(사진과 글), 스킬 영역 | Grid | 기본은 한 열이고, 768px 이상에서 두 칸으로 나눕니다. 칸 폭을 정해 두어야 하는 배치라 `auto-fit` 대신 열을 직접 지정했습니다. |
| Archive 카드 안쪽 | Flexbox (세로) | 사진, 본문, 태그를 위에서 아래로 쌓고 태그를 맨 아래로 밀기 위해서입니다. |

### CSS 변수로 묶은 것

`:root`에 색(`--paper`, `--ink`, `--accent`, `--text`, `--muted`, `--line`), 글꼴(`--font-display`, `--font-body`), 간격(`--space-1`~`--space-5`), 크기(`--radius`, `--header-h`, `--content-w`)를 선언했습니다. 같은 값을 여러 곳에서 다시 쓰고, 다크 모드는 `[data-theme="dark"]`에서 색 변수 값만 바꾸면 전체가 함께 바뀌게 하려는 목적입니다.

### 다크 모드가 복원되는 순서

1. 페이지가 로드되면 `localStorage`의 `theme` 값(`light` 또는 `dark`)을 읽습니다.
2. 저장된 값이 없으면 시스템 설정(`prefers-color-scheme`)을 따릅니다.
3. 그 값이 `themeState.theme`에 들어가고 `renderTheme()`이 `data-theme` 속성과 버튼 문구를 바꿉니다.
4. 버튼을 누르면 `themeState`가 바뀌고, `localStorage`에 저장한 뒤 다시 `renderTheme()`을 호출합니다. 새로고침해도 같은 값이 복원됩니다.

### 인터랙션 세 가지와 동작 조건

| 인터랙션 | 동작 조건 |
| --- | --- |
| 햄버거 메뉴 | 버튼을 누르면 `active` 클래스가 토글됩니다. Esc 키나 메뉴 링크를 누르면 닫힙니다. 좁은 화면에서만 보입니다. |
| 맨 위로 버튼 | 스크롤이 300px 이상이면 나타나고, 누르면 부드럽게 맨 위로 올라갑니다. |
| 스크롤 애니메이션 | 요소가 화면에 20%(threshold 0.2) 이상 보이면 `is-visible`을 붙이고 관찰을 끝냅니다(한 번만 실행). |
| 내비게이션 스타일 | 스크롤이 60px 이상이면 `scrolled` 클래스가 붙어 배경이 바뀝니다. |

움직임을 줄이는 설정(`prefers-reduced-motion`)이 켜져 있으면 부드러운 스크롤과 전환 효과를 쓰지 않습니다.

### Projects 상태별 화면

| 상태 | 화면 |
| --- | --- |
| `loading` | 스피너와 "프로젝트를 불러오는 중..." |
| `success` | 언어 필터 버튼과 저장소 카드 목록 |
| `error` | 오류 원인 문구와 "다시 시도" 버튼 (403은 요청 한도, 404는 사용자 없음, 그 밖은 서버/네트워크 문구) |
| `empty` | "표시할 프로젝트가 없습니다" 안내 |

`loadProjects()`는 `try` 안에서 응답을 확인해 성공이면 `success`나 `empty`로, `catch`로 들어오면 `error`로 상태를 바꾼 뒤 `renderProjects()`를 한 번 호출합니다.

### 폼 검증 규칙

| 필드 | 규칙 | 오류 문구 |
| --- | --- | --- |
| 이름 | 공백만 있으면 안 됨 | 이름을 입력해 주세요. |
| 이메일 | 필수, `이름@도메인.2자 이상` 형식 | 이메일을 입력해 주세요. / 이메일 형식이 올바르지 않습니다. |
| 문의 종류 | 목록에서 하나를 선택해야 함 | 문의 종류를 선택해 주세요. |
| 메시지 | 공백 제외 10자 이상 | 메시지는 10자 이상 입력해 주세요. |

- **`change`:** 선택 칸은 값이 바뀔 때 `change`로 처리하고, 나머지 칸은 `input`으로 처리합니다.
- **`blur`:** 칸을 벗어나면 그 칸을 검사합니다.
- **`input`:** 이미 한 번 검사한 칸은 입력할 때마다 다시 검사해 바로 고쳐진 것을 보여줍니다.
- **`submit`:** 세 칸을 모두 검사하고, 틀린 첫 칸으로 포커스를 옮깁니다. 통과하면 성공 문구를 보여주고 폼을 초기화합니다.

### 상태가 화면을 바꾸는 순서

1. 이벤트가 발생합니다. (클릭, 입력, 페이지 로드)
2. 이벤트 처리 함수가 상태 객체(`themeState`, `archiveState`, `projectState`, `formState`)만 바꿉니다.
3. 해당 `render` 함수가 상태만 읽어서 DOM을 다시 그립니다.

| 이벤트 | 상태 변경 | 호출되는 렌더 |
| --- | --- | --- |
| 다크 모드 버튼 클릭 | `themeState.theme` | `renderTheme()` |
| Archive 분야 버튼 클릭 | `archiveState.category` | `renderArchive()` |
| Archive 카드 클릭 | `archiveState.openId` | `renderArchiveDetail()` |
| 프로젝트 언어 버튼 클릭 | `projectState.language` | `renderProjects()` |
| 페이지 로드, 다시 시도 클릭 | `projectState.status` | `renderProjects()` |
| 입력, blur, 제출 | `formState.errors` | `renderFormErrors()` |

배열 메서드의 위치도 나눴습니다. **필터링**은 `render` 함수 안에서 상태를 보고 `filter()`로 하고(Archive는 `category`, Projects는 `language`), 화면 문자열을 만드는 일은 `map()`이 카드 HTML 함수를 호출해서 합니다.

## 구현한 보너스

- Archive와 Projects 언어별 필터 (`array.filter()`)
- `prefers-color-scheme`로 시스템 다크 모드를 초기값으로 감지 (저장된 설정이 있으면 우선)

## 로컬 실행

VS Code에서 폴더를 열고 Live Server로 `index.html`을 실행합니다.
GitHub API는 인증 없이 시간당 60회까지 호출할 수 있으니, 짧은 시간에 반복 새로고침을 피하세요. 한도를 넘으면(403) 에러 상태 UI가 표시됩니다.

## GitHub Pages 배포

1. GitHub에서 새 저장소를 만들고 이 폴더의 파일을 올립니다.
2. 저장소의 Settings > Pages로 이동합니다.
3. Source를 `Deploy from a branch`, Branch를 `main`, 폴더를 `/ (root)`로 선택하고 Save를 누릅니다.
4. 1~2분 뒤 표시되는 URL로 접속해 모든 기능을 확인하고, 위 배포 URL 항목을 교체합니다.

## 내용 교체 안내

- Archive 사진은 Wikimedia Commons에서 가져왔고(CC BY, CC BY-SA, CC0, 퍼블릭 도메인), 작가와 라이선스는 페이지 푸터의 "사진 출처"에 표시됩니다. 사진을 바꾸면 `credit`도 함께 바꾸세요.
- Archive 타일에 사진을 넣으려면 `images/archive/`에 사진을 두고 `js/data.js` 항목에 `image`와 `imageAlt`를 추가합니다. 없으면 단색 바탕이 표시됩니다.
- `js/data.js`의 Archive 항목은 모두 **예시**입니다. 실제 공부한 내용으로 바꾸세요. 상담, 간호, 요양 관련 내용에는 대상자를 식별할 수 있는 정보를 넣지 않습니다.
- `images/profile.jpg`는 Wikimedia Commons의 허브차 사진(EDWIN010, CC0)입니다. 본인 사진으로 바꾸면 `index.html`의 `alt`와 `js/data.js`의 `PROFILE_CREDIT`도 함께 수정하세요.
- 암환자 간호와 항암식단 카드는 `js/data.js`의 `detail`(소개, 주제별 항목, 참고 논문, 안내 문구)을 채우면 클릭 시 상세 창으로 열립니다. 난소암 항목은 PubMed 공개 논문 정리이며 의료 조언이 아닙니다.
- Contact 폼은 데모입니다. 실제 전송은 Formspree나 EmailJS 연동으로 확장할 수 있습니다.
- 건강, 영양 내용은 학습 기록이며 의료 조언이 아닙니다.

## 배운 점

- **이벤트 -> 상태 -> 렌더링:** 클릭이나 입력이 먼저 상태 객체를 바꾸고, `render` 함수가 그 상태만 보고 DOM을 다시 그립니다. 이 구조는 React의 상태와 렌더링 흐름의 기초입니다.
- **Flexbox와 Grid:** 한 줄로 늘어놓는 내비게이션은 Flexbox, 칸이 자동으로 늘고 줄어드는 카드 목록은 Grid(`auto-fit`, `minmax`)를 썼습니다.
- **async/await:** `fetch`를 `try/catch`로 감싸 로딩, 성공, 에러, 빈 상태를 각각 UI로 보여줍니다. 403은 별도 문구로 안내합니다.
