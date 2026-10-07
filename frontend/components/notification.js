/**
 * =====================================================================
 * REUSABLE COMPONENT: NOTIFICATIONS / TOASTS
 * =====================================================================
 */

(function (window) {
  'use strict';

  function showToast(message, type) {
    type = type || 'info'; // 'success', 'error', 'info'

    var container = document.getElementById('appToastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'appToastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    var icon = 'ℹ️';
    if (type === 'success') icon = '✅';
    else if (type === 'error') icon = '❌';

    var toast = document.createElement('div');
    toast.className = 'toast toast-' + type;
    toast.innerHTML = '<span>' + icon + '</span><span>' + message + '</span>';
    container.appendChild(toast);

    setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(50px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(function () {
        toast.remove();
      }, 300);
    }, 3500);
  }

  window.showToast = showToast;

})(window);
