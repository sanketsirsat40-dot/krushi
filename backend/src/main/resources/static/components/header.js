/**
 * =====================================================================
 * REUSABLE COMPONENT: HEADER & TOP-BAR
 * Renders uniform header with All-India Mandi selection & user profile
 * =====================================================================
 */

(function (window) {
  'use strict';

  function renderHeader(containerId, options) {
    var container = document.getElementById(containerId);
    if (!container) return;

    options = options || {};
    var isSubDir = options.isSubDir || false;
    var rootPath = isSubDir ? '../' : '';

    var user = window.Auth ? window.Auth.getUser() : null;
    var currentMarket = window.KBS ? window.KBS.getSelectedMarket() : { marketNameMr: 'कृषी उत्पन्न बाजार समिती' };
    var lang = window.KBS ? window.KBS.getCurrentLang() : 'mr';

    var roleBadge = '';
    if (user) {
      var rClass = 'badge-farmer';
      var rText = 'शेतकरी';
      if (user.role === 'ROLE_STAFF') { rClass = 'badge-staff'; rText = 'लिपिक'; }
      else if (user.role === 'ROLE_SUPERVISOR') { rClass = 'badge-supervisor'; rText = 'पर्यवेक्षक'; }
      else if (user.role === 'ROLE_ADMIN') { rClass = 'badge-admin'; rText = 'प्रशासक'; }
      roleBadge = '<span class="role-badge ' + rClass + '">' + rText + '</span>';
    }

    var html = '' +
      '<div class="top-bar">' +
        '<div class="top-bar-left">' +
          '<span>🇮🇳 भारत सरकार • कृषी पणन संचालनालय • राष्ट्रीय ई-मंडी नेटवर्क</span>' +
          '<button type="button" class="mandi-select-chip" onclick="window.Modal ? window.Modal.openMandiSelector() : null" title="बाजार समिती बदला">' +
            '📍 <strong>' + (currentMarket.marketNameMr || currentMarket.marketName) + '</strong>' +
            '<span style="text-decoration: underline; font-size: 0.7rem; color: #fde68a;">(बदला ▾)</span>' +
          '</button>' +
        '</div>' +

        '<div class="top-bar-right">' +
          '<button type="button" class="btn btn-outline btn-sm" onclick="window.Modal ? window.Modal.openKisanAlerts() : null" style="background: rgba(255,255,255,0.15); color: #fef3c7; border: none;">' +
            '📱 किसान संदेश (Kisan Feed)' +
          '</button>' +
          '<button type="button" class="btn btn-outline btn-sm" onclick="window.KBS.setCurrentLang(\'' + (lang === 'mr' ? 'en' : 'mr') + '\')" style="color: #ffffff;">' +
            '🌐 ' + (lang === 'mr' ? 'English' : 'मराठी') +
          '</button>' +
        '</div>' +
      '</div>' +

      '<div class="navbar">' +
        '<a href="' + rootPath + 'index.html" class="brand">' +
          '<div class="brand-icon">🌾</div>' +
          '<div class="brand-text">' +
            '<h1>' + (currentMarket.marketNameMr || 'अखिल भारतीय कृषी उत्पन्न बाजार समिती') + '</h1>' +
            '<p>' + (currentMarket.locationAddress || 'All India Agricultural Produce Market Committee Gateway') + '</p>' +
          '</div>' +
        '</a>' +

        '<div class="nav-links">' +
          '<a href="' + rootPath + 'index.html" class="btn btn-outline">मुख्य पृष्ठ</a>' +
          (user ? (
            '<div style="display: flex; align-items: center; gap: 0.6rem;">' +
              roleBadge +
              '<span style="font-size: 0.8rem; font-weight: 700; color: #e2e8f0;">' + user.fullName + '</span>' +
              '<button type="button" class="btn btn-danger btn-sm" onclick="window.Auth.logout()">बाहेर पडा</button>' +
            '</div>'
          ) : (
            '<a href="' + rootPath + 'login.html" class="btn btn-gold">लॉगिन / नोंदणी करा →</a>'
          )) +
        '</div>' +
      '</div>';

    container.className = 'apmc-header';
    container.innerHTML = html;
  }

  window.renderHeader = renderHeader;

})(window);
