/* unbadge - hide the "Powered by Netlify" badge.
 *
 * Zero dependencies. Works as a <script> tag or a module:
 *
 *   <script src="unbadge.js"></script>
 *
 *   const unbadge = require('unbadge');
 *   unbadge.hide();
 *
 * Prefer Netlify's documented switch when your plan allows it:
 * Project configuration > General > Powered by Netlify badge.
 */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.unbadge = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var STYLE_ID = 'unbadge-style';

  var SELECTOR = [
    '#nl-badge-frame',
    '#nl-badge',
    '#netlify-badge',
    '.netlify-badge',
    '[data-netlify-badge]',
    '[id^="nl-badge"]',
    'iframe[src*="netlify.com/badge"]',
    'iframe[src*="netlify-badge"]',
    'iframe[src*="app.netlify.com/badge"]'
  ].join(',');

  var CSS =
    SELECTOR + '{' +
      'display:none !important;' +
      'visibility:hidden !important;' +
      'opacity:0 !important;' +
      'width:0 !important;' +
      'height:0 !important;' +
      'min-width:0 !important;' +
      'min-height:0 !important;' +
      'max-width:0 !important;' +
      'max-height:0 !important;' +
      'margin:0 !important;' +
      'padding:0 !important;' +
      'border:0 !important;' +
      'pointer-events:none !important;' +
      'z-index:-1 !important;' +
    '}';

  function getDoc() {
    return typeof document !== 'undefined' ? document : null;
  }

  function hide() {
    var doc = getDoc();
    if (!doc) return false;
    if (!doc.getElementById(STYLE_ID)) {
      var style = doc.createElement('style');
      style.id = STYLE_ID;
      style.setAttribute('data-unbadge', '');
      style.textContent = CSS;
      (doc.head || doc.documentElement).appendChild(style);
    }
    return true;
  }

  function show() {
    var doc = getDoc();
    if (!doc) return false;
    var style = doc.getElementById(STYLE_ID);
    if (style && style.parentNode) style.parentNode.removeChild(style);
    return true;
  }

  var api = {
    hide: hide,
    show: show,
    selector: SELECTOR,
    styleId: STYLE_ID
  };

  var doc = getDoc();
  if (doc) {
    if (doc.readyState === 'loading') {
      doc.addEventListener('DOMContentLoaded', hide, { once: true });
    } else {
      hide();
    }
  }

  return api;
});
