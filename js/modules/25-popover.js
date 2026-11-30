/* popover: 커서를 따라가는 .ag-popover--follow — AG.popover.follow(el, event) · data-ag-popover-follow="id" */
(function () {
  'use strict';
  /* 2.0.5(Harbinger): 공지 목록 행 위 미리보기. 화면 스크립트가 position: fixed 를 직접 붙이던 것을 변형 + 위치 계산으로.
     위치는 CSS 변수(--ag-popover-x/-y)로만 넘긴다 — 스타일 속성 문자열이 아니라 CSSOM 이라 CSP style-src 에 걸리지 않는다.
     커서 오른쪽 아래가 기본, 뷰포트를 넘으면 왼쪽 · 위로 뒤집고 가장자리 8px 안에 가둔다. */
  var AG = window.AG = window.AG || {};
  var GAP = 14, EDGE = 8;
  function place(el, x, y) {
    if (el.hidden) el.hidden = false;
    var w = el.offsetWidth, h = el.offsetHeight, vw = document.documentElement.clientWidth, vh = document.documentElement.clientHeight;
    var left = x + GAP, top = y + GAP;
    if (left + w > vw - EDGE) left = x - GAP - w;
    if (top + h > vh - EDGE) top = y - GAP - h;
    left = Math.max(EDGE, Math.min(left, vw - EDGE - w));
    top = Math.max(EDGE, Math.min(top, vh - EDGE - h));
    el.style.setProperty('--ag-popover-x', Math.round(left) + 'px');
    el.style.setProperty('--ag-popover-y', Math.round(top) + 'px');
    return el;
  }
  AG.popover = {
    place: place,
    follow: function (el, e) { return place(el, e.clientX, e.clientY); },
    hide: function (el) { if (el) el.hidden = true; }
  };

  /* 선언형: 트리거에 data-ag-popover-follow="팝오버 id". 마우스는 커서를, 키보드 포커스는 트리거 왼쪽 아래를 따라간다 */
  var cur = null, curPop = null;
  function popOf(trigger) { return document.getElementById(trigger.getAttribute('data-ag-popover-follow')); }
  function hide() { if (curPop) curPop.hidden = true; cur = curPop = null; }
  document.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') return;
    var t = e.target.closest ? e.target.closest('[data-ag-popover-follow]') : null;
    if (t !== cur) { hide(); if (t) { cur = t; curPop = popOf(t); } }
    if (curPop) place(curPop, e.clientX, e.clientY);
  }, { passive: true });
  document.addEventListener('pointerleave', hide);
  document.addEventListener('focusin', function (e) {
    var t = e.target.closest ? e.target.closest('[data-ag-popover-follow]') : null;
    if (!t || e.target !== t) return;
    hide(); cur = t; curPop = popOf(t);
    if (curPop) { var r = t.getBoundingClientRect(); place(curPop, r.left, r.bottom - GAP + 4); }
  });
  document.addEventListener('focusout', function (e) { if (e.target === cur) hide(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && curPop) hide(); });
  window.addEventListener('scroll', function () { if (cur && document.activeElement !== cur) hide(); }, { passive: true, capture: true });
})();
