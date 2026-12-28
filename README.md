# MNEME — 기억의 불확실성

기억과 지각의 신뢰성을 질문하는 인터랙티브 디지털 아트 프로젝트입니다.

## 실행
`index.html`을 브라우저에서 열거나 GitHub Pages로 배포합니다. 빌드 과정이나 프레임워크는 필요하지 않습니다.

## GitHub Pages
1. 저장소 최상위(root)에 `index.html`, `style.css`, `script.js`, `README.md`를 업로드합니다.
2. Settings → Pages로 이동합니다.
3. Deploy from a branch를 선택하고 `main` / `/ (root)`를 지정한 뒤 저장합니다.

## 경험 요소
- 문구, 기억 조각, 기록 보관소가 시간에 따라 불규칙하게 교체됩니다.
- 캔버스 배경과 추상 형상이 계속 변형됩니다.
- 마우스 움직임과 클릭이 지각 장면에 영향을 줍니다.
- 사운드는 Web Audio API로 실시간 합성하며, 사용자가 직접 켜야 재생됩니다.
- 관람자의 문장은 해당 브라우저의 localStorage에만 저장됩니다. 외부 서버로 전송되지 않습니다.
- `prefers-reduced-motion` 설정을 존중합니다.

## 사운드
외부 음악 파일이나 기존 곡을 사용하지 않습니다. 사인파, 저역 필터링 노이즈, 느린 변조와 딜레이를 조합해 생성하는 오리지널 앰비언트 사운드입니다. 기기와 브라우저에 따라 소리가 다르게 들릴 수 있습니다.

## 편집
텍스트는 `script.js`의 `phrases`, `fragments`, `questions`, `archiveLines` 배열에서 수정할 수 있습니다. 색상은 `style.css` 상단의 CSS 변수에서 변경합니다.
