/* 许愿表单地址（飞书多维表格表单，匿名可填） */
window.WISH_FORM_URL = 'https://my.feishu.cn/share/base/shrcn1z7EPgbfl4G5gMhfcjxDFk';

/* 兜底接管「许愿」按钮：复制已写内容 + 同标签跳转，避免新标签被内置浏览器拦截 */
(function () {
  'use strict';
  var URL_ = window.WISH_FORM_URL;

  function copyText(t) {
    if (!t) return;
    try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t).catch(function () {}); return; } } catch (e) {}
    try {
      var ta = document.createElement('textarea');
      ta.value = t; ta.style.position = 'fixed'; ta.style.left = '-9999px';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (e2) {}
      ta.remove();
    } catch (e3) {}
  }

  function go(t) {
    copyText(t);
    var tip = document.getElementById('toast');
    if (tip) { tip.textContent = t ? '愿望已复制，正在打开表单 ✨' : '正在打开表单 ✨'; tip.classList.add('show'); }
    setTimeout(function () { window.location.href = URL_; }, 240);
  }

  function val() {
    var i = document.getElementById('wishInput');
    return i ? i.value.trim() : '';
  }

  function grab(e) {
    var el = e.target && e.target.closest ? e.target.closest('#wishSubmit') : null;
    if (!el) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    go(val());
  }

  function key(e) {
    if (e.key !== 'Enter') return;
    if (!e.target || e.target.id !== 'wishInput') return;
    e.preventDefault();
    e.stopPropagation();
    go(val());
  }

  function init() {
    document.addEventListener('click', grab, true);
    document.addEventListener('keydown', key, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
