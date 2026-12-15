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
- `images/profile.jpg`는 Wikimedia Commons의 꽃다발 사진(Ronald Saunders, CC BY-SA 2.0)입니다. 본인 사진으로 바꾸면 `index.html`의 `alt`와 `js/data.js`의 `PROFILE_CREDIT`도 함께 수정하세요.
- 암환자 간호와 항암식단 카드는 `js/data.js`의 `detail`(소개, 주제별 항목, 참고 논문, 안내 문구)을 채우면 클릭 시 상세 창으로 열립니다. 난소암 항목은 PubMed 공개 논문 정리이며 의료 조언이 아닙니다.
- Contact 폼은 데모입니다. 실제 전송은 Formspree나 EmailJS 연동으로 확장할 수 있습니다.
- 건강, 영양 내용은 학습 기록이며 의료 조언이 아닙니다.

## 배운 점

- **이벤트 -> 상태 -> 렌더링:** 클릭이나 입력이 먼저 상태 객체를 바꾸고, `render` 함수가 그 상태만 보고 DOM을 다시 그립니다. 이 구조는 React의 상태와 렌더링 흐름의 기초입니다.
- **Flexbox와 Grid:** 한 줄로 늘어놓는 내비게이션은 Flexbox, 칸이 자동으로 늘고 줄어드는 카드 목록은 Grid(`auto-fit`, `minmax`)를 썼습니다.
- **async/await:** `fetch`를 `try/catch`로 감싸 로딩, 성공, 에러, 빈 상태를 각각 UI로 보여줍니다. 403은 별도 문구로 안내합니다.
