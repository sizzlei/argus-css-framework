/* toast: AG.toast(message, type, ms) */
(function () {
  'use strict';
  /* ---- 토스트 API: AG.toast('저장되었습니다', 'good', 4000) ----
     2.0.5(Harbinger): message 는 글자로만 넣는다(textContent). 서버 응답 · 사용자 입력이 섞인 메시지의 마크업이 실행되지 않는다.
     굵은 제목 · 링크가 필요하면 DOM 노드를 넘긴다: AG.toast(node, 'info') — 노드는 서비스가 직접 만든 것이므로 그대로 붙인다.
     2.0.6(Harbinger): 모달 <dialog>(showModal)가 열려 있으면 그 바깥은 inert 라 body 의 토스트는 배경 막 뒤에 깔리고 닫기도 못 누른다.
     popover="manual" 로 최상위 층에 올려도 dialog 밖이면 똑같이 막힌다(Chromium 실측) → 스택을 열린 dialog 안으로 옮긴다.
     dialog 안에서도 스택은 position: fixed 라 화면 우하단 그대로. dialog 가 닫히면 남은 토스트는 body 스택으로 돌아간다. */
  var AG = window.AG = window.AG || {};
  var SEL = ':scope > .ag-toast-stack:not(.ag-toast-stack--static)';
  function topModal() {
    var ds = document.querySelectorAll('dialog[open]');
    for (var i = ds.length - 1; i >= 0; i--) { try { if (ds[i].matches(':modal')) return ds[i]; } catch (e) { return ds[i]; } }
    return null;
  }
  function stackIn(host) {
    var s = host.querySelector(SEL);
    if (!s) {
      s = document.createElement('div'); s.className = 'ag-toast-stack';
      host.appendChild(s);
      if (host.tagName === 'DIALOG') host.addEventListener('close', function () { moveAll(s, stackIn(document.body)); s.remove(); }, { once: true });
    }
    return s;
  }
  function moveAll(from, to) { while (from && from.firstElementChild) to.appendChild(from.firstElementChild); }
  /* 토스트가 이미 떠 있는데 모달이 열리면 안으로 데려간다 — argus.js 로 열면 ag:overlay-open, 서비스가 showModal() 하면 toggle(지원 브라우저) */
  function adopt(e) {
    var d = e.target;
    if (!d || d.tagName !== 'DIALOG' || !d.open) return;
    var body = document.body.querySelector(SEL);
    if (body && body.firstElementChild && topModal() === d) moveAll(body, stackIn(d));
  }
  document.addEventListener('ag:overlay-open', adopt);
  document.addEventListener('toggle', adopt, true);

  AG.toast = function (message, type, ms) {
    var stack = stackIn(topModal() || document.body);
    var t = document.createElement('div');
    t.className = 'ag-toast' + (type ? ' ag-toast--' + type : '');
    t.setAttribute('role', type === 'crit' ? 'alert' : 'status');
    var dot = document.createElement('span');
    dot.className = 'ag-dot' + (type ? ' ag-dot--' + type : '');
    var msg = document.createElement('div');
    msg.className = 'ag-toast__msg';
    if (message instanceof Node) msg.appendChild(message);
    else msg.textContent = message == null ? '' : String(message);
    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'ag-btn ag-btn--icon ag-btn--ghost ag-btn--sm';
    close.setAttribute('data-ag-toast-close', '');
    close.setAttribute('aria-label', '닫기');
    close.textContent = '×';
    t.append(dot, msg, close);
    stack.appendChild(t);
    if (ms !== 0) setTimeout(function () { t.remove(); }, ms || 4000);
    return t;
  };
})();
