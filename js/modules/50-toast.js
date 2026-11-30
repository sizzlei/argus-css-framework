/* toast: AG.toast(message, type, ms) */
(function () {
  'use strict';
  /* ---- 토스트 API: AG.toast('저장되었습니다', 'good', 4000) ----
     2.0.5(Harbinger): message 는 글자로만 넣는다(textContent). 서버 응답 · 사용자 입력이 섞인 메시지의 마크업이 실행되지 않는다.
     굵은 제목 · 링크가 필요하면 DOM 노드를 넘긴다: AG.toast(node, 'info') — 노드는 서비스가 직접 만든 것이므로 그대로 붙인다. */
  var AG = window.AG = window.AG || {};
  AG.toast = function (message, type, ms) {
    var stack = document.querySelector('.ag-toast-stack:not(.ag-toast-stack--static)');
    if (!stack) { stack = document.createElement('div'); stack.className = 'ag-toast-stack'; document.body.appendChild(stack); }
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
