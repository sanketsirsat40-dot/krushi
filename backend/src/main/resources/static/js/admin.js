/**
 * =====================================================================
 * ADMINISTRATOR MODULE JAVASCRIPT LOGIC
 * =====================================================================
 */

(function (window) {
  'use strict';

  var Admin = {
    initDashboard: function () {
      var users = window.KBS.getStorage('kbs_users', []);
      var lots = window.KBS.getStorage('kbs_lots', []);

      var purchasedLots = lots.filter(function (l) { return l.status === 'PURCHASED'; });
      var pendingCash = purchasedLots.filter(function (l) { return l.paymentStatus !== 'PAID'; }).length;
      var totalDisbursed = purchasedLots
        .filter(function (l) { return l.paymentStatus === 'PAID'; })
        .reduce(function (sum, l) { return sum + (l.totalAmount || 0); }, 0);

      var elUsersCount = document.getElementById('admUsersCount');
      if (elUsersCount) elUsersCount.innerText = users.length + ' वापरकर्ते';

      var elPendingCash = document.getElementById('admPendingCash');
      if (elPendingCash) elPendingCash.innerText = pendingCash + ' प्रलंबित';

      var elTotalDisbursed = document.getElementById('admTotalDisbursed');
      if (elTotalDisbursed) elTotalDisbursed.innerText = window.KBS.formatCurrency(totalDisbursed);

      this.renderProcurementTable('admProcurementTable', purchasedLots);
    },

    renderProcurementTable: function (tableId, lots) {
      var tbody = document.getElementById(tableId);
      if (!tbody) return;

      if (!lots || lots.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 2rem; color: var(--text-muted);">मंजूर खरेदी सौदे आढळले नाहीत.</td></tr>';
        return;
      }

      tbody.innerHTML = lots.map(function (l) {
        var isPaid = l.paymentStatus === 'PAID';
        var actionCol = isPaid
          ? '<div style="display: flex; gap: 0.35rem; align-items: center;"><span style="color: #059669; font-weight: 800;">वाटप पूर्ण ✓</span><button class="btn btn-gold btn-sm" onclick="window.Modal.openFormJReceipt(' + l.lotId + ')">पावती 📜</button></div>'
          : '<button class="btn btn-primary btn-sm" style="background: #059669;" onclick="Admin.disburseCash(' + l.lotId + ')">रोख रक्कम द्या व पावती द्या 💵</button>';

        return '<tr>' +
          '<td><strong>' + l.lotNumber + '</strong></td>' +
          '<td>' + l.farmerName + '<br><span style="font-size: 0.7rem; color: var(--text-muted);">' + (l.farmerMobile || '-') + '</span></td>' +
          '<td>' + (l.grainNameMr || l.grainName) + '</td>' +
          '<td>' + (l.netWeightQuintal ? (l.netWeightQuintal + ' क्विंटल') : '-') + '</td>' +
          '<td><strong style="color: var(--primary); font-size: 1rem;">' + window.KBS.formatCurrency(l.totalAmount) + '</strong></td>' +
          '<td>' + (isPaid ? '<span class="badge-status badge-success">अदा केले</span>' : '<span class="badge-status badge-pending">काऊंटर बाकी</span>') + '</td>' +
          '<td>' + actionCol + '</td>' +
        '</tr>';
      }).join('');
    },

    // Disburse Cash Payment at Counter
    disburseCash: async function (lotId) {
      if (!confirm("बाजार समिती कॅश काऊंटरवर शेतकऱ्याला रोख रक्कम अदा करून Form-J पावती देण्यास मंजुरी देत आहात का?")) return;

      try {
        await window.Api.disburseCash(lotId);
        window.showToast("पेमेंट वाटप यशस्वी! रोख पावती जनरेट झाली.", "success");
        setTimeout(function () { window.location.reload(); }, 900);
      } catch (err) {
        window.showToast("पेमेंट वाटप अयशस्वी.", "error");
      }
    },

    // Update Commodity Prices
    updatePrice: async function (priceId) {
      var minVal = parseFloat(document.getElementById('pMin_' + priceId).value) || 0;
      var modVal = parseFloat(document.getElementById('pMod_' + priceId).value) || 0;
      var maxVal = parseFloat(document.getElementById('pMax_' + priceId).value) || 0;

      try {
        await window.Api.updatePrice(priceId, {
          minPrice: minVal,
          modalPrice: modVal,
          maxPrice: maxVal,
          trend: modVal > minVal ? "up" : "stable"
        });
        window.showToast("दैनिक बाजार भाव यशस्वीरीत्या अपडेट झाले!", "success");
      } catch (err) {
        window.showToast("भाव अपडेट अयशस्वी.", "error");
      }
    },

    // Create New Official User (Clerk or Supervisor)
    createOfficial: function (e) {
      e.preventDefault();
      var name = document.getElementById('offName').value.trim();
      var uname = document.getElementById('offUsername').value.trim();
      var mobile = document.getElementById('offMobile').value.trim();
      var role = document.getElementById('offRole').value;
      var pass = document.getElementById('offPassword').value;

      var users = window.KBS.getStorage('kbs_users', []);
      var nextId = users.length + 1;
      var newOfficial = {
        userId: nextId,
        username: uname,
        password: pass,
        fullName: name,
        fullNameMr: name,
        mobileNumber: mobile,
        role: role,
        registrationNumber: "IN-APMC-STF-0" + (100 + nextId),
        village: "समिती मुख्यालय"
      };

      users.push(newOfficial);
      window.KBS.setStorage('kbs_users', users);
      window.showToast("नवीन समिती अधिकारी खाते तयार झाले!", "success");
      setTimeout(function () { window.location.href = "users.html"; }, 1000);
    }
  };

  window.Admin = Admin;

})(window);
