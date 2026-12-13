/* 已停用飞书表单：此文件只负责把提示文案复原成原版，无任何网络请求 */
window.WISH_FORM_URL = '';

(function () {
  'use strict';
  var remembered = '';

  // 记录用户在输入框里写的内容（点“许愿”或按回车时）
  function capture(e) {
    var btn = e.target && e.target.closest ? e.target.closest('#wishSubmit') : null;
    if (!btn && !(e.key === 'Enter' && e.target && e.target.id === 'wishInput')) return;
    var i = document.getElementById('wishInput');
    remembered = i ? i.value.trim() : '';
  }
  document.addEventListener('click', capture, true);
  document.addEventListener('keydown', capture, true);

  // 把新版提示文案换回原版
  var MAP = { '去表单里写下愿望 ✨': 1, '愿望已复制，粘到表单就好 ✨': 1 };
  function fixText(node) {
    var t = node.textContent;
    if (!MAP[t]) return;
    node.textContent = remembered ? '愿望已寄往星空 ✨' : '流星雨来了 ✨';
  }
  function init() {
    var toast = document.getElementById('toast');
    if (!toast) return;
    new MutationObserver(function () { fixText(toast); })
      .observe(toast, { childList: true, characterData: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
