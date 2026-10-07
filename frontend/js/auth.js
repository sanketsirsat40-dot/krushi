/**
 * =====================================================================
 * ALL INDIA KRUSHI BAJAR SAMITI (APMC) - AUTHENTICATION SERVICE
 * Manages user session, JWT storage, and role-based page protection
 * =====================================================================
 */

(function (window) {
  'use strict';

  var Auth = {
    getUser: function () {
      try {
        var u = localStorage.getItem('kbs_user');
        return u ? JSON.parse(u) : null;
      } catch (e) {
        return null;
      }
    },

    setUser: function (user, token) {
      if (user) {
        localStorage.setItem('kbs_user', JSON.stringify(user));
        localStorage.setItem('kbs_user_id', String(user.userId));
      } else {
        localStorage.removeItem('kbs_user');
        localStorage.removeItem('kbs_user_id');
      }
      if (token) {
        localStorage.setItem('kbs_token', token);
      } else if (!user) {
        localStorage.removeItem('kbs_token');
      }
    },

    isAuthenticated: function () {
      return !!this.getUser();
    },

    getRole: function () {
      var user = this.getUser();
      return user ? user.role : null;
    },

    logout: function () {
      localStorage.removeItem('kbs_user');
      localStorage.removeItem('kbs_user_id');
      localStorage.removeItem('kbs_token');
      // Redirect to login or root
      var path = window.location.pathname;
      if (path.indexOf('/farmer/') !== -1 || path.indexOf('/staff/') !== -1 ||
          path.indexOf('/supervisor/') !== -1 || path.indexOf('/admin/') !== -1) {
        window.location.href = '../login.html';
      } else {
        window.location.href = 'login.html';
      }
    },

    // Enforce role-based access for protected pages
    requireRole: function (allowedRoles) {
      var user = this.getUser();
      if (!user) {
        var depth = window.location.pathname.indexOf('/farmer/') !== -1 ||
                    window.location.pathname.indexOf('/staff/') !== -1 ||
                    window.location.pathname.indexOf('/supervisor/') !== -1 ||
                    window.location.pathname.indexOf('/admin/') !== -1 ? '../' : '';
        window.location.href = depth + 'login.html';
        return false;
      }

      if (allowedRoles && allowedRoles.length > 0) {
        if (!allowedRoles.includes(user.role)) {
          if (window.showToast) {
            window.showToast('अनधिकृत प्रवेश! आपल्या खात्याला या पानाची परवानगी नाही.', 'error');
          }
          this.redirectToDashboard(user.role);
          return false;
        }
      }
      return true;
    },

    redirectToDashboard: function (role) {
      var prefix = '';
      var path = window.location.pathname;
      if (path.indexOf('/farmer/') !== -1 || path.indexOf('/staff/') !== -1 ||
          path.indexOf('/supervisor/') !== -1 || path.indexOf('/admin/') !== -1) {
        prefix = '../';
      }

      if (role === 'ROLE_FARMER') {
        window.location.href = prefix + 'farmer/dashboard.html';
      } else if (role === 'ROLE_STAFF') {
        window.location.href = prefix + 'staff/dashboard.html';
      } else if (role === 'ROLE_SUPERVISOR') {
        window.location.href = prefix + 'supervisor/dashboard.html';
      } else if (role === 'ROLE_ADMIN') {
        window.location.href = prefix + 'admin/dashboard.html';
      } else {
        window.location.href = prefix + 'index.html';
      }
    }
  };

  window.Auth = Auth;

})(window);
