# Changelog

## 2.3.0 — 2026-12-18 · 동작 줄이기 = 페이드 · 대비 증가 대응 (apple-design 감사 Phase 3)

- **동작 줄이기(`prefers-reduced-motion: reduce`) — 줄이기 ≠ 없애기.** base.css 가 모든 전환 · 애니메이션을 .01ms 로 만들어 드로어가 순간이동하고 메뉴 · 모달이 툭 튀어나왔다. → 전역 즉시는 그대로 두고(반복 애니메이션은 `animation-iteration-count: 1` 로 1회에서 정지 — .01ms 무한 반복이 매 프레임 깜빡일 수 있었다), components.css 툴팁 뒤의 같은 미디어 블록이 **나타남만 `--ag-dur` 페이드로 되살린다**: 메뉴 · 모달 패널 · 토스트 = `ag-fade`, 드로어 = transform 즉시 + opacity 전환, 툴팁 = 4px 미끄러짐 없이 opacity 만. 이동 · 확대 · 스프링(유리 알약 · 누름)은 즉시(apple-design §14).
- **대비 증가(`prefers-contrast: more`) — 유리 스킨.** 투명도 줄이기(1.15)보다 한 걸음 더: 유리 바탕 셋(크롬 · 오버레이 · **카드**) 불투명, 블러 · 메시 · 격자 · 광택 · 테두리 빛 없음, 유리 테두리 · 카드 테두리 = `--ag-border-strong`, 유리 하이라이트 선 빈 그림자. tokens.css 끝 블록에서 유리 토큰만 바꾸므로 스킨을 끈 화면은 그대로(check.py 가 다크 · 라이트에서 비교).
- `!important` 예외에 reduce 블록 둘을 적었다(CLAUDE.md) — 사용자 설정이 컴포넌트 규칙을 이겨야 하고, 되살림은 같은 `!important` 끼리 특이도로 이긴다.
- 예시: components **모션** 절에 "동작 줄이기 · 대비 증가 · 투명도 줄이기" 카드 — 지금 브라우저가 보내는 세 값을 배지로(켜짐은 액센트, OS 설정을 바꾸면 새로고침 없이 바뀜), 설정별로 바뀌는 것 · 확인할 곳 표, macOS 설정 경로와 Chrome Rendering 에뮬레이션 안내.
- check.py +2(2.3: 동작 줄이기에서 메뉴 · 토스트 · 모달 `ag-fade` 0.16s · 드로어 transform 즉시 + opacity 전환만 · 툴팁 opacity 만 · pulse 1회 / 대비 증가에서 유리 카드 · 상단 바 불투명 · 블러 · 메시 · 테두리 빛 없음 · 카드 테두리 = border-strong, 스킨 끈 화면 불변 — 다크 · 라이트). 251항목.
- 기존 마크업 영향 없음 — OS 설정을 켠 사용자에게만 달라진다.
- 버전 표기 넷 2.3.0. README 원칙 줄 · 유리 스킨 접근성 줄, CLAUDE.md 모션 · 테마 · 하지 않는 것.

## 2.2.0 — 2026-12-18 · 모션: 누름은 즉시(`--ag-dur-press`) · 유리 알약 스프링 넘침 ≈1% (apple-design 감사 Phase 2)

- **`--ag-dur-press: 100ms`** — 지속시간 토큰 넷째. 누르는 순간 전용으로, `:active` 규칙의 `transition-duration` 에만 쓴다 — 들어갈 때만 빠르고 놓으면 각 컴포넌트의 원래 전환으로 돌아온다(apple-design §1 "누르는 순간 반응"). 적용: `.ag-btn` · `.ag-provider`(translateY 1px) · `.ag-card--interactive`(hover 들림 해제), 유리 스킨 네비 · 세그먼트 · 탭 항목(scale .96)과 활성 알약(`::before` — 미끄러짐 transform · width 는 0.26s 그대로, scale 만 0.1s). 전에는 유리 알약 눌림이 260ms 스프링이라 손을 뗄 즈음에야 다 눌렸다.
- **`--ag-ease-spring` 넘침 ≈10% → ≈1%** — 1.18 의 `cubic-bezier(.34, 1.56, .64, 1)` 은 easeOutBack 계열이라 모멘텀 없는 탭 · 방향키 선택에도 튀었다. Apple 기본은 넘침 없는 임계 감쇠, 바운스는 플릭 같은 모멘텀 제스처에만(§4). 감쇠비 0.826(넘침 1.0%) 스프링을 24구간 `linear()` 로 표본 — 봉우리는 지속시간의 62%, 끝에서 오차 0.1% 안. `linear()` 를 모르는 브라우저는 같은 넘침의 `cubic-bezier(.2, .9, .4, 1.055)`(최대 1.0098) — 기본값으로 두고 `@supports (transition-timing-function: linear(0, 1))` 에서 바꾼다(사용자 정의 속성은 사용처에서야 유효성을 보므로).
- 예시: components **모션** 절 — 지속시간 표에 `--ag-dur-press`, "느리게 보기 ×6" 이 넷 다 늘림(press 600ms), 새 카드 "누름 · 알약 스프링"(버튼 · 세그먼트(radiogroup) · 네비 + 유리 스킨 켜기 / 끄기 버튼).
- check.py +1(2.2: 토큰 100ms, 버튼 :active 0.1s · 놓으면 0.16s, 유리 세그먼트 항목 · 활성 알약이 120ms 에 이미 .96 · 알약 전환 0.26s, 0.26s, 0.1s, 놓으면 0.26s 스프링 · 넘침 1.0 ~ 1.5%). 1.18 단언의 스프링 비교를 문자열 → 넘침 범위로. 249항목.
- 규칙 갱신: CLAUDE.md 모션 줄 · README 원칙 줄 · 유리 스킨 절 · 토큰 표(모션 행 신설) · renewal-prompt.
- 기존 마크업 영향 없음 — 눌림이 빨라지고 알약이 덜 튄다.
- 버전 표기 넷 2.2.0.

## 2.1.1 — 2026-12-18 · 모션: 메뉴는 트리거에서 나온다 · 등장 지속시간 토큰화 (apple-design 감사 Phase 1)

- 감사 보고: apple-design(emilkowalski/skills — WWDC *Designing Fluid Interfaces*) 기준으로 유리 스킨 · 모션을 봤다. 유리 스킨은 원칙과 같은 결론(크롬 · 오버레이만 재질, 카드는 불투명, 투명도 줄이기 대응). 모션 감점 넷 중 결정 없이 고칠 수 있는 둘을 여기서 고친다. 나머지(탭에 튀는 알약 스프링, 누름 피드백 260ms, 동작 줄이기 = 페이드, `prefers-contrast: more`)는 다음 단계.
- **드롭다운 메뉴가 트리거 반대쪽에서 들어오던 것** — `ag-rise`(아래 4px → 제자리)로 열려 트리거 아래 메뉴가 트리거 쪽으로 다가왔다. 2.1 툴팁(트리거 → 바깥)과도 반대. → 새 키프레임 `ag-drop`(위 4px → 제자리, 트리거 쪽에서 내려옴) + `transform-origin` 을 메뉴가 붙은 트리거 모서리로(기본 `top right`, `.ag-menu--left` `top left`). 알림 센터(`.ag-menu.ag-notif`)도 따라온다. 출처가 없는 화면 가운데 모달 · ⌘K 는 `ag-rise` 그대로.
- **리터럴 지속시간 3곳** — 메뉴 140ms, 모달 패널 · `::backdrop` 180ms, 토스트 .25s 가 "지속시간 토큰 셋뿐"(1.4) 규칙에서 샜다(1.4 단언은 transition 만 봤다). → 메뉴 · 모달 · 막 `--ag-dur`(160), 토스트 `--ag-dur-move`(260 — 화면 아래 가장자리에서 자리를 옮기는 등장). 반복 상태 표시(spinner · shimmer · pulse · 저장 flash)는 대상 아님.
- 예시: components 에 **모션** 절(#motion) — 메뉴 둘(기본 · `--left`) · 모달 · 토스트 · 드로어 · 툴팁을 한 곳에서 열고, 층별 등장 방향 · 지속시간 표, 지속시간 토큰 표, **"느리게 보기 ×6"** 스위치(데모 전용 — 세 토큰을 6배로. 리터럴이 남은 동작만 원래 속도로 끝나 눈에 띈다). 상단 네비 · 목차에 "모션".
- check.py +1(2.1.1: 메뉴 첫 프레임 transform −4px · 기준점 top right / --left top left, 메뉴 · 모달 패널 · ::backdrop 0.16s · 토스트 0.26s, 토큰을 960/1560ms 로 바꾸면 0.96s/1.56s 로 따라옴, 스타일시트 전체에 `ag-rise/-drop/-fade/-toast-in` 리터럴 지속시간 0). P3 단언 menu rises → drops. 248항목.
- 기존 마크업 영향 없음 — 메뉴가 열릴 때 움직이는 방향과 20ms 차이뿐.
- 버전 표기 넷 2.1.1. README 원칙 줄.

## 2.1.0 — 2026-12-09 · 툴팁 위치 `data-tip-pos`

- **`[data-tip]` 에 `data-tip-pos`** — 툴팁이 늘 트리거 위 가운데라 표 오른쪽 끝 작업 열 · 화면 위쪽 요소에서 잘리거나 상단 바에 가렸다 → `top`(기본) · `bottom` · `left` · `right` · `top-start` · `top-end` · `bottom-start` · `bottom-end`. `-start/-end` 는 트리거의 왼쪽/오른쪽 끝에 맞춘다.
- 자리 잡기(`--_tip-tx/-ty`, 가운데 맞춤)와 나타날 때 4px 미끄러짐(`--_tip-sx/-sy`, 바깥 → 트리거 쪽)을 변수로 나눠 `transform` 하나에 합쳤다 — 변형마다 hover 규칙을 다시 쓰지 않고 `:hover` · `:focus-visible` 한 줄이 모두를 덮는다. 기본 위치의 모양 · 움직임은 그대로. `translate` 속성은 쓰지 않는다 — 같은 규칙에 `transform` 이 있으면 lightningcss 가 지운다(빌드에서 확인).
- 접힌 사이드바 툴팁(오른쪽 고정)도 새 모델로 옮김 — `data-tip-pos` 가 붙어 있어도 오른쪽.
- 예시: components 툴팁 카드에 위치 6종, 매트릭스에 8위치를 늘 보이게 고정한 카드.
- check.py +1(2.1: 위치 8종의 계산된 top/left/right/bottom · 자리 변수 · 실제 transform 행렬, 기본 위치 그대로, 접힌 사이드바 오른쪽 유지). 247항목.
- 기존 마크업 영향 없음 — `data-tip-pos` 를 안 쓰면 2.0.6 과 같다.
- 버전 표기 넷 2.1.0.

## 2.0.6 — 2026-11-30 · Harbinger 보고 — 모달 <dialog> 가 열려 있으면 토스트가 배경 막 뒤에 깔리던 것

- **현상** — `showModal()` 로 연 `<dialog>` 는 바깥 문서를 inert 로 만든다. body 의 토스트 스택(z 90)은 최상위 층(top layer)의 dialog 밑이라 배경 막에 덮여 흐리게 보이고 닫기 버튼도 눌리지 않았다(템플릿 작성 모달 1곳 — Harbinger 는 dialog 안에서 토스트를 끄고 입력칸 아래 문구로 우회).
- **고침** — `AG.toast` 가 열린 모달 dialog(`:modal`, 여럿이면 마지막)가 있으면 스택을 **그 dialog 안에** 만든다. 스택은 `position: fixed` 라 화면 우하단 그대로이고 dialog 의 overflow 에도 잘리지 않는다. dialog 가 닫히면(`close`) 남은 토스트는 body 스택으로 돌아가고, 토스트가 떠 있는 채로 dialog 가 열리면(argus.js `ag:overlay-open`, 서비스 `showModal()` 은 `toggle` 지원 브라우저) 안으로 따라간다.
- **`popover="manual"` 을 쓰지 않은 이유** — 최상위 층에 올려도 모달 dialog 바깥 요소는 inert 그대로다. Chromium 실측: dialog 보다 먼저 띄운 popover, 나중에 다시 띄운 popover 모두 클릭이 dialog 로 갔다(`elementFromPoint` = dialog). dialog 안 fixed 요소만 눌렸다.
- `.ag-toast` 에 `color: var(--ag-text)` — dialog 안에서 UA 글자색(CanvasText)을 물려받지 않게.
- 예시: components 의 `<dialog>` --xl 템플릿 작성에 "검증" 버튼(모달 위 crit 토스트). 
- check.py +1(2.0.6: 모달 dialog 열고 AG.toast → 스택이 dialog 안 · 닫기 버튼이 `elementFromPoint` 에 잡힘 · 클릭으로 닫힘 · 글자색 = --ag-text, 떠 있던 토스트가 dialog 열면 안으로 · 닫으면 body 로). 246항목.
- Harbinger: dist 2.0.6 재복사 후 "dialog 안에서는 토스트를 띄우지 않음" 분기를 걷어도 된다(입력칸 아래 오류 문구는 그대로 두는 게 맞다 — 오류는 필드 옆에).
- 버전 표기 넷 2.0.6. README JS 표 `AG.toast` 줄, CLAUDE.md js/modules 줄(25-popover 누락분 포함).

## 2.0.5 — 2026-11-29 · Harbinger 보고 — 따라가는 팝오버 · 토스트 글자만 · 작업 열 nowrap · 코드 상자 오류 테두리 · dialog 크기

- **`.ag-popover--follow` + `AG.popover`** — 커서를 따라가는 고정 위치 변형이 없어 공지 목록 화면 스크립트가 `position: fixed` 를 직접 붙였다 → 변형(`position: fixed` · `--ag-popover-x/-y` · z 85 · `pointer-events: none`)과 위치 계산(`js/modules/25-popover`). 선언형 `data-ag-popover-follow="id"`(마우스는 커서, 키보드 포커스는 트리거 아래, ESC · 스크롤 · 벗어나면 숨김), 코드형 `AG.popover.follow(el, e)` / `.place(el, x, y)` / `.hide(el)`. 뷰포트를 넘으면 왼쪽 · 위로 뒤집고 가장자리 8px 안에 가둔다. 위치는 CSSOM 으로 넣어 CSP `style-src` 에 걸리지 않는다.
- **`AG.toast` 메시지를 글자로만** — `innerHTML` 로 넣어 서버 응답 · 입력값에 섞인 마크업이 실행될 수 있었다(Harbinger 는 자체 토스트로 우회) → DOM 으로 조립하고 본문은 `textContent`. 굵은 제목 · 링크가 필요하면 직접 만든 노드를 넘긴다(`AG.toast(node, 'info')`). 점 위치를 인라인 `style` 대신 `.ag-toast > .ag-dot`, 본문은 `.ag-toast__msg`(긴 경로 줄바꿈), crit 은 `role="alert"`. **깨지는 점:** 메시지에 `<strong>` 등을 문자열로 넣던 호출은 태그가 글자로 보인다 — 노드로 바꾼다.
- **`.ag-cluster--nowrap`** — 표 작업 열(`.ag-td--actions`, `width: 1%`)에 버튼이 여럿이면 줄바꿈 허용 cluster 의 최소 폭이 버튼 하나라 세로로 쌓였다(5개 화면이 `.ag-row` 로 우회) → `flex-wrap: nowrap`. 작업 열 안 cluster 는 오른쪽 정렬.
- **`.ag-code` 오류 테두리** — `is-invalid` 에서 힌트 색만 바뀌었다(템플릿 2개 화면) → `.ag-code.is-invalid` · `[aria-invalid="true"]` · `.ag-field.is-invalid .ag-code` 에 `--ag-crit` 테두리, 포커스 중에도 유지(링만 더함).
- **`<dialog class="ag-modal">` 크기 `--lg`(860) · `--xl`(1100)** — 560px 고정이라 템플릿 작성 모달이 `ag-modal-overlay--xl` 로 우회했다 → 오버레이형과 같은 단계.
- 예시: components(작업 열 표 · 오류 코드 상자 · 마크업 섞인 토스트 버튼 · 따라가는 팝오버 목록 · dialog --xl 템플릿 작성), 매트릭스(ag-code × 상태, 작업 열 쌓임 vs nowrap, dialog --lg/--xl). 토스트 예시의 인라인 `style` 제거.
- check.py +1(2.0.5: 따라가는 팝오버 fixed · 클릭 통과 · 오른쪽 아래 끝에서 뒤집혀 뷰포트 안, 작업 열 nowrap 한 줄, AG.toast 마크업이 글자 · onerror 안 돎 · 인라인 style 0, ag-code is-invalid · field 안 빨간 테두리, dialog --xl 1100 · --lg 860). 245항목. README 표 · JS 표.
- Harbinger: dist 2.0.5 재복사 후 자체 토스트 → `AG.toast`, 화면 스크립트의 `position: fixed` → `.ag-popover--follow` + `data-ag-popover-follow`, 작업 열 `.ag-row` → `.ag-cluster ag-cluster--nowrap`, 템플릿 작성 `ag-modal-overlay--xl` → `<dialog class="ag-modal ag-modal--xl">`(또는 그대로 써도 됨)으로 걷어도 된다.
- 버전 표기 넷 2.0.5.

## 2.0.4 — 2026-11-11 · argus-server 보고 ⑮ ⑥ ① — 읽기 전용 코드 상자 · Secret 줄바꿈 · mono 11px 바닥

- **⑮ `.ag-code--readonly`** — 기본 `.ag-code` 의 `min-height: 160px` · `resize: vertical` 을 그대로 받아 한 줄 결과도 160px 상자에 크기 조절 손잡이가 붙었다 → `resize: none; min-height: 0`(내용 높이만큼). 편집용 `.ag-code` 는 그대로. 예시(components 비교)의 인라인 `min-height:0` 우회 제거.
- **⑥ `.ag-secret`** — `word-break: break-all` 이 경로형 값(Secret 이름 `prod/argus/…`)을 글자 중간에서 꺾었다(argus 는 '/' 조각마다 `.ag-nowrap` 으로 우회) → `overflow-wrap: anywhere`. 하이픈 같은 자리에서 먼저 꺾고 안 들어갈 때만 글자 사이, flex 안에서도 상자를 넘지 않는다.
- **① `.ag-mono`** — `.92em` 이라 `.ag-text-xs`(11px) 안에서 10.12px(글자 바닥 11px 위반) → `max(.92em, var(--ag-text-xs))`. 본문 · 표 안(12.88px)은 그대로, 11px 문맥에서만 11px 에서 멈춘다. 1.4 의 "11px 미만 글자 없음" 단언은 4쪽만 봐서 이 조합이 없었다.
- check.py +1(2.0.4: 한 줄 읽기 전용 코드 < 80px · 손잡이 없음, Secret overflow-wrap anywhere · 220px 에서 안 넘침, xs 안 mono ≥ 11px · 표 안 mono 12.88px). 244항목.
- argus-server: dist 2.0.4 재복사 후 '/' 조각 `.ag-nowrap` · 읽기 전용 코드 인라인 `min-height` 우회를 걷어도 된다.
- 버전 표기 넷 2.0.4. README 피드백 루프 줄.

## 2.0.3 — 2026-11-11 · 유리 카드 살짝 투명(90%) · 표 머리줄에서 카드 테두리 빛이 끊기던 것

- 사용자 피드백("최근 슬로우 쿼리" 카드): 불투명(2.0.2)에서 살짝만 투명하게, 그리고 표 머리줄 구간에서 카드 가장자리 선이 잘린 것처럼 보인다.
- **카드 바탕 90%** — `--ag-glass-bg-card` = `color-mix(in oklab, var(--ag-surface) 90%, transparent)`(`:root` 한 곳, 라이트는 흰색 90%). 테마색이 카드 머리에 살짝 돌고 안쪽 불투명 표와 경계는 거의 안 보인다(시안 100 · 90 · 85% 비교 — 85% 부터 orange 에서 경계가 보임). 비치는 격자선은 3% 라 보이지 않아 카드 뒤 흐림은 두지 않는다. 듀얼 목록 판은 원래 바탕 그대로.
- **테두리 빛이 표 머리칸 밑에 깔리던 것** — 표 머리칸(`th`, position: sticky · z-index 1, sticky-end · sticky-col 표 3)은 불투명 바탕이라 flush 카드에서 카드 가장자리까지 닿는데, 테두리 빛 `::after` 가 z-index auto 라 그 아래에 그려져 머리줄 구간만 선이 끊겼다 → `::after { z-index: 4 }`. 카드는 쌓임 맥락이 아니라 부모 맥락에서 겨루지만 드롭다운(50) · 상단 바(40) · 고정 선택 바(30)보다 낮아 그들은 계속 위에 뜬다(1.17 메뉴 단언 통과).
- 카드 안 대비(7색 최저): 다크 메타 글자 5.99 · 카드 안 글자 6.68 · 엔진 틴트 6.41, 라이트 5.60 · 5.33 · 5.20.
- check.py 단언 갱신(243항목 그대로): 1.17 카드 거의 불투명(α 225 ~ 254) · 엔진 틴트 카드처럼 거의 불투명, 1.20 에 "테두리 빛 z-index > 표 머리칸 z-index"(components sticky-col 표 카드).
- 버전 표기 넷 2.0.3. README 스킨 절 카드 줄.

## 2.0.2 — 2026-11-11 · 유리 스킨 카드 · 듀얼 목록 판 불투명 — 표와 색이 끊기던 것

- 사용자 피드백(orange 다크 "AWS 리소스 사용량" 카드): 카드 머리 · 꼬리는 테마색이 비쳐 갈색인데 그 사이 표(`.ag-table-wrap`, 불투명 `--ag-surface`)는 검은 판이라 한 카드 안에서 색이 갈라졌다 — "카드나 블럭은 뒷배경이 잘 안보이도록, 차라리 검은색으로".
- **카드 바탕 불투명** — `--ag-glass-bg-card` = `var(--ag-surface)`(다크 · 라이트, 유리 끈 카드와 같은 색). 메시 · 격자선은 카드 사이와 바깥에만 보이고, 카드는 테두리 빛 · 위 광택 · 하이라이트 선만 받는다. 토큰은 남겨 서비스가 반투명으로 되돌릴 수 있다.
- **듀얼 목록 판(`.ag-pane`)도 불투명** — 원래 바탕(`--ag-bg-elevated`), 광택 · 유리 테두리 · 하이라이트만.
- **걷은 것** — 카드 뒤 흐림 `::before`(1.20, 불투명 카드에서는 보이지 않고 카드마다 블러 비용만), 카드 안 서브표면 재정의(1.22 — `--ag-surface-2/-hover` · `--ag-field-focus-bg` = glass, `--interactive:hover` = glass-pill. 카드가 유리 끈 바탕과 같아져 원래 서브표면이 맞다). 다크 `--ag-glass-text-3` 도 `--ag-text-3` 으로(카드가 메시보다 밝던 1.20 의 이유가 없어짐). 투명도 줄이기 블록의 카드 줄도 정리.
- 그대로: 상단 바 · 사이드바 · 하단 탭 · 오버레이 유리, 메시 · 격자선, 알약 미끄러짐, 카드 테두리 빛.
- check.py 단언 내용 갱신(1.17 카드 · 엔진 틴트 · 듀얼 판 불투명, 1.20 카드 흐림 층 없음, 1.22 카드 안 서브표면 · interactive hover = 유리 끔, 유리 대비에서 cardField3 제거). 243항목 그대로. 유리 끈 화면은 2.0.1 과 픽셀 차이 없음.
- 버전 표기 넷 2.0.2. README 스킨 절(표 · 카드 줄 · 서브표면 · 블러 규칙), CLAUDE.md 블록 블러 줄.

## 2.0.1 — 2026-11-11 · 다크 유리 카드 바탕 흰 막 4.5% → 어두운 유리 60%

- 사용자 피드백: 뒤 배경이 너무 보여 화면 전체가 테마색으로 덮인다 — 카드는 배경을 조금 더 가리게. 1.20 의 다크 카드 바탕(흰 막 4.5%)이 메시 색을 거의 그대로 비췄다.
- 다크 `--ag-glass-bg-card` = `color-mix(in oklab, var(--ag-bg-elevated) 60%, transparent)`(시안 45 · 60 · 75% 비교 중 사용자 선택). 카드가 어두운 판으로 읽히고 테마색은 은은하게 비친다. 카드 뒤 흐림 · 테두리 빛 · 격자선 · 서브표면은 그대로, 라이트 카드는 72% 그대로.
- 카드 안 대비는 오르기만 했다(다크 7색 최저): 메타 글자(`--ag-glass-text-3`) 5.32 → 7.12, 카드 안 글자 5.14 → 6.61, 엔진 틴트 4.62 → 6.14.
- 버전 표기 넷(build.sh · dist/VERSION · package.json · 가이드 머리글) 2.0.1. README 스킨 절 카드 바탕 줄.

## 2.0.0 — 2026-11-11 · Liquid Glass 스킨(`data-skin`) — 메이저

색 테마 · 레이아웃 모드에 이은 세 번째 축 **스킨**(`<html data-skin="glass">`)을 1.15 ~ 1.22 에 걸쳐 완성해 메이저로 묶는다. 이 항목 자체에는 CSS 변경이 없다(버전 표기만).
- **2.0 이 묶는 것**
  - 스킨 축과 토글: `data-skin="glass"`, `--ag-glass-*` 토큰(다크 · 라이트), 사용자 토글 `data-ag-skin-toggle`(argus.js · `localStorage('ag-skin')`) — 1.15
  - 바탕: 명도를 고정한 테마색 메시(상대 색, 7색 대비 보장) — 1.19, 32px 격자선 — 1.20
  - 크롬 · 오버레이: 반투명 + `blur(24px) saturate(180%)` — 1.15 · 1.16, 떠 있는 상단 바 · 바가 곧 트랙 — 1.21, 떠 있는 모바일 하단 탭 — 1.22
  - 카드: 뒤 흐림(`::before`) · 흰 막 바탕 · 테두리 빛 — 1.20, 안쪽 서브표면을 유리로 — 1.22
  - 알약 컨트롤: 유리 선택 알약이 스프링으로 미끄러지고 누르면 눌림(`js/modules/15-glide`) — 1.18
  - 접근성: 7색 × 다크 · 라이트 메타 글자 4.5:1 단언(메시 위 맨 글자는 실제 픽셀로), 투명도 · 동작 줄이기(OS) 대응
- **호환** — 마크업 · 클래스 · 기존 토큰 이름에 깨는 변경 없음. `dist/` 만 다시 복사하면 된다. 스킨을 켜지 않은 화면은 1.14 그대로(1.15.1 에서 Chrome · Firefox 상단 바 블러가 원래대로 켜진 것만 다름 — 결함 수정).
- **올릴 때 볼 것** — 유리를 켜려면 `<html data-skin="glass">`. 블러 호스트(사이드바 · 메뉴 · 모달 패널 · 드로어 · 토스트) 안에 fixed 오버레이를 두지 않는다. 메시를 사진으로 바꾸면(`--ag-glass-backdrop`) 위에 놓인 글자 대비는 서비스 책임 — README 스킨 절.
- 버전 표기 맞춤: `package.json` version(1.9.1 에 멈춰 있던 것) · components 가이드 머리글(v1.8.0 에 멈춰 있던 것)을 2.0.0 으로. check.py 에 넷(build.sh · dist/VERSION · package.json · 가이드 머리글) 일치 단언 +1 — 243항목. README 소개 줄에 유리 스킨, package.json description 에 Liquid Glass skin.

## 1.22.0 — 2026-11-11 · 유리 스킨 마무리 — 떠 있는 하단 탭 · 카드 안 서브표면 · 전체 점검 · README 스킨 절 정리

- **모바일 레일 하단 탭(≤960)도 떠 있는 바** — 바닥에서 `--ag-space-2` 8px + 안전 영역, 좌우 거터의 절반만큼 떨어뜨리고 `--ag-radius-xl` · 사방 `--ag-glass-border` · `--ag-glass-edge` + `--ag-shadow-lg`. fixed 요소라 본문 레이아웃(아래 여백 64px + 32px)은 그대로, 안전 영역은 inset 이 맡아 안쪽 아래 여백은 6px.
- **카드 안 서브표면도 유리 호스트처럼** — 유리 카드가 `--ag-surface-2` · `--ag-field-focus-bg` = `--ag-glass-field`, `--ag-surface-hover` = `--ag-glass-fill` 로 다시 정의(크롬 · 오버레이와 같은 셋). 1.20 의 투명한 카드 위에서 상태 행 · 타일 · 버튼 · 입력칸이 불투명 남색으로 떠 보이던 것. `--ag-surface-3`(배지 · 진행 막대)과 표 판(`.ag-table-wrap` 바탕 `--ag-surface`)은 불투명 그대로. `--interactive` 카드 hover 는 카드 자신의 `--ag-surface-hover` 를 읽어 라이트 카드가 어두운 막으로 바뀌므로 유리 카드는 `--ag-glass-pill`(떠오른 유리).
- **전체 점검** — layouts 6 모드 × 7색 × 다크 · 라이트 84장 + index · detail · resources · components 를 훑어봄.
  - 고친 것: 예시 데모 네비가 레일 하단 탭바를 덮던 것 — 오프셋 규칙 `.ag-app--rail .demo-nav` 가 데모 네비(body 직계, `.ag-app` 밖)에 걸리지 않아 죽어 있었다 → `body:has(.ag-app--rail .ag-sidebar--bottom-tabs) .demo-nav`(유리 끔에도 해당).
  - 남긴 것(유리와 무관한 기존): components 가이드 상단 바 네비가 항목이 많아 가로 스크롤로 잘림, 색상 토큰 견본 `--ag-surface-2` 가 유리 카드 안에서 카드가 다시 정의한 값으로 보임(실제 쓰이는 값).
- **README 스킨 절 정리** — 버전마다 덧붙인 글머리 11개를 주제로 다시 묶음: 켜고 끄기 → 바탕(메시 · 격자선 · 배경 바꾸기) → 부위별(상단 바 · 하단 탭 · 사이드바 · 오버레이 · 카드 · 서브표면 · 알약) → 대비 → 블러를 쓸 때 지킬 것(fixed 갇힘 · backdrop root · 쌓임 맥락) → 환경(투명도 · 동작 줄이기 · 구형 브라우저 · 인쇄). 적용 범위 표는 버전 순이 아니라 부위 순으로.
- check.py +4(1.22 다크 · 라이트: 400px 레일 하단 탭이 바닥 · 좌우에서 떨어진 둥근 바 / 유리 끔은 바닥에 붙음, 카드 안 상태 행 = glass-field · 배지 불투명 · interactive hover = glass-pill / 유리 끔은 불투명), 유리 대비에 카드 + field 위 glass-text-3. 242항목. 유리 끈 화면은 1.21.0 과 픽셀 차이 없음.

## 1.21.0 — 2026-11-10 · 유리 스킨 — 떠 있는 상단 바(바가 곧 트랙)

"재질 강조 + 떠 있는 상단 바" 중 남은 상단 바(카드 테두리 빛은 1.20).
- **떠 있는 상단 바** — 유리 층 `::before` 만 안쪽으로 들인다(위아래 `--ag-space-2` 8px · 좌우 거터의 절반) + `--ag-radius-xl` · 사방 `--ag-glass-border` · `--ag-glass-edge` + `--ag-shadow-md`. 바 요소는 투명 · 테두리 · 그림자 없음이라 스크롤하면 본문이 바 둘레로 지나간다. 좌우를 거터의 절반으로 두어 바 안 여백도 거터의 절반 — 400px(거터 16px)에서도 브랜드 · 아바타가 바 가장자리에 붙지 않는다.
- **레이아웃은 그대로** — 바 높이가 격자 행(`--ag-topbar-h`, sidebar · rail · dual · 배너 행)과 sticky 오프셋에 묶여 있어 바 요소를 옮기지 않고 유리 층만 들였다. tabs 모드만 두 행을 바 안에 넣으려고 `padding-bottom: 8px`(유리를 켰을 때만), 행 구분선은 `border-top` 대신 바 안 내용 폭(거터 안)의 1px 그라디언트로.
- **바가 곧 트랙** — 바 안 `.ag-nav` 의 캡슐 트랙(바탕 · 테두리)을 지우고 선택 알약만(사용자 선택). 캡슐 46px 가 들인 바 48px 에 꽉 차 답답했다. 미끄러지는 알약 · 정적 알약은 그대로.
- 집중 모드 상단 바는 투명 · 유리 층 없음 그대로(겹치던 `box-shadow: none` 규칙 정리). 상단 바 위 글자 대비는 bg-thick 그대로라 변하지 않는다.
- check.py +2(1.21 다크 · 라이트: 유리 층 inset > 0 · 반지름 · 사방 테두리, 레이아웃 불변 — top · sidebar · rail · dual 본문 자리 · 바 높이 = 유리 끔, tabs 두 행이 바 안 · 아래 틈 8px). 1.15 단언은 하이라이트를 `::before` 에서, 1.18 은 세그먼트 트랙 = fill · 상단 바 네비 트랙 없음으로. 238항목. 유리 끈 화면은 1.20.0 과 픽셀 차이 없음.

## 1.20.0 — 2026-11-10 · 유리 카드 질감 — 카드 뒤 흐림(::before) · 바탕 격자선 · 테두리 빛

1.19 로 바탕에 색은 생겼지만 "카드에서도 뒷배경에 대한 질감이 전혀 느껴지지 않는다"는 피드백. 이유 셋 — 다크 카드 바탕(어두운 elevated 70%)이 메시보다 어두워 덮개로 읽혔고, 카드 뒤가 흐려지지 않았고(1.17 결정 — 카드에 블러를 걸면 쌓임 맥락), 뒤 메시가 매끈해 흐려도 차이가 없었다.
- **카드 뒤 흐림** — 카드 자신이 아니라 `::before`(position absolute · z-index -1 · `backdrop-filter: var(--ag-glass-filter)`)에 건다. 카드는 쌓임 맥락이 되지 않아 카드 안 메뉴는 다음 카드 위로 그대로 뜨고(1.17 단언 그대로 통과), 흐림 층은 부모 맥락의 음수 층(카드 바탕 밑)에 그려진다. 불투명 바탕 조상 안의 카드는 흐림만 빠진다.
- **바탕 격자선 `--ag-glass-grid`**(새 토큰) — 메시 맨 위 32px 격자. 유리 안에서만 선이 흐려져 사라지는 차이로 유리가 읽힌다. 다크는 어두운 선 · 라이트는 흰 선 — 글자와 반대 방향이라 메시 위 맨 글자 대비는 오르기만 한다. `--ag-glass-backdrop` 은 `background` 단축형 값으로(층마다 크기 · 반복) — README 의 "`url(…) center / cover` 로 바꾸기" 예도 이제 그대로 된다(전에는 `background-image` 로 읽어 무효).
- **다크 카드 바탕 = 흰 막 4.5%** — `--ag-glass-bg-card` 값 변경(70% 어두운 유리 → `rgb(255 255 255 / .045)`). 메시 색이 거의 그대로 비친다. 카드가 메시보다 밝아지므로 유리 카드 안 메타 글자는 새 토큰 `--ag-glass-text-3`(#a4a8bc)로 한 단계 — 카드 안 글자 토큰 전부 7색 최저 5.14(text-2 · 액센트 · 상태), 엔진 틴트 4.62. 라이트 카드는 흰 유리 72% 그대로.
- **테두리 빛 `--ag-glass-rim`**(새 토큰) — 위-왼쪽이 밝고 아래-오른쪽에 반사광이 도는 1px 고리, `::after` + `mask` · `mask-composite: exclude`(접두 없이 — lightningcss 가 `-webkit-mask-composite: xor` 를 붙인다). `--flush` 의 overflow 가 바깥을 자르므로 테두리 안쪽에 그린다. 다크는 원래 테두리를 지운다(`--ag-glass-card-border` 새 토큰, 라이트는 그대로).
- 투명도 줄이기(OS)면 카드 불투명 · 흐림 없음 · 메시 · 격자 없음(토큰 그대로).
- check.py +2(1.20 다크 · 라이트: 카드 `::before` 블러 · z-index -1 · 카드 자신 블러 없음, `::after` 마스크 고리, 메시 32px 격자 / 유리 끔은 가상 요소 없음). 유리 대비에 카드 안 글자(text · text-2 · glass-text-3 · 액센트 · 상태) 추가. 236항목. 유리 끈 화면은 1.19.0 과 픽셀 차이 없음(애니메이션 정지, 반복 촬영 잡음 제외).
- README 스킨 절(격자선 · 카드 흐림 · 카드 바탕 · 테두리 빛) · 토큰 표, CLAUDE.md(블록 자신에는 블러 X → `::before`, `mask` 도 접두 없이).

## 1.19.0 — 2026-11-10 · 유리 스킨 바탕 — 명도 고정 색 메시(다크 검정 → 짙은 테마색) · 카드 70% · 라이트 메시 위 글자 대비 수정

유리를 켜도 바뀐 게 잘 안 보인다는 피드백("뒤가 너무 검정이라 유리 느낌이 안 산다"). 메시가 색 × 투명도(26 / 18 / 14%)라 진하게 하면 명도가 같이 올라 메시 위에 바로 놓인 글자 대비가 깨졌다 — 그래서 바탕을 거의 검정으로 둘 수밖에 없었다.
- **명도 고정 색 메시** — `--ag-glass-tint-1..3` 을 상대 색 `oklch(from var(--ag-brand-from) .26 min(c, .13) h)` 로. 색상은 테마에서 받고 채도는 크게, 명도는 다크 상한 .25~.26 · 라이트 하한 .955~.96 으로 묶는다. 대비는 명도가 정하므로 7색 어느 테마에서도 메시 위 맨 글자가 4.5:1 을 지킨다(같은 L 이어도 초록 · 파랑은 휘도가 높아 .28 이면 green 4.43 — 그래서 .26).
- **메시 바닥 `--ag-glass-wash`**(새 토큰) — 다크는 화면 전체를 짙은 테마색(`oklch(from var(--ag-accent) .2 min(c, .05) h)`, violet 이면 짙은 남색)으로, 그 위 덩어리를 키워(70 · 62 · 80rem) 모서리 색. 라이트는 바닥 없이 파스텔 덩어리만.
- **카드 바탕 `--ag-glass-bg-card`**(새 토큰) — 다크 70 · 라이트 72%(1.17 은 bg-thick 86 · 88%). 메시 색이 은은하게 비친다. 메시 명도가 고정이라 카드 위 text-3 는 두께와 상관없이 메시 위 맨 글자 이상(다크 카드 5.86 · 라이트 5.43). 엔진 틴트 카드도 같은 바탕에서 섞는다. 상단 바 · 오버레이는 bg-thick 그대로(액센트 카드 · 막 위 대비).
- **결함 수정** — 1.15 ~ 1.18 라이트 유리에서 메시 위에 바로 놓인 글자(브레드크럼 · 갱신 시각)가 최저 4.01(indigo · detail)이었다. 이제 최저 4.80(red, 실제 픽셀 7색 전수).
- 상대 색을 모르는 브라우저(Chrome < 119 · Safari < 16.4 · Firefox < 128)는 메시가 계산 시점에 무효 → 평평한 바탕(유리 표면은 그대로). lightningcss 는 상대 색을 그대로 둔다. 투명도 줄이기면 카드도 불투명.
- check.py +2: **메시 위 맨 글자 실제 픽셀 대비**(index · detail × violet · yellow · green × 다크 · 라이트 — 조상 바탕이 모두 투명한 글자 자리를 글자색을 지운 스크린샷에서 읽음, 1.18.0 에 돌리면 라이트 4.02 로 실패). 유리 대비(7색 × 2테마)는 메시 바닥 · 세 덩어리 꼭대기 넷 중 최소로 쌓고, 메시 위 맨 글자 text-3 · text-2 · accent-text 를 추가. 1.17 카드 단언은 bg-card 기준. 234항목. 유리 끈 화면은 1.18.0 과 픽셀 차이 없음.
- README 스킨 절(메시 · 카드 두께 · 하단 네비 버튼 이름 Glass) · 토큰 표, CLAUDE.md 유리 메시 규칙(채도를 올리고 명도는 단언 안에서).

## 1.18.0 — 2026-11-10 · 유리 스킨 4단계 — 알약 컨트롤(유리 알약 · 미끄러짐 · 누름)

- **유리 알약** — `data-skin="glass"` 에서 `.ag-nav` · `.ag-segmented` 트랙은 옅은 채움(`--ag-glass-fill`), 선택 항목은 떠오른 유리 알약(`--ag-glass-pill` + 광택 + `--ag-glass-pill-shadow` 위 하이라이트 · 얕은 그림자). 라이트는 회색 트랙 위 흰 알약. 밑줄 탭은 밑줄 그대로 + 활성 탭 뒤 위 모서리만 둥근 옅은 판. 사용자 메뉴 hover · 열림 바탕도 유리 채움.
- **미끄러짐** — 선택이 바뀌면 알약(탭은 판 + 액센트 밑줄)이 새 항목으로 스프링 곡선 `--ag-ease-spring`(`cubic-bezier(.34, 1.56, .64, 1)`, 참고 글 값 — 1.0 을 넘는 오버슈트)을 타고 미끄러진다. 새 JS 모듈 **`15-glide`** 가 활성 항목 위치를 호스트 변수(`--_glide-x/-y/-w/-h`)와 `data-ag-glide` 로 알리고, 유리 스킨 CSS 가 호스트 `::before` 하나로 그린다. 클릭(10-core) · 방향키(30-keyboard) · Alpine 의 class 변경을 속성 관찰 하나로 받고, 크기 변화(ResizeObserver) · 글꼴 로드 · 추가된 노드까지 따라간다. 처음 붙을 때는 날아오지 않는다. argus.js 가 없으면 선택 항목이 제자리에서 알약을 받는다(JS 의존 없음).
- **누름** — 항목을 누르면 `scale .96` 으로 눌렸다가 놓을 때 스프링으로 튀어 돌아온다. 활성 항목을 누르면 미끄러지는 알약도 같이 눌린다. 개별 `scale` 속성이라 미끄러짐(`transform`)과 겹치지 않는다. OS 의 동작 줄이기 설정이면 기존 전역 규칙(base.css)대로 즉시.
- 탭 모드 2단 바 네비(액센트 소프트 · 밑줄 변형)는 미끄러짐에서 빼고 원래 모양 그대로.
- check.py +16(유리 끔 그대로, 미끄러지는 알약 자리 · 폭 · 스프링 곡선, 클릭 · 직접 class 변경 뒤 이동, 누름 scale, 정적 알약, 사용자 메뉴 hover, 탭 판 · 밑줄, 탭 모드 2단 바 — 다크 · 라이트), 유리 대비에 상단 바 · 카드 트랙 위 text-2 · 알약 위 text 추가. 232항목. 유리 끈 화면은 1.17.0 과 픽셀 차이 없음.
- 예시: 하단 데모 네비 라벨 영문화(Examples · Dashboard · Resources · Instance · Report · Login · Layouts · Components · Matrix, 색 선택 Violet (default) …, 스킨 버튼 Glass). 묶음에 `lang="en"` — 스크린리더가 영어로 읽는다. CSS 변경 없음.

## 1.17.0 — 2026-11-10 · 유리 스킨 3단계 — 카드 · 패널(은은한 유리)

- **카드 유리** — `data-skin="glass"` 에서 `.ag-card` 기본 · `--elevated` · `--interactive` · 엔진 변형(`--engine-title/-border/-stripe/-top/-tint/-glow`)이 두꺼운 유리(`--ag-glass-bg-thick`) + 위쪽 광택 + 하이라이트 선이 된다. `--ag-surface-sheen` · `--ag-card-edge` 를 카드에서 다시 정의해 엔진 띠 · 글로우 · 목록 항목이 따라오고, `--engine-tint` 는 유리 위 엔진 틴트로 다시 선언, `--elevated` 는 광택 · 하이라이트 + `shadow-md`. `--interactive:hover` 는 불투명 hover 그대로(올리면 단단해진다).
- **블러는 걸지 않는다** — 카드에 `backdrop-filter` 를 걸면 쌓임 맥락이 생겨 카드 안 드롭다운이 다음 카드 밑에 가려진다(Chromium 실측). 카드는 고정된 부드러운 메시 위에만 놓여 블러가 보이지도 않는다. 사진 배경(`--ag-glass-backdrop`)은 미리 흐린 이미지를 쓴다(README).
- **은은한 두께** — 투명한 유리(64 · 68%)면 카드 안 불투명 표면(표 머리 · 고정 첫 열 · 끝 열 · 입력칸 · 타일 · 도넛 구멍)이 36% 진한 띠로 보인다. 두꺼운 유리는 12~14% 차이라 안쪽은 건드리지 않았다. 대비 최저: 메시 위 카드 text-3 다크 5.64 · 라이트 5.27, 엔진 틴트 카드 엔진 글자 다크 6.00 · 라이트 4.93.
- **불투명 유지** — 단색 톤 카드(`--accent` `--accent2` `--inverse` `--cat1~4` `--engine-solid`)와 `--accent-soft`(유리면 라이트 orange 액센트 글자 4.37). `:where(:not())` 로 빼서 특이도는 `.ag-card` 하나.
- **패널** — 듀얼 목록 판 `.ag-pane` 은 사이드바와 같은 유리(블러 없음, 항목 hover 불투명 — 스니펫 text-3 5.04). 사이드바 패널 `.ag-sidebar__panel` 은 오목한 칸(`--ag-glass-field`), `--accent` 패널은 불투명(라이트 orange 4.43).
- check.py +12(카드 10종 유리 끔 불투명 · 켬 재질 · 엔진 · 단색 톤 유지 · 카드 안 열린 메뉴가 다음 카드 위 — 다크 · 라이트, 목록 판 · 사이드바 패널), 유리 대비에 카드 text-3 · 엔진 틴트 추가. 216항목. 유리 끈 화면은 1.16.0 과 픽셀 차이 없음.

## 1.16.0 — 2026-11-10 · 유리 스킨 2단계 — 오버레이(메뉴 · 모달 · 드로어 · 토스트 · 위저드 바)

- **오버레이 유리** — `data-skin="glass"` 에서 `.ag-menu`(`.ag-notif` · `--wide`) · `.ag-combobox__list` · `.ag-popover` · `.ag-cmdk` · `.ag-modal__panel` · `.ag-drawer` · `.ag-toast` · `.ag-wizard__bar` 가 두꺼운 유리(`--ag-glass-bg-thick` + 블러 · 광택 · 하이라이트 선 + 기존 그림자)가 된다. 토스트 톤 띠는 하이라이트 선과 함께 유지, 드로어 푸터 · ⌘K 푸터는 투명(호스트 유리), 드로어 도구줄은 유리. 고정 선택 바(`.ag-bulkbar--sticky`)는 1.9 원칙대로 불투명 — 고른 행이 밑을 지날 때 유리면 라이트 orange · yellow · green · red 의 액센트 글자가 3.9~4.3:1 로 모자란다.
- **블러 안의 블러** — 블러가 걸린 요소는 backdrop root 가 되어 안쪽 블러가 그 밖을 못 본다(Chromium 실측: 부모 블러 안 메뉴 밑 줄무늬가 그대로). 그래서 유리 스킨의 **상단 바 블러를 `::before` 로** 옮겼다 — 알림 · 사용자 메뉴가 상단 바 아래 본문을 제대로 흐린다. **오버레이형 모달 막(`.ag-modal-overlay`)도** 막 색 · blur(4px) 를 `::before` 로 — 안쪽 패널 · ⌘K 가 뒤 화면을 24px 로 흐린다. 사이드바는 자체 스크롤 상자라 요소 블러 그대로(안쪽 메뉴는 사이드바 밖을 못 흐림 — README).
- **블러 호스트 안 fixed 금지** — 블러가 걸린 요소는 안쪽 `position: fixed` 의 기준 상자가 된다(실측: `inset: 0` 이 부모 300×80 으로 갇힘). develop 서비스 템플릿 182개에는 해당 사례가 없고, 규칙(README · CLAUDE.md)과 단언으로 막는다.
- **`--ag-glass-field`**(다크 `rgb(0 0 0/.18)` · 라이트 `rgb(255 255 255/.55)`) — 유리 안 입력칸 · 서브표면(`--ag-surface-2` · 입력 포커스 바탕). 1.15 는 흰 채움(fill)이라 다크에서 바탕을 밝혀, 액센트 카드가 상단 바 밑을 지날 때 검색 칸 placeholder 가 4.0:1(라이트 4.2)이었다 — 대비가 오르는 쪽으로 바꿨다. hover 는 `--ag-glass-fill` 그대로.
- **라이트 `--ag-glass-bg-thick` 86 → 88%** — 막(`--ag-overlay`) 위 패널에서 text-3 가 4.44 였다(88% 에서 4.61). 다크는 86% 그대로(막 위 5.9).
- check.py +9(오버레이 재질 · 토스트 띠 · 드로어 푸터 · 입력칸 field · 모달 막 위치 — 다크 · 라이트, 유리 끔 회귀, 블러 호스트 안 fixed 자손 0 — 예시 6쪽 × 유리 끔 · 켬), 1.15 단언은 상단 바를 `::before` 에서 읽고 요소 자신은 블러 없음을 확인, 유리 대비에 막 위 bg-thick · field 위 text-3 추가. 204항목. 유리 끈 화면은 1.15.1 과 픽셀 차이 없음.

## 1.15.1 — 2026-11-10 · Chrome · Firefox 에서 꺼져 있던 backdrop-filter 3곳 복구 (1.15 작업 중 발견)

- **`.ag-topbar`** 의 `blur(14px) saturate(1.4)` 가 Chrome · Edge · Firefox 에서 걸리지 않았다(계산값 `none`). 소스에 `backdrop-filter` 와 `-webkit-backdrop-filter` 를 둘 다 써서 lightningcss 가 둘을 합치며 뒤의 `-webkit-` 만 남겼고, Chrome · Firefox 는 접두 붙은 쪽을 모른다. Safari 만 블러가 됐다. 이제 상단 바 밑으로 지나가는 본문이 설계대로 흐려진다(바탕 82% · 테두리는 그대로) — 전에는 액센트 카드 글자가 사용자 메뉴 뒤로 또렷하게 비쳤다.
- 같은 모양 2곳: 랜딩 인증 **`.ag-auth--landing .ag-auth__logo-box`**(`blur(10px)`) · **`.ag-auth__glass`/`.ag-auth__glass--card`**(`blur(20px)`).
- 고친 방법: 소스에서 `-webkit-` 줄을 지우고 접두 없이 한 번만 — 접두는 lightningcss 가 붙인다(다른 블러 선언과 같은 방식). 유리 스킨 화면은 skins.css 가 이미 이 방식이라 바뀌지 않는다.
- check.py +3 — dist 정적 검사(모든 `*.min.css` 의 `-webkit-backdrop-filter` 블록마다 접두 없는 선언이 같이 있다, 고치기 전 4곳 실패 확인), Chromium 상단 바 계산값 `blur(14px) saturate(1.4)`(다크 · 라이트). 195항목.

## 1.15.0 — 2026-11-10 · 스킨 축 `data-skin="glass"` 1단계 — 유리 재질 토큰 · 메시 배경 · 크롬 (Liquid Glass)

- **스킨 축 `data-skin`** — 색 테마 · 레이아웃 모드와 따로 움직이는 세 번째 축. `<html data-skin="glass">` 한 줄로 Liquid Glass 재질을 입힌다(마크업 그대로). 규칙은 새 파일 **`css/skins.css`**(core · 전체 번들 둘 다, utilities 앞)에 `:where(:root[data-skin="glass"])` 로 특이도 0 — 집중 모드 상단 바 · 레일 하단 탭처럼 더 구체적인 기존 규칙이 그대로 이긴다. 끈 화면은 1.14 와 같다(스크린샷 픽셀 비교, 예시 데모 네비 제외).
- **유리 재질 토큰 `--ag-glass-*`**(다크 · 라이트) — 4겹: 바탕 `--ag-glass-bg`(고정 배경 위, 사이드바) · `--ag-glass-bg-thick`(본문이 밑으로 지나가는 곳, 상단 바) + `--ag-glass-filter`(`blur(24px) saturate(180%)`), 위쪽 광택 `--ag-glass-sheen`, 테두리 `--ag-glass-border` + 하이라이트 선 `--ag-glass-edge`(위 흰 선 · 아래 어두운 선), 유리 안 hover `--ag-glass-fill`. 뒤에 비칠 메시 `--ag-glass-backdrop` = 브랜드 · 액센트 색 `--ag-glass-tint-1..3` 세 겹(테마 따라감, 서비스가 이미지로 바꿀 수 있음).
- **1단계 범위 = 크롬** — `.ag-topbar`(탭 모드 2단 바 포함) · `.ag-sidebar`(사이드바 · 레일 · 듀얼 · 모바일 고정) · 레일 하단 탭. 크롬 안에서 `--ag-surface-2` · `--ag-surface-hover` 를 유리 채움으로 다시 정의해 검색 칸 · 사이드바 항목 · 네비 hover 가 따라온다. `--ag-surface-3`(배지 · 진행 막대 · 스위치 · 네비 활성)은 불투명 그대로 — 레일에서 배지가 글자 위에 얹혀 아래 글자가 비쳤다. 메시는 `body::before` 고정 층(인쇄 · `.ag-paper-desk` 제외), `.ag-app` 상단 글로우는 메시가 대신한다. 오버레이 → 카드 · 패널 → 알약 컨트롤은 다음 단계.
- **대비는 토큰이 책임** — 유리 바탕 알파는 7색 × 다크 · 라이트에서 메타 글자까지 4.5:1 이 되는 값: 다크 64% / 86%(최저 4.70 · 4.78, yellow), 라이트 68% / 86%(최저 4.59 orange · 4.65 violet). 상단 바는 액센트 카드가 바로 밑을 지날 때 기준이라 사이드바보다 두껍다.
- **투명도 줄이기** — `prefers-reduced-transparency: reduce` 면 유리 스킨이어도 불투명 · 블러 없음 · 메시 없음(토큰에서).
- **토글 `data-ag-skin-toggle`**(argus.js) — 켬 ↔ 끔, `localStorage('ag-skin')` 에 `glass` / `flat`, `aria-pressed` 갱신. 저장값이 없으면 서비스가 `<html>` 에 정한 기본값 그대로. 첫 페인트 스크립트가 스킨도 읽는다(README).
- `backdrop-filter` 는 접두 없이 한 번만 — lightningcss 가 `-webkit-` 을 붙이고, 소스에 둘 다 쓰면 접두 없는 쪽을 지워 Chrome 에서 블러가 꺼진다(CLAUDE.md 규칙).
- 예시: 모든 페이지 데모 네비에 **유리 스킨** 버튼(argus.js 를 안 싣는 리포트는 숨김), layouts `.ag-user` 메뉴에 "유리 스킨" 항목. 7쪽 첫 페인트 스크립트에 스킨 읽기. shots.py 에 유리 스크린샷(index · resources · layouts × 다크 · 라이트).
- check.py +10(끔: 사이드바 불투명 · 하이라이트 · 메시 없음 · 글로우 유지, 켬: 블러 · 반투명 두께 순서 · inset 하이라이트 · 메시 고정 층 · 배지 불투명, 집중 모드 투명 유지 — 각 다크 · 라이트, 투명도 줄이기, 7색 × 2테마 대비, 400px 넘침 index · layouts), axe 게이트에 index · layouts 유리 스킨 × 2테마 추가. 192항목.

## 1.14.0 — 2026-11-07 · 사이드바 셸 상단 배너 자리 `ag-banners` (argus-server 알림 센터)

- **`.ag-banners`** — 배너 묶음. 사이드바 셸(`.ag-app--sidebar`)은 격자 영역이 side · top · main 뿐이라 상단 바 아래 공지 배너를 둘 칸이 없었고, 배너를 셸 직계로 넣으면 격자가 깨졌다. 묶음을 셸 직계(상단 바 다음)에 두면 `:has()` 로 격자가 top · banners(auto) · main 세 줄이 된다(960px 아래도). 비면 높이 0 이라 레이아웃에 늘 두고 배너만 채운다. top 셸에서는 그냥 세로로 쌓인다. argus-server 는 알림 센터의 긴급 상태형 알림(유지관리 예정 등)을 이 자리에 `ag-banner--crit` 으로 띄운다.
- 예시: resources(사이드바 셸) 상단 바 아래 crit 배너, 카탈로그 배너 카드를 `.ag-banners` 묶음으로. check.py +2(1440 배너 위치 = 상단 바 아래 · 본문 위 · 사이드바 전체 높이, 비운 묶음 높이 0 · 400px 넘침 없음).

## 1.13.1 — 2026-11-06 · `ag-drawer__head` 기본 모양 · 예시 없던 클래스 18개 · README 컴포넌트 목록 재작성

- **`.ag-drawer__head`** 가 `.ag-modal__head` 와 같은 머리(flex · 양끝 정렬)를 받는다. 전에는 1.6 남은 높이 규칙(`:is(.ag-modal__head, .ag-drawer__head)`)에만 들어 있어서 `__head` 로 쓰면 닫기 버튼이 제목 아래로 떨어졌다. detail 파라미터 드로어 · 카탈로그 데모 드로어가 `__head` 를 쓴다.
- **예시 없던 클래스 18개를 예시에** — 카탈로그: `ag-btn--pill`, `ag-badge--other` · `ag-avatar--other`("기타" 배지를 기본 배지 대신), `ag-bars__seg--other` + 범례, `ag-spark--1/--3/--4/--info` 메트릭 타일, 엔진 `ag-cols__bar--engine` · `ag-stat-card__icon--engine`(엔진별 KPI 4장), `ag-h-display`, `ag-page--tight`. 매트릭스: badge · avatar `other` 열, btn `--pill` 행, bars `seg--other`, 스파크 톤 전부, `ag-chart__marker--1/--2`. 데모: index 복제 지연 KPI 스파크 `--info`(아이콘 톤과 맞춤), resources 스토리지 91% 패널 `ag-sidebar__panel--warn`, layouts 환경 패널 `--accent`.
- **check.py +2** — 클래스 커버리지(css/ 의 모든 클래스가 examples/src · templates · js 중 한 곳에, 허용: layouts 가 JS 로 붙이는 `ag-app--rail/--focus`, extras `ag-auth__glass--card`), `ag-drawer__head` 모양. 180항목.
- **README 컴포넌트 목록 재작성** — 번들별 표(core 레이아웃 / core 컴포넌트 / charts / patterns / extras / 유틸 / 상태). 없는 클래스 `ag-msg` 삭제, 중복(`ag-accordion` `ag-stat` …) 정리, 빠진 블록(`ag-avatar-group` `ag-form-actions` `ag-toast-stack` `ag-table-toolbar` `ag-provider-list/-row` `ag-skeleton-card` `ag-print-only` `ag-icon` `ag-h-display` 엔진 훅 …) 추가. 골라 쓰기에서 헷갈리던 위치를 바로잡음: `ag-spark` · `ag-chart` · `ag-bubble` 은 core, `ag-tag` · `ag-stepper` · `ag-brand-mark` · `ag-user` · `ag-spinner` 는 patterns. 번들 크기 · check 항목 수 · 예시 페이지 표(리포트) 갱신.
- 카탈로그 h2 표기 26px/500 → 실제 20px/600. 공개 저장소 규칙: 예시 · 주석 · renewal-prompt 의 사내 계정명 · 서비스명 · 한국 인명을 일반 표기로.

## 1.13.0 — 2026-11-06 · 상태 신호등 `ag-notif-btn--good/--warn/--crit` (argus-server 시스템 상태)

- **`.ag-notif-btn--good/--warn/--crit`** — 알림 버튼을 상태 신호등으로. 아이콘 글자색은 상태 글자 토큰, 테두리는 상태색을 섞은 값이고 hover 에서도 유지한다. 늘 보이는 상단 바 요소라 움직이지 않는다. argus-server 는 대시보드 상태 카드를 지우고 상단 바 테마 버튼 옆에 이 버튼을 둔다(누르면 손볼 항목 `.ag-notif` 드롭다운).
- **`.ag-notif-btn__count--warn`** — 주의만 있을 때 노랑 숫자 배지(`--ag-warn-solid` + `--ag-text-on-warn`, solid 배지와 같은 토큰). 기본 `__count` 는 빨강 그대로.
- 버튼 `aria-label` 에는 보이는 숫자를 넣는다("시스템 상태: 손볼 항목 2(장애 1 · 주의 1)") — 색만으로 말하지 않기 · axe label-content-name-mismatch.
- 예시: 카탈로그 알림 섹션 "상태 신호등"(정상 · 주의 2 · 장애 1), 매트릭스 알림 버튼 카드에 톤 × 배지. check.py +3(톤 3종 아이콘 색, `--warn` 배지 토큰 · 기본 빨강 유지, hover 테두리 유지).

## 1.12.1 — 2026-11-06 · `ag-topo` 첫 · 끝 고르기를 `-of-type` 으로 (argus-server 시스템 상태 페이지 적용 중 발견)

- 첫 · 끝 가지(가로 버스 시작 · 끝, 좁은 화면 레일 끝)와 끝 잎(레일 끝)을 `:first-of-type` · `:last-of-type` · `:only-of-type` 으로 고른다. Alpine `x-for` 로 가지를 그리면 `<template>` 가 `.ag-topo__branches` 의 첫 자식이 되어 `:first-child` 가 빗나가고, 첫 가지 버스가 가운데가 아니라 왼쪽 간격 절반까지 삐져나왔다. 가지 · 잎은 같은 태그로 쓴다(`div` · `li`).
- check.py +1(가지 앞에 `<template>` 를 끼워도 첫 가지 버스가 가운데부터).

## 1.12.0 — 2026-11-06 · 구성도 `ag-topo` (argus-server 시스템 상태 페이지)

- **`.ag-topo`** — 뿌리 1개 → 가지(가로) → 잎(세로)을 선으로 잇는 구성도. 서비스와 의존 대상(메타 DB · 애드온 · 스케줄러)의 상태를 한 장 지도로 보여 주고, 노드(`button`)를 누르면 서비스가 아래에 상세 · 로그를 연다. 대시보드 헬스 카드(`.ag-health`)는 항목이 늘면 카드가 길어져 같은 줄 카드까지 늘어났다.
- 잎은 가지 아래 세로로 쌓는다(조직도의 마지막 단계 세로 배치) — 잎 12개를 가로로 펴면 1440 에서 노드가 90px 아래로 좁아진다. 720px 아래는 가지도 세로로 쌓고 왼쪽 레일 하나로 잇는다.
- 노드 `__node` = 점 + `__name`(말줄임) + `__meta`(오른쪽, 숫자 폭 고정) + `__sub`(모노 보조 줄). 톤 `--good/--warn/--crit` 은 점, 손볼 것(주의 · 장애)만 왼쪽 띠. `--off` 은 점선 테두리 · 빈 점(꺼져 판정에서 빠진 노드), `--group` 은 묶음(서브표면 · 최소 높이), `is-selected` 는 액센트 테두리 + 링. 선은 `--ag-border-strong` 이라 단색 카드 안에서도 따라온다.
- 예시: 카탈로그 패턴 섹션(Argus 서버 → 시스템 3 · 애드온 6 · 스케줄러 3), 매트릭스 "ag-topo 노드 톤 × 묶음 × 선택". check.py +3(넓은 화면 가지 한 줄 · 잎 세로 들여쓰기 · 연결선, 400px 가지 세로 · 가로 넘침 없음, 선택 링).

## 1.11.0 — 2026-11-04 · 인쇄 문서 `ag-paper` (argus-server 백업 리포트 제출본)

- **`.ag-paper`** — 제출용 리포트를 A4 종이로 미리 보여 주고 그대로 인쇄 · PDF 저장한다. 화면은 책상 `.ag-paper-desk` 위 210mm 종이(안쪽 여백 16mm = `@page` 여백이라 줄바꿈이 인쇄와 같다) + 위 도구줄 `.ag-paper-bar`(인쇄 때 숨김). 표지 `__cover` `__title` `__subtitle`, 절 `__section` `__heading` `__num`, 바닥 `__foot`. 종이는 라이트 테마로 쓴다.
- **`.ag-paper__grid`(2열) · `--3` · `--4`** — 폭에 따라 접히지 않는 고정 열 격자. 인쇄 폭(A4 − 여백 ≈ 673px)에서는 `.ag-col-N` 이 1200 · 720px 중단점에 걸려 한 줄로 접히고, 인쇄 규칙이 `.ag-grid` 를 block 으로 풀어 KPI 카드가 세로로 늘어섰다. 화면 720px 아래에서만 1열.
- **쪽 나눔** `.ag-print-break`(이 앞에서 새 쪽 — 종이 안 화면에서는 점선으로 쪽 경계를 보여 줌) · `.ag-print-flow`(긴 카드 · 표를 쪽에 걸쳐 잇는다, 머리행 반복 · 행은 자르지 않음). 기본 인쇄 규칙은 카드 · 표를 통째로 다음 쪽으로 민다. 종이 밖에서도 쓴다.
- **종이 안은 색 그대로 인쇄** — `print-color-adjust: exact` 로 도넛 · 막대 · 열 차트 · 아이콘 타일 배경이 찍힌다(기본은 브라우저가 배경을 빼서 차트가 비었다). 일반 인쇄 규칙의 흑백 배지 · 회색 진행 막대 · 검정 글자 강제(숫자 · 표 · KV)는 종이 밖에만(`:not(.ag-paper *)`) — 종이 안은 상태 글자색(부적합 수 · 보존 상이)이 그대로 찍힌다. 종이 안 표는 화면 미리 보기에서도 줄바꿈(인쇄와 같은 폭에 맞춤, 한글은 낱말 단위 `keep-all`).
- 예시: `examples/report.html`(DB 백업 리포트 — 표지 · 요약 · 점검표 · 차트 · 부록 표 28행), 예시 네비 "리포트", 카탈로그 인쇄 섹션에 카드. check.py +6(종이 폭 · 여백, 인쇄에서 도구줄 숨김 · 그림자 없음, 좁은 인쇄 폭에서 `--4` 4열 유지, 쪽 나눔 · 잇기, 종이 안 배지 · 진행 막대 · 상태 글자 톤 유지, 종이 밖 배지는 흑백). 종이 안 표에서 끊지 않을 값(날짜)은 칸 안 `<span class="ag-nowrap">` — 칸에 단 유틸은 인쇄 규칙이 덮는다.

## 1.10.0 — 2026-10-27 · 로고 글꼴 토큰 (argus-server 로고)

- **`--ag-font-brand` · `--ag-font-brand-tracking`** — 로고 글자 전용 글꼴 · 자간. 지금까지 로고 "Argus" 가 본문 · 메뉴와 같은 Manrope 라 밋밋했다. 기본값은 본문 글꼴 · -0.02em(예전과 같음)이라 토큰을 덮지 않은 서비스는 그대로다.
- 쓰는 곳: `.ag-topbar__brand`(상단 바 · 사이드바 머리, 자간 포함) · `.ag-topbar__brand-text`(브랜드 밖 온보딩 머리 등) · `.ag-auth__name`(자간 포함) · `.ag-auth__mobile-head h2`. 그 안의 보조 글자 `.ag-topbar__brand-text small` · `.ag-auth__version` 은 본문 글꼴로 되돌린다.
- 서비스 적용: 글꼴 파일은 서비스가 self-host(`fonts/README.md`), `argus.min.css` 뒤 CSS 에서 `:root` 토큰만 덮는다. README 토큰 표에 추가. check.py +3(기본값 = 본문 글꼴 · 덮으면 브랜드만 바뀌고 small · version 은 본문 · 자간 토큰).

## 1.9.2 — 2026-10-20 · 단색 카드 안 입력 포커스 (argus-server DB 상세 마스터 계정 비밀번호 칸)

- **단색 카드 안 입력칸이 포커스 순간 사라지던 버그** — `.ag-input/.ag-select/.ag-textarea:focus` 가 바탕을 `--ag-surface` 로 바꾸는데, 단색 카드(`--engine-solid` · `--accent` · `--accent2` · `--inverse` · `--cat1~4`)는 `--ag-surface` 를 다시 정의하지 않아 페이지 표면이 드러났다. 글자는 카드 글자색(`--_on`)이라 라이트는 흰 바탕에 흰 글자, 다크는 검정 바탕에 짙은 글자가 되어 가림 점까지 안 보였다. 테두리 · 링도 액센트라 액센트 카드 위에서는 보이지 않았다.
- 포커스 규칙이 `--ag-field-focus-bg` · `--ag-field-focus-border` · `--ag-field-ring` 을 먼저 읽는다(없으면 예전 값 — 보통 카드는 그대로). 단색 카드는 셋을 재정의한다: 바탕은 쉴 때 그대로(서브표면), 테두리 = 카드 글자색, 링 = 글자색 30%. 같은 규칙을 쓰는 `.ag-input--picker:focus-visible` · `.ag-otp__cell:focus` · `.ag-tag-input:focus-within` · `.ag-combobox__control` 도 같이.
- 예시: 카탈로그 "단색 카드 안 입력 · 포커스"(엔진 단색 카드 + 가림 필드). check.py +6(다크 · 라이트 × 엔진 단색 · 액센트 카드는 바탕 유지 · 표면 아님 · 테두리 = 글자색, 보통 카드는 표면 그대로).

## 1.9.1 — 2026-10-15 · 엔진 훅 기본값 · doc 별칭 (argus-server 우회 걷기 중 발견)

- **모르는 엔진 값 → 기타** — `[data-engine]`(값 무관) 기본 규칙을 엔진 훅 맨 앞에 두었다(같은 특이도라 뒤의 엔진 규칙이 이긴다). 1.8 부터 RDS 값을 그대로 넣게 되면서 `redis` · `valkey` · 빈 값처럼 어느 훅에도 안 걸리는 값은 `--ag-engine` 이 비어 `.ag-dot--engine` 점 · 카드 띠가 사라졌다(서비스 정규화가 `other` 로 바꿔 주던 동안은 안 보였음). 부모 엔진 안의 모르는 값도 기타로 덮는다.
- **`doc` 단독 별칭** — CSS `[data-engine="doc" i]` · `AG.charts.engineKey('doc')` → documentdb. argus Secret Key 의 표준 엔진 값(mysql · postgresql · doc · oracle). `pg` · `ora` 처럼 단독일 때만(`docker` 는 other).
- check.py +1(doc · redis · 빈 값 · 부모 엔진 안 모르는 값), engineKey 사례 17종.
- renewal-prompt 대응표 엔진 정규화 행에 단독 별칭 · 기본값 추가.

## 1.9.0 — 2026-10-15 · argus-server 보고 (ⓐ ⑰ ⑪ ⑬ ⑭ ⓖ ⓘ)

- **ⓐ 드로어 고정 도구줄** `.ag-drawer__toolbar` — `.ag-drawer__body` 안, 긴 목록과 같은 부모에 두면 본문을 내려도 검색 · 필터가 위에 붙는다(sticky top 0, 불투명 배경, 아래 선). 1.6 에서 본문이 통째로 스크롤되며 검색 칸이 같이 올라가던 문제.
- **⑰ 고정 선택 바** `.ag-bulkbar--sticky` — 목록 위에 두면 아래 항목을 고르는 동안 붙어 있다. 위치 `--ag-sticky-top`(기본 상단바 아래, `.ag-drawer__body` · `.ag-scroll-y` · `.ag-modal__panel` 안에서는 0). 배경은 불투명.
- **⑪ 넓은 드로어** `.ag-drawer--lg` — 720px(좁은 화면 100vw). 두 열 폼 · 표를 함께 보는 생성 폼용.
- **⑬ sticky-end 펼친 행** — 고정을 표의 바로 아래 행(`> thead/tbody/tfoot > tr`)으로 좁히고 `colspan` 셀을 뺐다. 펼친 행(`.ag-tr--expand`)의 큰 셀과 그 안의 표 끝 칸이 고정 · 배경을 받아 색이 갈라지던 버그.
- **⑭ sticky-end 선택 행** — 고정 칸 배경을 행 변수 `--_stick-bg` 하나로 읽는다(hover · `is-selected` 가 변수만 바꿈). 끝에서 두 번째 칸 규칙의 특이도가 `tr.is-selected td` 보다 높아 선택 강조가 그 칸에서 끊기던 버그.
- **ⓖ** `.ag-health__meta` 모노 → 본문 글꼴 + `tabular-nums`(+ 줄바꿈 없음). "3분 전 동기화" 같은 한글 메타가 모노의 넓은 공백으로 벌어졌다. **ⓘ** `.ag-auth__status b:lang(ko)` 자간 0 · 본문 글꼴 — "정상" "연결 안 됨" 이 글자마다 벌어졌다.
- 배경 막 `data-ag-static`(드로어 또는 막 자체) — 눌러도 닫히지 않는 막은 손가락 커서 대신 기본 커서. Alpine 드로어는 막에 `data-ag-static` 을 달고 `@click` 을 두지 않는다(입력 폼 드로어에서 바깥을 잘못 눌러 입력이 사라지지 않게).
- 예시: 카탈로그 "넓은 드로어 · 고정 도구줄"(권한 추가, DB 18개), 고정 선택 바(스크롤 상자 안 계정 12개), resources 표 펼친 행(최근 이벤트 안쪽 표). check.py +7(⑬ 고정 범위 · ⑭ 선택 행 색 · ⑪ 폭 · ⓐ 도구줄 붙음 · ⑰ 붙음 + 불투명 · ⓖ · ⓘ).

## 1.8.0 — 2026-10-15 · argus-server 보고 다섯 건 (⑫ ② ⑦ ⑧ ③)

- **⑫ 드로어 배경 막** — `.ag-drawer-backdrop`(드로어 바로 뒤 형제, 드로어가 `is-open` 이면 CSS 로 보임). `data-ag-open` 으로 연 드로어는 막이 없으면 argus.js 가 넣고, 막 클릭 → 닫힘 + 연 버튼으로 포커스 복귀(`data-ag-static` 이면 안 닫음, `data-ag-modeless` 면 막 없음). Alpine/Vue 드로어는 막을 직접 두고 `@click` 으로 닫는다(소유권 원칙 유지).
- **② 엔진 이름 정규화** — `AG.charts.engineKey(name)`(새로 공개) · `engine(name)` 이 부분 일치로: `aurora-mysql`·`mariadb`→mysql, `aurora-postgresql`·`PostgreSQL 15.4`·`pg`→postgres, `oracle-ee`·`oracle-se2-cdb`→oracle, `sqlserver-se`·`SQL Server 2019`·`MS-SQL`→mssql, `docdb`·`MongoDB`→documentdb, `aurora` 단독→mysql. CSS `[data-engine]` 훅도 부분 일치·대소문자 무시(`*= … i`) — RDS API 의 Engine 값을 그대로 `data-engine` 에 넣으면 된다(서비스 쪽 정규화 우회 삭제 가능).
- **⑦ 범주 칩** `.ag-chip--cat1~4` — soft 기본, `--solid` 와 `is-active`/`aria-pressed="true"` 는 범주 단색 카드(1.7)와 같은 눌린 배경 + 흰 글자. `button.ag-chip` 은 커서·폰트 상속 정리(필터 칩용).
- **⑧ 말줄임 셀** `td.ag-td--truncate` — 셀과 셀 안 블록 둘 다 `--ag-td-max`(240px) 상한. 표 셀은 열 너비 분배 때 max-width 를 무시하므로 정확한 상한은 셀 안 `<span title>`/`<a>` 로(점·아이콘 `.ag-row` 는 flex 유지, 마지막 글자만 줄임). `td > .ag-truncate` 도 같은 상한. 셀마다 `style="--ag-td-max: 360px"`.
- **③ 커서** `.ag-cursor-pointer` 유틸 + `.ag-input--picker`(클릭하면 선택기를 여는 읽기 전용 입력 — 손가락 커서·캐럿 숨김·포커스 링).
- 예시: resources 표 `data-engine` 을 API 값(aurora-mysql · aurora-postgresql · oracle-ee · docdb · sqlserver-se)으로, detail 드로어 배경 막, layouts 알림 표 말줄임 셀, 카탈로그(팀 필터 칩 · 승인자 picker · "RDS 엔진 문자열 그대로 · 말줄임 셀" 표), 매트릭스 칩에 cat1~4 · solid · active.
- check.py 145항목(+6: 막 생성·클릭 닫힘·포커스 복귀, engineKey 15종, CSS 부분 일치 훅, 범주 칩, 말줄임 폭, picker 커서).

## 1.7.0 — 2026-10-14 · 범주색 단색 카드

argus-server 대시보드에서 상태 카드를 시스템 · 연동 툴 · 스케줄러로 나누며 "카드 색을 다르게" 요청 — 단색은 accent(파랑) · accent2(분홍, 장애와 혼동) 둘뿐이고 inverse 는 다크에서 흰 카드라 묶음 구분에 맞지 않았다.
- `.ag-card--cat1~4` — 범주색 단색 카드. 배경 `--ag-cat-N-solid`(같은 색조를 흰 글자 4.6:1 이상으로 누른 값, 다크 #6551ff · #d61059 · #127a8d · #a06110 / 라이트 #5b4cf0 · #d21f66 · #077995 · #a75c05 — 제목 흰 글자 ≥ 4.99, 메타(`--ag-text-3` = 흰 94%) ≥ 4.61), 글자 `--ag-text-on-cat-solid`(#fff). accent 카드처럼 안쪽 텍스트 · 테두리 · 서브표면 토큰을 재정의하므로 `.ag-health` `.ag-hint` `.ag-card__foot` `.ag-btn--outline` 이 보정 없이 읽힌다. 다크 원색(#8b7cff 등)은 흰 글자 3.1~3.4:1 이라 배경으로 쓰지 않는다.
- 상태색이 아니다 — 테마 액센트와 색조가 겹치는 범주(violet · indigo 의 1)는 피하고 장애 · 주의와 헷갈리기 쉬운 2 · 4 는 뒤로. principles 에 규칙 한 줄, 카탈로그 "카드" 섹션 예시(시스템 상태 accent + 연동 툴 cat3 + 스케줄러 cat4 — 카탈로그 기본 violet 기준), 매트릭스 카드 변형에 cat1~4.
- `tools/gen_matrix.py` python 3.9 에서 돌게(f-string 안 역슬래시 제거 — argus-server 보고 ⑤).
- 예시: layouts(sidebar) 상단에 시스템 상태(accent) · 연동 툴(cat3) · 스케줄러(cat4) 묶음 — 카탈로그 밖의 실제 화면 사용 예.
- 검토(2026-10-15): check.py 139항목 — 다크·라이트 `--cat1~4` 흰 글자 대비 ≥ 4.5 와 안쪽 보조 글자 토큰 재정의를 매트릭스에서 단언. CLAUDE.md 단색 카드 목록에 cat1~4 추가. 단색 카드(accent·cat·engine-solid) 위 상태 점에 글자색 링 1.5px — 청록 카드 위 good 초록처럼 배경과 색조가 겹쳐도 점이 보인다.

## 1.6.0 — 2026-10-14 · 사이드바 남은 높이

사이드바가 `100dvh` 고정인데 메뉴 아래가 비어 있었다(Andy). 구조 셋으로 남은 높이를 쓴다.
- `.ag-sidebar__nav` — 메뉴 그룹 묶음. 남은 높이를 채우고 길면 **여기만** 스크롤(머리·패널·푸터 고정, `overscroll-behavior: contain`). 없이 그룹을 바로 두면 예전처럼 사이드바 전체 스크롤.
- `.ag-sidebar__panel` — 바닥 패널(`--accent`/`--warn` 톤): 상태 요약 `.ag-sidebar__status`(점 + 숫자 셋), 용량 미터, 환경 전환 셀렉트, 점검 공지. `__panel__head`(소제목 + 링크). 접힌 사이드바·레일에서는 숨김. 권장 1~2개, 합쳐서 160px 안 — 900px 창에서 메뉴가 스크롤로 밀리지 않게.
- `.ag-sidebar__footer` 는 그대로(`margin-top: auto`는 nav/panel 이 있으면 0).
- **드로어도 같은 구조** — `.ag-drawer__body`(남은 높이 채우고 스크롤) + `.ag-drawer__foot`(액션, 바닥 고정, 왼쪽 보조 문구 자리). `.ag-modal__head` 는 고정. `__body` 없이 쓰면 예전처럼 전체 스크롤.
- 예시: resources(상태 + 스토리지 미터), layouts(환경 셀렉트 + 상태, 푸터 추가). check.py 135항목(사이드바 푸터 바닥 정렬·nav 만 스크롤·520px 창, 드로어 푸터 바닥·본문만 스크롤).

## 1.5.1 — 2026-10-13 · 라이트 카드 그림자 복구 (argus-server 보고 ⑩)

- 라이트 테마 `--ag-card-edge: none` → `0 0 #0000`. `box-shadow: var(--ag-card-edge), var(--ag-card-shadow)` 목록에 `none` 이 끼면 선언 전체가 무효가 되어 **라이트에서 모든 카드의 1px 그림자와 엔진색 띠(`--engine-stripe/-glow`)가 사라지고 있었다**. 1.2 에서 "라이트 카드 그림자 제거(보더만, 1px 만 남김)" 라고 적어 두고 실제로는 1px 까지 지워진 상태 — 감사 때 "라이트가 창백하다" 던 원인. 규칙을 CLAUDE.md 에: 쉼표 목록에서 쓰는 토큰은 `none` 금지, 빈 값은 `0 0 #0000`. check.py 가 라이트 카드 box-shadow ≠ none 과 stripe inset 을 단언(130항목).

## 1.5.0 — 2026-10-12 · 엔진 고유색

"어느 엔진인가" 를 브랜드색으로 — 상태색(good/warn/crit/info)·범주색(cat-1..4)과 별개의 세 번째 색 축. 카드는 배경만이 아니라 제목·테두리·띠·윗선·옅은 배경·그림자·단색 중 고른다. Andy 결정: DocumentDB 는 MongoDB 초록, MS-SQL 은 SQL Server 빨강·Oracle 은 와인으로 떨어뜨림, 차트까지 전부 엔진색.

- 토큰 `--ag-engine-{mysql|postgres|oracle|documentdb|mssql|other}` + `-text`(글자, surface·soft 위 4.5:1) + `-soft` + `-solid` + `--ag-text-on-engine-*`. 다크는 밝힌 값(#f5ad45 · #6a9fd8 · #d54f96 · #27ad5c · #ff7060), 라이트는 브랜드값(#c96a00 · #336791 · #8e2449 · #13aa52 · #cc2927) + 깊은 글자색. **MySQL 은 로고의 주황** — 청록(#00758F)은 PostgreSQL 파랑과 색각이상 ΔE 4.6 으로 분리가 안 된다.
- 훅: `data-engine="mysql"`(또는 `.ag-engine-mysql`)을 어느 요소에나 달면 그 안에서 `--ag-engine / -text / -soft / -solid / --ag-text-on-engine` 이 그 엔진 값. 컴포넌트는 `--engine` 변형 하나로 읽는다 — 엔진을 더할 때 토큰 다섯 + 훅 한 줄.
- 카드: `.ag-card--engine-title`(제목·아이콘) · `--engine-border` · `--engine-stripe`(왼쪽 3px) · `--engine-top`(윗선) · `--engine-tint`(9% 배경) · `--engine-glow`(색 그림자) · `--engine-solid`(단색, 안쪽 토큰 재정의 + 엔진색 요소 자동 반전). 조합 가능 — 권장 stripe + title. `.ag-card__icon--engine`.
- `.ag-badge--engine`(`--solid`/`--plain` 조합) · `.ag-dot--engine` · `.ag-chip--engine`(+is-active) · `.ag-avatar--engine` · `.ag-tag--engine` · `.ag-stat-card__icon--engine` · `.ag-list__item--engine`(띠) · `td.ag-td--engine`(띠) · `.ag-text-engine`.
- 차트: `.ag-spark--engine` · `.ag-bars__seg--engine` · `.ag-cols__bar--engine` · `.ag-progress__bar--engine` · `.ag-bubble--engine` · `.ag-chart__line/area/marker--engine`(path 에 data-engine). `AG.charts.engine('mysql')` / `engines([...])` → Apex colors (별칭 aurora·mariadb·pg·docdb·mongo·sqlserver 인식, 모르면 other).
- 팔레트 검증: 여러 엔진을 한 차트에 둘 때 순서 **documentdb → mysql → postgres → oracle → mssql** 로 인접쌍 CVD(P/D/T) ΔE 다크 ≥ 9.8 · 라이트 ≥ 7.4. 브랜드색이라 전체쌍 ≥ 8 은 불가(빨강 둘·초록) — 범례는 늘 점 + 이름, 엔진색을 상태로 읽지 않는다(MySQL 주황 ≠ warn). `tools/check.py` 가 tokens.css 를 읽어 인접쌍 ≥ 7 을 단언.
- 버블: `container-type: inline-size` 로 72px 이하 조각은 숫자만(이름은 범례).
- 예시: resources 표 행 `data-engine` + plain 배지 점, MS-SQL 행·필터 추가, 엔진 stacked 바·범례; index 슬로우 쿼리 라인·버블·범례·행 점; layouts 엔진 바·알림 표 대상 셀 띠; detail 클러스터 카드 stripe+title + Aurora MySQL 배지. 카탈로그 "엔진 고유색" 섹션, 매트릭스 엔진 × 컴포넌트 + 카드 7변형. 예시 엔진 수치 통일: MySQL 102 · PostgreSQL 54 · Oracle 14 · DocumentDB 10 · MS-SQL 4 · 기타 2 = 186.
- `tools/check.py` 128항목.

## 1.4.0 — 2026-10-12 · 디자인 감사 2차 (모션·타이포·색 상한·축소)

1.3 까지의 결과를 design-audit · ui-typography · motion · dataviz · a11y 스킬로 다시 감사(보고서는 프로젝트 문서). 큰 결함이 아니라 "규칙은 있는데 예외가 새는" 자리들 — 반복 모션, 리터럴 지속시간·글자 크기, 예시에 남은 인라인 스타일, 한 화면 색 개수, 버블 면적 왜곡. 새 토큰·클래스가 있어 minor.

### Phase 1 — Critical
- **무한 모션 상한**: `.ag-dot--pulse` 는 기본 3회(`--ag-pulse-loop: 3`) 깜빡이고 멈춤. 진행 중인 장애 하나에만 `.is-live`(= infinite). 로그인 상태 점·`.ag-log--live` 점은 정적으로 — 늘 보이는 요소는 움직이지 않는다(생산성 도구 모션 원칙). 예시 pulse 10 → 화면당 ≤1, check.py 가 "보이는 무한 애니메이션 ≤1" 을 단언(스켈레톤·스피너·커서 제외).
- 지속시간 토큰 `--ag-dur-move`(260ms, 패널·스위치) · `--ag-dur-slow`(400ms, 데이터 바). 리터럴 `.25s/.28s/.4s` 5곳 치환.
- `.ag-field__error`(아이콘 + 문구, `role="alert"`) — 오류를 색만으로 알리지 않는다. 예시에 `aria-invalid` + `aria-describedby`.
- 스파크라인 톤 `--warn/--info/--1..4` 추가, 기준선 `.ag-spark__ref`(점선). 예시의 인라인 `stroke` 제거.
- `.ag-td--query`(한 줄 말줄임, 폭 `--ag-query-w` 300px) · `.ag-card--flush > .ag-table-wrap + .ag-card__foot`(표 아래 요약 푸터) · `.ag-list__item.is-current`(지금 보는 항목, 테두리만) · `.ag-mode-switch` 데모 크롬 CSS 로 — **예시 인라인 스타일(패딩·폭·opacity·절대배치·보더색) 0**, check.py 단언.
- **버블 면적 = 값**: `.ag-bubbles` 컨테이너 + `--r = √비율`(지름 = `--ag-bubble-max` × `--r`). 58:33:9 가 면적비로 정확히. `AG.charts.bubbles(root)` 가 `data-v` 로 `--r` 계산. 예시의 절대 좌표 제거, 범례 추가.

### Phase 2 — Refinement
- **글자 크기 바닥 11px**: 9/10/10.5px 리터럴 13곳(Slack 태그·kbd·스텝 점·버전 배지·브랜드 small·코드 블록 lang·알림 카운트·사용자 메타·트리 카운트·레일 배지…) → `--ag-text-xs`. 버블 라벨은 `max(11px, .45em)`. check.py: 예시 4페이지에서 11px 미만 글자 0.
- `h4` 14/600 · `h5` 13/600·text-2 — `h3`(17) 와 구분. 콘솔은 h1·h2·h3 로 끝내는 것을 권장(CLAUDE.md). `body` 에 `"kern" 1, "liga" 1` + `text-rendering: optimizeLegibility`.
- **색 상한**: 카드 아이콘 타일의 상태색(good/warn/crit/info)은 화면당 2개 이하 — 나머지는 기본(회색)·accent·범주색. 대시보드 9개 → 상태색 2(이벤트 crit·점검 warn). check.py 단언. 페이지 글로우 11 → 8%.
- 공통 disabled: 세그먼트·칩·탭·네비·콤보박스 옵션·퀵액션 `:disabled/[aria-disabled]`. 포커스 링은 전역 outline(2px + offset 2px) 과 `--ag-ring-focus` 가 같은 두께라 유지.
- `.ag-stat-row` ≤720 격자에서 `align-items: start` — 라벨 줄 수가 달라도 숫자가 한 줄에(flex-end 가 격자로 넘어오던 버그).
- 축소: 대시보드 인사말 옆 숫자 3개 제거(KPI 스트립 4장으로 통합 — 인스턴스·복제·스토리지·슬로우 쿼리; 백업은 액센트 카드가, 열린 알림은 종이 이미 말한다), 머리 오른쪽엔 갱신 시각 + 새로고침. 로그인 숫자 띠 "186" 중복 제거. 카드 머리 보조 동작은 ghost 텍스트 버튼 하나로(↗ 아이콘 버튼은 외부 링크 전용). `.ag-mode-switch` 데모 크롬 CSS 로.

### Phase 3 — Polish
- **키보드**: 오버레이를 닫으면 포커스가 연 요소로 복귀(`__agOpener`). `<dialog>` 가 아닌 모달·드로어는 열 때 첫 포커스 요소로 들어가고 Tab 이 안에서 순환(argus.js 가 연 것만). 클릭 가능한 행 Enter/Space → 행의 첫 링크. 드롭다운 트리거 ↓ → 메뉴 첫 항목(+ `aria-expanded`). check.py 가 드로어 열기·순환·ESC 복귀·행 Enter·↓ 를 단언.
- 세그먼트는 `role="radiogroup"` + `role="radio" aria-checked`(선택지 하나) — `aria-pressed` 도 계속 동작. 대시보드 기간 세그먼트가 기준 예시.
- 확인: 라이트 글로우 7% 는 흰 카드 위에서 띠로 보이지 않음. 3400px 에서 KPI 카드 ≤ 420px(본문 상한 1600 안).
- `tools/check.py` 126항목.

### 정정 (1.4.1)
- `docs/renewal-prompt.md` 의 `ph-regular` → `ph` (Phosphor 2.1.x regular 의 weight 클래스는 `ph`; `ph-regular` 는 존재하지 않음). `templates/go-html-template/login.html` 의 `ph-bold` 10곳 → `ph`. `check.py` 의 Phosphor 테스트 마크업도 `ph` 로 — bold 는 가이드에서 금지된 굵기라 검증 대상이 아니다.

## 1.3.0 — 2026-10-12 · 화면 밀도 보강 (예시 + 시각 디테일)

1.2 로 모양이 단정해진 대신 예시 화면이 허전해졌다는 피드백. 두 축으로 보강 — (1) 예시 페이지를 실제 운영 콘솔 밀도로 채우고, (2) 카드·페이지에 조용한 시각 단서 몇 가지를 프레임워크 차원에서 더했다. 새 클래스·토큰이 있어 minor. 서비스는 dist 재복사만으로 (1)의 시각 변화가 따라오고, 새 컴포넌트는 쓰고 싶을 때 쓴다.

### 시각 (프레임워크)
- **카드 광택** `--ag-surface-sheen` — `.ag-card` 의 `background-image`. 다크는 윗부분 2.8% 흰 그라데이션(판처럼 보이게), 라이트는 `none`(평면 유지). 단색 카드(`--accent/--accent2/--inverse`)는 `background:` 단축으로 덮여 영향 없음.
- **페이지 글로우** `--ag-bg-glow` — `.ag-app` 상단에 테마 액센트 11%(라이트 7%)의 큰 radial. 테마 파일이 액센트를 바꾸면 글로우도 따라온다. 끄려면 `--ag-bg-glow: none`.
- **카드 아이콘** `.ag-card__heading` > `.ag-card__icon` (30px 타일, `--accent/--good/--warn/--crit/--info/--1..4`) + 제목(+`__subtitle`). 단색 카드 안에서는 `--_on` 으로 자동 보정. 모양 → 톤 순서.
- `.ag-timeline__head`(제목 왼쪽·시각 오른쪽) + `.ag-timeline__meta`(한 줄 보조) + `.ag-timeline--compact`.
- 테이블 셀 안 스파크라인: `.ag-table td > .ag-spark` 폭 `--ag-spark-w`(96px) — 셀 안에서 % 폭이 0 이 되던 문제.
- `.ag-grid--tight`(12px) 카드 안 타일 격자 · `.ag-tile--stack` 안 `.ag-cluster/.ag-spark/.ag-progress` 는 타일 폭을 채움 — 메트릭 타일 패턴.
- `.ag-avatar--xs`(22px, 테이블 셀 담당자) · `.ag-nowrap` 유틸.
- 로그인 브랜드 패널: `.ag-auth__facts`(숫자 띠) + `.ag-auth__tiles`(계단식 라이브 타일, 글래스) — 빈 가운데를 채우되 폼보다 조용하게.

### 예시 (content)
- index: KPI 스트립 4장(스파크라인) · 리소스 표 7행 + 푸터(비용) · 최근 이벤트(타임라인 6) · 점검 일정 · 스토리지 상위(미터) · 최근 슬로우 쿼리(표 + 셀 스파크라인 + sticky-end) · 빠른 작업 + 온콜. 1,100px → 2,400px.
- resources: 스탯 카드 4장(스파크라인·맥락) · 표 7 → 14행 · 엔진/플랫폼 stacked · 환경/리전 · 최근 변경 타임라인.
- detail: 스탯 카드 스파크라인 · 메트릭 카드(1시간, 타일 5) · 활성 세션 표 · 이벤트 +2 · 태그·담당 · 비용 구성 바.
- layouts(sidebar): 엔진 바 5행 + 푸터 · 열린 알림 표 · 점검 일정. login: 숫자 띠 + 라이브 타일.
- components: 타임라인 head/meta, 셀 스파크라인, grid--tight 타일, avatar xs. matrix: `ag-card__icon` × 톤 + 단색 카드 안.

### 도구
- `tools/check.py` 96항목 (+6: 광택·글로우·카드 아이콘 크기·셀 스파크 폭·grid--tight gap·라이트 광택 없음).

## 1.2.1 — 2026-10-12 · 접근성 감사 (WCAG 2.2 AA)

axe-core 를 `tools/check.py` 게이트로 붙였다 (예시 6페이지 × 다크·라이트, serious/critical 위반 0 — `npm i` 로 axe-core 가 있으면 켜지고 없으면 건너뜀). 걸린 것(거의 전부 색 대비, 몇 개는 이름 없는 아이콘 버튼·제목 구조)을 서비스 쪽 예외가 아니라 토큰으로 풀었으므로 dist 재복사만으로 따라온다. 모양·밀도는 1.2.0 그대로, 색 몇 개가 한 톤 움직인다.

### 색 대비 (1.4.3)
- **액센트 역할 분리**: `--ag-accent` 는 채움(버튼·solid 배지·액센트 카드, 위 글자 `--ag-text-on-accent`), 새 토큰 `--ag-accent-text` 는 글자(링크·활성 탭·아이콘·soft 배지). 다크에서 한 색으로는 둘 다 못 맞춘다 — 다크 채움 #7c6cff → #6a59e8 (흰 글자 3.9 → 5.0:1), 글자는 #9d90ff(표면 위 6.7). 라이트 글자는 hover 톤 #4b3fd1(accent-soft 위에서도 4.5). 테마 7종 + `_template.css` 모두 `--ag-accent-text` 추가, 다크 채움 재조정(blue #3570d6 · indigo #5f67e3 · red #d33a4e), 라이트 orange #b0570f · yellow #8c6700 로 깊게. `color: var(--ag-accent)` 로 글자를 칠하던 자리는 전부 `--ag-accent-text`.
- **accent-2(분홍) 글자 토큰** `--ag-accent-2-text` (다크 #ff7aa8 · 라이트 #b5195a) — soft 배지·아바타·`.ag-tok-num`·`.ag-tree__val--num`·`.ag-text-accent2`·퀵액션/스탯 아이콘. 라이트 `--ag-accent-2`·`--ag-chart-2` #e0266f → #db206a (흰 글자 4.49 → 4.7).
- **범주색 위 글자**: `--ag-text-on-chart`(버블·트리맵), `--ag-text-on-accent-2`, `--ag-text-on-cat-1..4`(solid 배지·칩·버블). 다크 범주색은 밝아 #111, 라이트는 1·2 흰 글자 / 3·4 #111. 트리맵 타일은 `--ag-treemap-base`(다크 `--ag-bg`, 라이트 `--ag-surface-2`) 와 섞고 명도 상한 .7.
- **메타 글자** `--ag-text-3` 다크 #858a9f → #9196ab (surface-3 4.6 · 활성 행 accent-soft 5.1), 라이트 #6b7084 → #626678. 11px 메타·태그 키·Slack 태그·알림 시각·cmdk 힌트가 모두 AA.
- **상태 글자** `*-text` 라이트 한 단계 깊게 (good #096544 · warn #8f4f00 · crit #ad2140 · info #09649a), 다크 crit-text #fd8092 (crit-soft 위 4.9). 단독 글자 사용처를 `*-text` 로: soft 배지·증감·로그 줄·`.ag-tok`·diff·세션·Slack mention/inline-code·태그 제거·`.ag-btn--danger`(글자 `--ag-crit-text`, hover 는 채움)·outline danger. `.ag-tag--accent .ag-tag__key` 배경 24% → 14%.
- **Slack 미리보기 버튼** 실제 Slack 톤으로 (primary #007a5a 5.3:1 · danger #c41e52 5.8:1 — 이전 #2eb67d 는 2.5).
- `.ag-approval.is-rejected` 의 `opacity: .85` 제거 — 안쪽 배지·버튼·아바타 대비가 전부 깨졌다. 반려는 왼쪽 보더 + 결과 아이콘으로만.
- `.ag-provider--google .ag-provider__hint` 다크 Google 버튼(#131314) 위 #a8abaa.
- 단색 카드 안 `--ag-text-2/-3` 97%/94% 로.
- **링크**: 본문 블록(p·li·td·알림·배너·힌트·빈 상태) 안의 링크는 밑줄(색만으로 구분 금지, 1.4.1). 알림·배너·토스트 안 링크는 `color: inherit; font-weight: 600` — 색 배경 위 액센트 글자 대비가 안 나온다.

### 마크업 (예시 수정 — 서비스 리뉴얼도 같은 규칙, `docs/renewal-prompt.md` 품질 기준)
- 아이콘만 있는 버튼·링크는 `aria-label` (또는 `.ag-sr-only` 텍스트). 알림 종 버튼은 보이는 숫자 + sr-only "알림" 으로 (`aria-label` 과 보이는 텍스트 불일치 규칙).
- 체크박스/⋯ 열 `<th>` 는 `.ag-sr-only` 텍스트. 페이지마다 `<h1>` 하나(페이지 제목), 카드 제목은 `<h2>`/`<h3>` 순서대로 (eyebrow 는 `h6` 아님 → `<h3 class="ag-eyebrow">`, 이제 `.ag-eyebrow` 는 h 요소에서도 같은 모양).
- `<nav aria-label="주 메뉴">`, 배너 `role="region" aria-label`, 레이아웃 모드 전환은 `role="region"`. 페이지네이션 `aria-label="페이지"` + 현재 `aria-current="page"`, 날짜 입력 `aria-label`. 스크롤되는 `<pre>` 는 `tabindex="0"`.
- `.ag-secret-field__reveal` 높이 `--ag-control-h-sm` (24px 타깃, 2.5.8).

### 도구
- `tools/check.py` 90항목 (+ axe 게이트). `package.json` devDependency `axe-core`. 대비 값은 전부 토큰 주석에 적어 두었다.
## 1.2.0 — 2026-10-12 · 디자인 감사 (인프라 콘솔 성격으로)

방향: "조용하고 빽빽하고 정확하게". 소비자 앱 인상(큰 라운드·알약 버튼·52px 숫자·분홍 보조색)을 눌러 데이터가 앞으로 나오게 한다. 토큰 위주 변경이라 서비스는 dist 재복사만으로 따라온다 — 모양·밀도가 눈에 띄게 바뀌므로 minor 버전.

### Phase 1 — 위계·가시성·밀도
- `.ag-table-wrap` 가로 스크롤 가장자리 그림자(`--ag-shadow-scroll`, background-attachment 기법) — 잘린 열이 있다는 단서. `.ag-table--sticky-end` 마지막 열(상태·액션) 고정.
- 테이블 셀 패딩 토큰 `--ag-cell-y/--ag-cell-x` 11/16(행 ≈44px, 이전 14/18 ≈50px). `--dense` 8/12, `data-density=compact` 7/12.
- `h1` 38/500 → 28/600 (`--ag-text-2xl`). 큰 제목이 필요한 랜딩·상태 화면은 `.ag-h-display`.
- 스탯 숫자 `--ag-text-4xl` 52 → 40. 52 는 `--ag-text-hero` + `.ag-stat--hero` 로 한 화면 한 곳만. `.ag-stat-row` KPI 묶음은 720px 이하 3열 격자 + 28px 숫자 (2+1 로 꺾이던 모바일).
- `.ag-badge--plain` — 종류(엔진·팀)는 점 + 글자, 알약은 상태 하나만. resources 예시의 엔진·prod 배지를 정리(행당 알약 3 → 1).

### Phase 2 — 모양·크기·색·타이포
- 모양 토큰: `--ag-radius-sm/md/lg/xl` 8/12/18/24 → 6/10/12/16, 버튼은 새 토큰 `--ag-radius-btn` 10px(알약 → 둥근 사각, 예전 모양은 `.ag-btn--pill`). 알약은 칩·배지·세그먼트·네비·사용자 메뉴에만.
- 컨트롤 높이 토큰 `--ag-control-h/-sm/-lg` 36/30/44 (이전 40/32/48) — 버튼·입력·셀렉트·사용자 메뉴·태그 입력·콤보박스가 참조. `pointer: coarse`(터치)에서 44/36/48, `data-density=compact` 32/26. 칩 44 → 36(`--sm` 28), 증감 배지 48 → 40, 네비 항목 패딩 10/22 → 8/18, 입력 패딩 14 → 12.
- 제목 스케일: h2 28 → 20, h3·카드 제목 20 → 17. (h1 은 Phase 1 에서 28)
- 라이트 카드 그림자 제거(보더만, `--ag-card-shadow` 1px 만 남김) — 평면이 더 정확해 보이고 오버레이와 구분.
- 보조색(accent-2 분홍)은 브랜드 그라데이션·범주 2번에만. 대시보드 칩·상세 환경 배지에서 제거(예시). 클래스는 유지하되 UI 요소에는 쓰지 않도록 매핑표에 명시.
- 아이콘 가이드: Phosphor 는 regular(`ph`)/`ph-duotone`(bold 금지), 크기는 16/18/20 셋.

### Phase 3 — 상태·모션·세부
- `.ag-empty--error`(아이콘만 crit, 원인·시각은 설명에) · `.ag-empty--sm` · `.ag-empty__actions`(다시 시도 자리) — 운영 도구는 API 실패가 일상.
- `.ag-table--loading` — 헤더·열 폭 유지, 행만 shimmer(`td::after`). 레이아웃 점프 없이 기다린다. 숫자 열은 오른쪽 정렬 막대, 액션 열은 비움.
- 키보드 포커스 링 `--ag-ring-focus`(배경색 2px 틈 + 액센트 2px 실선) — 버튼·카드·provider. 입력은 기존 `--ag-ring`(부드러운 글로우) 유지.
- 오버레이 등장 모션 1종 `ag-rise`(4px 떠오르며 페이드, 180ms; 메뉴 140ms), `<dialog>` 배경 `ag-fade`. 닫힘은 즉시. reduced-motion 은 기존대로 .01ms.
- 라이트 `--ag-surface-2` #f3f4f8 → #eef0f5, `--ag-surface-3` #e6e8f0 → #e3e6ee — 흰 카드 위 타일 경계가 보이도록.
- 모바일 배너: 아이콘이 혼자 둘째 줄로 떨어지던 것 → 첫 줄 옆에 두고 버튼만 아래 전체 폭.

## 1.1.0 — 2026-10-03 · 첫 서비스(Harpoon) 적용 후 보강
- `.ag-btn--outline.ag-btn--primary`(액센트 테두리, hover accent-soft — 채움 primary 의 outline 짝), `.ag-list__item:disabled`(`.ag-btn` 과 같은 .45 흐림 + pointer-events), `.ag-select--list`(`size=N` 열린 리스트 박스: 고정 높이·캐럿 제거, option 행 패딩·선택 강조). 상세 화면 버튼 짝, 계정 선택 모달, 복구 소스 DB 선택에서 들어온 건.
- `.ag-app--fluid` — 본문 `.ag-main` 의 1600px 상한(`--ag-content-max`) 해제, 거터만 남김. 다른 모드와 조합. 2560px 모니터에서 1600px 로 모이는 게 "좁아졌다" 로 들어온 건 (이전 앱은 상한이 없었음). layouts.html 에 fluid 토글, 매핑표에 `max-w-*`/`container` 제거 규칙.
- `.ag-chip--good/--warn/--crit/--info` 상태 변형(soft 배경·상태 글자·톤 테두리) + `--solid` 조합. solid 는 새 토큰 `--ag-*-solid` / `--ag-text-on-*`(다크: 밝은 상태색 + 어두운 글자, 라이트: 깊은 `*-text` 색 + 흰 글자) — `.ag-badge--solid` 도 같은 토큰으로 바꿔 라이트 crit(4.3:1)·다크 crit 흰 글자(2.7:1) 대비 미달을 해소. 점검 결과 목차 칩에서 쿼리 오류 코드를 구분할 수단이 없던 건 (`.ag-tag` 상태 변형과 같은 건).
- `.ag-tag--good/--warn/--crit/--info` 상태 변형(테두리·키·값 전체에 상태색, 범주 변형은 키만) + `.ag-tag--other`. 태그 키 집계에서 "제거 예약"·"값 N종" 을 색으로 구분할 수단이 없던 건. 색만으로 말하지 않도록 예시는 아이콘·텍스트 동반.
- `.ag-secret-field--block` — 여러 줄 시크릿(YAML·인증서·키)용 `textarea.is-masked`: 글자 투명 + 번진 text-shadow + blur, 선택·복사·포인터 차단, 가운데 `__reveal` 버튼(`:has(.is-masked)` 일 때만). `-webkit-text-security` 가 input 전용이라 textarea 를 가릴 수단이 없던 건. argus.js `data-ag-reveal` 이 input·textarea 공통으로 `is-masked` 토글(`ag:secret-toggle`).
- `.ag-segmented` 에 `max-width: 100%; overflow-x: auto`(스크롤바 숨김) + 항목 `flex: none` — `.ag-nav` 와 같이 항목이 많아도 뷰포트를 밀지 않음. 탭 5개 화면에서 400px 가로 스크롤이 나던 건. 매핑표에 선택 기준(3~4개 segmented / 그 이상 nav·tabs) 추가.
- `.ag-table--clickable` / `tr.is-clickable` — 행 전체가 링크인 목록: `cursor: pointer`, hover 에 액센트 기운, `tr[tabindex]` 포커스 링, `.ag-td--actions` 안은 기본 커서. 커서가 기본값이라 클릭 가능함이 드러나지 않던 건.
- 단색 카드(`.ag-card--accent/--accent2/--inverse`)가 안쪽에서 `--ag-text/-2/-3` `--ag-border(-strong)` `--ag-surface-2/-3/-hover` 토큰을 재정의 — `.ag-text-2/-3` 만 보정하던 것을 토큰 단위로 바꿔 `.ag-label` `.ag-hint` `.ag-stat__label` `.ag-kv dt` `.ag-card__foot` `.ag-btn--outline` 등 토큰을 쓰는 모든 컴포넌트가 배경 위에서 읽힌다 (violet·yellow × 다크·라이트 대비 단언). 액센트 카드를 포기하고 일반 카드로 우회하던 건.
- `--ag-chart-other` / `--ag-cat-other`(+`-soft` `-text`) — "기타" 조각용 중립 회색(다크 #7a7f90, 라이트 #a0a5b8, 명도 밴드 안). `.ag-bars__seg--other` `.ag-cols__bar--other` `.ag-dot--other` `.ag-badge--other` `.ag-avatar--other`. `AG.charts.palette(n)` 은 5번째(마지막)를 기타 회색으로, `apex()` 는 series 수에 맞춰 colors 자동 — 상위 4 + 기타 도넛/stacked bar 에서 기타가 1번 색을 반복하던 건.
- `.ag-qr__pending` — QR 생성 전 180px 플레이스홀더(shimmer, 흰 박스 위라 테마 무관 회색). 템플릿의 인라인 크기·`#666` 우회 제거. `.ag-quick-action__body` > `__title` + `__meta` 2줄 라벨, `__end` 오른쪽 끝 아이콘 — 부제를 `data-tip` 으로 돌리던 건.
- 아이콘을 문맥으로 잡는 규칙 47개(`.ag-input-group` 선행 아이콘 위치, `.ag-user` 캐럿, `.ag-auth__logo-box`·`.ag-brand-mark`·`.ag-dropzone`… 크기, 사이드바·cmdk·토스트·알림·승인 색)를 전부 `:is(.ag-icon, [class*="ph-"])` 로 — Phosphor `<i>` 가 svg 와 같은 대우를 받는다. 크기 규칙에는 `font-size` 동반. `.ag-input-group--end:not(:has(> …))` 도 포함. 로그인 이메일 입력의 Phosphor 아이콘이 입력칸 밖으로 밀리던 건. 템플릿의 `<i class="ph-… ag-icon">` 우회 제거.
- `.ag-only-dark` / `.ag-only-light` 가 Phosphor `<i>` 에서 안 먹던 건 — phosphor.js 가 런타임에 `<head>` 끝에 넣는 `[class^="ph-"] { display: inline-block }` 이 같은 특이도로 뒤에 와서 `display:none` 을 덮음. 숨기는 규칙만 `!important` 로 두고(`:root:not([data-theme=light]) .ag-only-light`, `:root[data-theme=light] .ag-only-dark`) 보이게 하는 규칙은 없애 요소 본래 display 를 유지. 다크에서 해·달이 둘 다 보이던 문제.
- `.ag-btn--ghost.ag-btn--danger` (투명·중립 → hover 시 crit-soft/crit 글자), `.ag-btn--outline.ag-btn--danger` (crit 테두리 → hover 시 crit-soft). 테이블 행의 삭제 버튼처럼 평소엔 조용해야 하는 파괴적 액션 — `--danger` 가 상시 붉게 칠해져 `--ghost` 와 조합이 안 되던 건.
- 문서·카탈로그 정리: README 를 1.1.0 상태로 (dist 크기, 변형 선언 순서·소유권 원칙, 피드백 루프 처리 목록, `--ag-seq` 토큰 행, check.py 53항목, 빌드 체인). 카탈로그에 3단계 로그인 조각(`.ag-auth__email-chip` `.ag-otp-input` `.ag-auth__qr` `__qr-icon` `.ag-auth__foot` `__mobile-foot`) 카드 — CSS 에만 있고 예시가 없던 마지막 셀렉터들. 이제 `css/` 의 모든 클래스가 카탈로그·매트릭스·예시 중 한 곳에 나온다.
- `button.ag-card` 에 `align-items: stretch` — 크로미움 UA 의 `button { align-items: center }` 가 안쪽 행을 shrink-wrap 시켜 `.ag-cluster--between` 오른쪽 정렬과 `.ag-code-block` 전체 폭이 깨지던 건. 서비스의 인라인 `align-items:stretch` 우회 불필요.
- `.ag-list__item.is-active` 선택 상태 (액센트 soft 배경 + 액센트 테두리, count 배지 액센트) + `button.ag-list__item` 리셋(폭·정렬·폰트). `--divided` 안에서는 왼쪽 액센트 바. 팀 필터 같은 선택 목록이 사이드바 밖에서 `.ag-sidebar__item` 을 빌려 쓰던 건.
- 순차 색 램프 토큰 `--ag-seq-1..5` (다크·라이트, `--ag-chart-1` → `--ag-surface-2` color-mix 15/36/57/78/100%) + `.ag-heat--1..5`. `AG.charts.sequential(n, base?)` 가 같은 값을 rgb 로 돌려주고, `AG.charts.heatRanges(min,max)` 가 Apex `colorScale.ranges` 를 만든다. `apex({type:'heatmap'})` 은 enableShades 를 끄고 series 범위로 램프를 자동 적용, 셀 경계는 `--ag-chart-grid` — 라이트에서 Apex 자체 shade 가 흰색으로 흐려져 셀이 사라지던 문제. `.ag-heat` 에 `--ag-chart-grid` 1px 안쪽 테두리를 넣어 값 0 셀도 카드와 구분. `--crit` 안의 `--empty` 가 crit 램프에 덮이던 것 수정.
- **버전 규율**: 동작이 바뀌는 수정(간격·래퍼·소유권)은 minor 를 올린다. `dist/VERSION` 이 서비스가 쓰는 버전의 기준.
- `argus.js` 를 `<head>` 에서 로드해도 사이드바 접힘·그룹·노드 상태 복원과 차트 호버가 동작 (DOM 준비 후 초기화). 권장 위치는 여전히 body 끝(또는 `defer`) — README 스니펫에 명시. `AG.chartHover()` 로 동적 차트에 다시 붙일 수 있음.
- 접힌 사이드바(`is-collapsed`)·dual 모드가 Phosphor `<i class="ph-…">` 아이콘까지 숨기던 모순 — `:not([class*="ph-"])` 추가. 서비스가 `ag-icon` 을 중복 표기할 필요 없음.
- `package.json`(devDependencies: esbuild, lightningcss-cli) — `npm i` 한 번이면 JS 도 제대로 minify (13.4KB → 10.5KB). build.sh 가 저장소 node_modules/.bin → PATH → npx 순으로 찾고, 없으면 기존 sed 폴백.
- `tools/check.py` — 값 단언 회귀 40항목: 페이지 에러·400px 가로 스크롤, 배지 톤×모양·solid, input-group 양끝 패딩, form-grid span·열 수, 토스트 쌓임, a/button 카드 flex, 범주·아바타 대비(다크·라이트), 오버레이 소유권 8시나리오, 래퍼 스택·간격 토큰, tabs 1440~3840, 폴백 간격. 첫 실행에서 라이트 `--ag-warn-text` 대비 4.29 를 잡아 `#9a5600` 으로 조정.
- 변형 선언 순서 원칙(모양 → 톤 → 조합)으로 `.ag-badge` 블록 재정렬 — `--count` 의 `:not()` 7개 체인 제거, 중복 선언 정리. 간격 폴백은 "클래스 없는 부모 안에서만" 으로 범위를 좁혀 컨테이너 목록 자체를 없앰 (`:where()` 특이도 0).
- **argus.js 오버레이 소유권 원칙** — 바깥 클릭·ESC 가 모든 `.ag-modal-overlay` / `.ag-drawer` / `.ag-dropdown` / `.ag-combobox` 를 닫던 설계를 "자기가 `data-ag-open`·⌘K 로 연 것만 닫음" 으로 변경. Alpine/Vue/React 가 제어하는 오버레이를 `hidden !important` 로 잠그던 문제(모르면 조용히 고장) 해소. 표시 토글은 `is-open` 클래스 + `hidden` 병행, 닫기 직전 cancelable `ag:overlay-close`(reason: button/backdrop/escape) · `ag:overlay-closed` · `ag:overlay-open` 이벤트, `AG.overlay.open/close/owns` API. 명시적 `data-ag-close` 버튼은 소유와 무관하게 동작(마크업이 opt-in).
- `.ag-glow` 복원 — 미검증 정리 때 삭제했으나 서비스(`.ag-app.ag-glow`)가 쓰고 있었음. 매트릭스에 데모 추가.
- `.ag-app--tabs` 상단바가 3,224px 이상 초광폭에서 두 행이 한 줄로 나란히 붙던 버그 — wrap flex 에서 `__row` 의 `max-width` 가 flex-basis 가 된 탓. 상단바를 블록으로 쌓도록 변경(행 내부만 flex). `tools/shots.py` 에 3400px 레이아웃 회귀 추가.
- `.ag-page` — 화면 내용을 감싸는 `<div x-data>` 래퍼가 `.ag-main` 직계가 되면 gap 이 래퍼 하나에만 걸려 안쪽 블록이 0px 로 붙던 문제(Harpoon 전 화면). 래퍼에 `.ag-page` 를 붙이면 같은 스택이 되고, 클래스 없는 div / `[x-data]` 래퍼는 자동 적용.
- **기본 간격 상향 + 토큰화**: 카드 사이 `--ag-gap-grid` 20 → 24px, 본문 블록 사이 `--ag-gap-main` 24 → 32px, 섹션 `--ag-gap-section` 16 → 20px (Harpoon 라이트 대시보드에서 카드가 붙어 보인다는 피드백). 서비스는 `:root` 에서 토큰만 바꾸면 됨. 클래스 없는 부모 안에 `.ag-card + .ag-card`, `.ag-btn + .ag-btn` 을 그냥 나란히 두었을 때의 기본 간격 폴백 추가 (부모에 클래스가 있으면 그쪽 gap 에 맡김).

## 1.0.0 — 2026-10-02 · 공개 첫 릴리스
- 이름을 **Argus CSS Framework** 로, 접두사를 `ka-` → **`ag-`** 로 (클래스·토큰 `--ag-*`·data 속성·JS 전역 `AG`·localStorage 키 `ag-theme`). 배포 파일명 `argus.*`.
- 컬러 테마를 색 이름 7종으로: `red` `orange` `yellow` `green` `blue` `indigo` `violet` — 원색을 한 톤 눌러 자연스럽게, 다크·라이트 각각, 액센트 위 글자 대비 확인.
- 사내 전용 문서·템플릿을 걷어내고 Go html/template 적용 예시만 일반화해 남김. MIT 라이선스.
- 샘플 페이지 프로필을 Andy 로. 컬러 테마 선택은 하단 데모 네비에서 (모든 페이지).
- `.ag-avatar` 톤 변형 `--good/--warn/--crit/--info/--accent2/--cat1~4/--neutral` — 카탈로그에 인라인 style 로 14번 반복되던 것 교체. 서비스에서도 아바타 색은 클래스로.
- **조합 매트릭스** `examples/matrix.html` (`tools/gen_matrix.py` 생성): 배지 12톤 × 9모양, 버튼 7변형 × 9상태, 카드·타일·입력·피드백·차트·패턴·유틸 전 변형을 격자로. 여기서 바로 잡힌 누락: `.ag-badge--solid.ag-badge--info / --accent2`, `.ag-banner--info`, `.ag-donut--sm` 중앙 글자 넘침.
- 미검증 셀렉터 정리: 124개 중 쓸 것은 매트릭스/레이아웃 페이지에 예시 추가(focus-wide·dual-nosidebar·underline 탭 토글 포함), 죽은 것 삭제 — `.ag-table--skeleton`, `.ag-auth__logo/__logo-mark/__footer`(구 인증 마크업), `.ag-spark__end`. 남은 미검증 0 (JS 가 문자열로 붙이는 모드 클래스 제외).
- `.ag-input-group--end` 가 `padding-left` 를 덮어 선행 아이콘과 같이 못 쓰던 문제 — 오른쪽 여백만 추가하도록. 아이콘 + `--end` 조합 동작.
- `.ag-field--span2 / --span3` (form-grid 중간 폭, "Host 2칸 : Port 1칸"). 720px 이하 자동 전체 폭.
- `a.ag-card` / `button.ag-card` 기본값(왼쪽 정렬·밑줄 제거·폰트 상속·전체 폭·포커스 링 — `display` 는 건드리지 않아 `.ag-card` 의 flex column·gap 이 그대로 적용) + `.ag-card.is-selected`. 카드를 링크/버튼으로 쓸 때 인라인 style 이 필요 없다. 유틸 `.ag-text-left`, `.ag-scroll-y`(`--sm/--md/--lg`, `--ag-scroll-max`) 추가.
- `.ag-tile--stack` (라벨 위·값 아래 세로 타일) 추가 — 기본 `.ag-tile` 은 가로 space-between 이라 세로 콘텐츠를 넣으면 가운데가 비던 오용 대응. `.ag-form-grid--2/--3/--4` 열 고정 변형 추가 — auto-fit 에 `--full` 이 섞이면 넓은 화면에서 트랙이 쪼개지는 문제의 올바른 사용법. 카탈로그에 예시·주의 문구, principles "쓰지 말 것" 에 추가.
- `.ag-badge--count` 가 뒤에 선언돼 `--accent` 등 톤 배경을 덮던 버그 — count 는 모양만 담당하고 배경은 톤 변형이 정하도록 분리. `--count --accent/--crit/--cat1/--inverse` 조합 전부 동작.
- 범주색 `--ag-cat-1~4` (+ `-soft` / `-text`) 토큰과 `.ag-badge--cat1~4`(+ `--solid`), `.ag-tag--cat1~4`, `.ag-dot--cat1~4` 추가 — 엔진·태그·팀 같은 "종류" 를 상태색 없이 구분. 차트 범주색과 같은 네 가지, 라이트는 글자색을 한 단계 깊게 (4.5:1).
- `.ag-toast-stack--static` 이 모달 위로 올라오던 버그 수정 — flex 아이템은 `position: static` 이어도 `z-index` 가 살아 쌓임 맥락을 만든다 (90 > 모달 80). `z-index: auto` 로 해제.
- `.ag-toast--warn` / `--info` 추가 (기존 good/crit 만 있었음). 4종 모두 왼쪽 3px 톤 바로 구분. `AG.toast(msg,'info')` 도 그대로 동작.
- 컴포넌트 카탈로그 `.ag-qr` 예시에 실제 QR(otpauth 데모 URL, SVG) 추가. 720px 이하 상단 바 브랜드 축소·말줄임(좁은 화면 가로 스크롤 방지).
- `fonts/fetch-fonts.sh` 수정: `awk | while read` 가 @font-face 블록을 줄 단위로 끊어 `src` 만 남던 버그. 블록을 한 줄로 펴서 처리, 파일명 `NotoSansKR-400-12.woff2` 꼴, 결과 검증(블록·src 수 일치), BSD sed/awk 호환, `GOOGLE_CSS=` 드라이런. 2차 수정: 주석 없는 블록(Noto Sans KR 한글 서브셋 480개)이 `IFS=탭 read` 의 선행 탭 처리에 밀려 통째로 빠지던 문제 — 줄을 통째로 읽어 직접 쪼개고, 검증을 원본 블록 수 일치 + 한글(U+D55C) 담당 블록 ≥ 굵기 수로 강화.

### 공개 전 이력 (요약)
- 0.6 경량화: dist 는 minified 만, 전체 / core / patterns / charts / auth-landing 번들, JS minify.
- 0.5 백로그 전수 구현: 날짜 범위·배너·알림 센터·승인 카드·⌘K·마법사·콤보박스·JSON 트리·인라인 편집·스켈레톤·밀도 토글·인쇄·forced-colors·키보드 조작, 대비 복구, 리터럴 색 린트, 시각 회귀 스크립트, 디자인 원칙 문서.
- 0.4 표면 깊이·타이포 스케일·폰트 self-host 키트. 0.3 레이아웃 모드 6종, 상단 바 사용자 메뉴, 외부 인증 버튼, Slack 미리보기, 아코디언, 컬러 테마, 인증 페이지 표준화. 0.2 차트·패턴·JS 프리셋. 0.1 최초.
