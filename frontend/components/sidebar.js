/**
 * =====================================================================
 * REUSABLE COMPONENT: SIDEBAR NAVIGATION
 * Generates role-specific navigation menu
 * =====================================================================
 */

(function (window) {
  'use strict';

  function renderSidebar(containerId, activePage, role) {
    var container = document.getElementById(containerId);
    if (!container) return;

    var user = window.Auth ? window.Auth.getUser() : null;
    if (!user) return;

    var userRole = role || user.role;
    var menuItems = [];

    if (userRole === 'ROLE_FARMER') {
      menuItems = [
        { id: 'dashboard', label: '📊 डॅशबोर्ड (Overview)', href: 'dashboard.html' },
        { id: 'my-requests', label: '📝 नवीन मागणी व विनंत्या', href: 'my-requests.html' },
        { id: 'market-prices', label: '📈 दैनिक बाजार भाव', href: 'market-prices.html' },
        { id: 'purchase-offers', label: '🏆 दर प्रस्ताव (Offers)', href: 'purchase-offers.html' },
        { id: 'payments', label: '💵 Form-J पावत्या व पेमेंट', href: 'payments.html' },
        { id: 'complaints', label: '⚠️ तक्रार निवारण', href: 'complaints.html' },
        { id: 'profile', label: '👤 माझे शेतकरी प्रोफाईल', href: 'profile.html' },
        { id: 'notifications', label: '📱 किसान संदेश व सूचना', href: 'notifications.html' }
      ];
    } else if (userRole === 'ROLE_STAFF') {
      menuItems = [
        { id: 'dashboard', label: '📊 ऑपरेटर डॅशबोर्ड', href: 'dashboard.html' },
        { id: 'arrivals', label: '🚛 गेट आगमन व वाहने', href: 'arrivals.html' },
        { id: 'tokens', label: '🎫 टोकन व लॉट निर्मिती', href: 'tokens.html' },
        { id: 'lots', label: '📦 लॉट यादी व ट्रॅकिंग', href: 'lots.html' },
        { id: 'weighment', label: '⚖️ इलेक्ट्रॉनिक वजनकाटा', href: 'weighment.html' },
        { id: 'quality', label: '🔬 गुणवत्ता तपासणी (FAQ)', href: 'quality.html' },
        { id: 'reports', label: '📜 वजन स्लिप्स व नोंदवही', href: 'reports.html' }
      ];
    } else if (userRole === 'ROLE_SUPERVISOR') {
      menuItems = [
        { id: 'dashboard', label: '📊 पर्यवेक्षक नियंत्रण', href: 'dashboard.html' },
        { id: 'requests', label: '📅 आगमन शेड्युलिंग', href: 'requests.html' },
        { id: 'corrections', label: '⚖️ वजन दुरुस्ती मंजुरी', href: 'corrections.html' },
        { id: 'quality-review', label: '🏆 गुणवत्ता व छायाचित्रे', href: 'quality-review.html' },
        { id: 'offers', label: '💰 शासकीय दर प्रस्ताव', href: 'offers.html' },
        { id: 'complaints', label: '⚠️ तक्रार चौकशी व निकाल', href: 'complaints.html' }
      ];
    } else if (userRole === 'ROLE_ADMIN') {
      menuItems = [
        { id: 'dashboard', label: '📊 मुख्य प्रशासकीय कक्ष', href: 'dashboard.html' },
        { id: 'prices', label: '📈 दैनिक भाव व्यवस्थापन', href: 'prices.html' },
        { id: 'procurement', label: '💵 कॅश काऊंटर व खरेदी', href: 'procurement.html' },
        { id: 'users', label: '👥 कर्मचारी व शेतकरी डिरेक्टरी', href: 'users.html' },
        { id: 'grains', label: '🌾 शेतमाल / धान्य मास्टर', href: 'grains.html' },
        { id: 'audit', label: '🛡️ सिस्टम ऑडीट लॉग', href: 'audit.html' },
        { id: 'reports', label: '📑 खरेदी व आवक अहवाल', href: 'reports.html' }
      ];
    }

    var html = '' +
      '<div class="sidebar">' +
        '<div class="sidebar-user">' +
          '<div class="sidebar-user-avatar">🌾</div>' +
          '<h3>' + user.fullName + '</h3>' +
          '<p>' + (user.registrationNumber || user.role) + '</p>' +
          '<div style="font-size: 0.7rem; color: var(--text-muted); margin-top: 0.35rem;">' +
            'गाव/पत्ता: <strong>' + (user.village || 'स्थानिक') + '</strong>' +
          '</div>' +
        '</div>' +

        '<ul class="sidebar-menu">' +
          menuItems.map(function (item) {
            var isActive = item.id === activePage ? ' class="active"' : '';
            return '<li><a href="' + item.href + '"' + isActive + '>' + item.label + '</a></li>';
          }).join('') +
        '</ul>' +

        '<div style="margin-top: 1.5rem; padding-top: 1rem; border-top: 1px solid var(--border);">' +
          '<button type="button" onclick="window.Auth.logout()" class="btn btn-outline-dark btn-sm" style="width: 100%; justify-content: center;">' +
            '🔒 सुरक्षित बाहेर पडा' +
          '</button>' +
        '</div>' +
      '</div>';

    container.innerHTML = html;
  }

  window.renderSidebar = renderSidebar;

})(window);
