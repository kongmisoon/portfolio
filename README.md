# KONG MISOON 포트폴리오

요리, 건강, 여행, 독서로 나를 소개하는 반응형 웹페이지입니다.
외부 라이브러리 없이 HTML, CSS, JavaScript만 사용했습니다.

## 배포 URL

https://kongmisoon.github.io/portfolio/

## 주요 기능

- 반응형 레이아웃 (모바일 퍼스트, 768px · 1024px)
- 햄버거 메뉴, 부드러운 스크롤, 맨 위로 버튼
- 다크 모드 (localStorage에 저장)
- 스크롤 애니메이션 (Intersection Observer)
- 문의 폼 유효성 검사 (실제 전송은 하지 않음)
- GitHub API 저장소 목록 (로딩 · 성공 · 에러 · 빈 상태)

## 기준값

| 항목 | 값 |
|---|---|
| 네비게이션 배경 변경 | 스크롤 60px 이상 |
| 맨 위로 버튼 표시 | 스크롤 300px 이상 |
| Intersection Observer threshold | 0.2 |

## 상태 → 렌더링 흐름

| 이벤트 | 상태 | 화면 업데이트 |
|---|---|---|
| 테마 버튼 클릭 | `state.theme` | `renderTheme()` |
| 햄버거 버튼 클릭 | `state.menuOpen` | `renderMenu()` |
| 페이지 열기 · 다시 시도 | `projects.status` | `renderProjects()` |
| 폼 입력 · 제출 | 입력값 검사 결과 | `renderError()` |

## 폴더 구조

```text
index.html
css/style.css
js/main.js
images/
```

## 실행 방법

VS Code에서 이 폴더를 열고 `index.html`을 Live Server로 실행합니다.

## 스크린샷

`images/` 폴더에 아래 파일을 추가합니다.

| 데스크톱 | 모바일 | 다크 모드 |
|---|---|---|
| ![데스크톱 화면](images/screenshot-desktop.png) | ![모바일 화면](images/screenshot-mobile.png) | ![다크 모드 화면](images/screenshot-dark.png) |
