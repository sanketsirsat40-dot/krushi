/**
 * =====================================================================
 * SUPERVISOR MODULE JAVASCRIPT LOGIC
 * =====================================================================
 */

(function (window) {
  'use strict';

  var Supervisor = {
    initDashboard: function () {
      var requests = window.KBS.getStorage('kbs_requests', []);
      var lots = window.KBS.getStorage('kbs_lots', []);

      var pendingReqs = requests.filter(function (r) { return r.status === 'PENDING'; }).length;
      var readyForOffer = lots.filter(function (l) { return l.grossWeightKg > 0 && !l.offeredRate; }).length;
      var purchasedLots = lots.filter(function (l) { return l.status === 'PURCHASED'; }).length;

      var elPendingReqs = document.getElementById('supPendingReqs');
      if (elPendingReqs) elPendingReqs.innerText = pendingReqs + ' विनंत्या';

      var elReadyOffer = document.getElementById('supReadyOffer');
      if (elReadyOffer) elReadyOffer.innerText = readyForOffer + ' लॉट्स';

      var elPurchased = document.getElementById('supPurchased');
      if (elPurchased) elPurchased.innerText = purchasedLots + ' सौदे';

      this.renderOffersTable('supOffersTable', lots);
    },

    renderOffersTable: function (tableId, lots) {
      var tbody = document.getElementById(tableId);
      if (!tbody) return;

      if (!lots || lots.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 2rem; color: var(--text-muted);">लॉट्स आढळले नाहीत.</td></tr>';
        return;
      }

      tbody.innerHTML = lots.map(function (l) {
        var isWeighed = l.grossWeightKg > 0;
        var actionCol = '';

        if (l.status === 'PURCHASED') {
          actionCol = '<span style="color: #059669; font-weight: 800;">खरेदी पूर्ण (Form-J)</span>';
        } else if (l.status === 'OFFER_MADE') {
          actionCol = '<span style="color: #d97706; font-weight: 700;">प्रस्ताव पाठवला (₹' + Number(l.offeredRate).toLocaleString('en-IN') + ')</span>';
        } else if (isWeighed) {
          actionCol = '<div style="display: flex; gap: 0.35rem; align-items: center;">' +
            '<input type="number" id="supRate_' + l.lotId + '" class="form-control" style="width: 95px; padding: 0.25rem 0.5rem;" value="' + (l.offeredRate || 4850) + '">' +
            '<button class="btn btn-primary btn-sm" onclick="Supervisor.sendOffer(' + l.lotId + ')">दर पाठवा →</button>' +
          '</div>';
        } else {
          actionCol = '<span style="font-size: 0.75rem; color: var(--text-muted);">पहिले वजन पूर्ण करा</span>';
        }

        return '<tr>' +
          '<td><strong>' + l.lotNumber + '</strong></td>' +
          '<td>' + l.farmerName + '<br><span style="font-size: 0.7rem; color: var(--text-muted);">' + (l.village || 'स्थानिक') + '</span></td>' +
          '<td>' + (l.grainNameMr || l.grainName) + '</td>' +
          '<td>' + (l.netWeightQuintal ? (l.netWeightQuintal + ' क्विंटल') : '-') + '</td>' +
          '<td>' + (l.faqStatus || 'तपासणी बाकी') + '</td>' +
          '<td><span class="badge-status badge-info">' + l.status + '</span></td>' +
          '<td>' + actionCol + '</td>' +
        '</tr>';
      }).join('');
    },

    // Send Rate Offer to Farmer
    sendOffer: async function (lotId) {
      var rateEl = document.getElementById('supRate_' + lotId);
      var rate = parseFloat(rateEl ? rateEl.value : 0);
      if (!rate || rate <= 0) {
        alert("कृपया वैध दर टाका.");
        return;
      }

      try {
        await window.Api.createOffer({ lotId: lotId, rate: rate });
        window.showToast("शासकीय दर प्रस्ताव तयार करून शेतकऱ्याला पाठवला!", "success");
        setTimeout(function () { window.location.reload(); }, 900);
      } catch (err) {
        window.showToast("दर प्रस्ताव पाठवणे अयशस्वी.", "error");
      }
    },

    // Approve Farmer Request Slot
    approveRequest: async function (reqId) {
      var date = prompt("मंजूर आगमन तारीख टाका (उदा. २०२६-०३-२५):", "2026-03-25");
      if (!date) return;
      var slot = prompt("वेळ स्लॉट टाका:", "09:00 AM - 11:00 AM");

      try {
        await window.Api.approveRequest(reqId, { scheduledDate: date, timeSlot: slot || "09:00 AM - 11:00 AM" });
        window.showToast("शेतकरी आगमन वेळ स्लॉट मंजूर केला!", "success");
        setTimeout(function () { window.location.reload(); }, 800);
      } catch (err) {
        window.showToast("मंजुरी अयशस्वी.", "error");
      }
    },

    // Resolve Complaint
    resolveComplaint: function (compId) {
      var note = prompt("तक्रार चौकशी निकाल व अधिकृत शेरा लिहा:");
      if (!note) return;

      var complaints = window.KBS.getStorage('kbs_complaints', []);
      var match = complaints.find(function (c) { return c.complaintId === compId; });
      if (match) {
        match.status = "RESOLVED";
        match.resolutionNotes = note;
        match.resolvedAt = new Date().toISOString();
        window.KBS.setStorage('kbs_complaints', complaints);
        window.showToast("तक्रार निवारण पूर्ण झाले!", "success");
        setTimeout(function () { window.location.reload(); }, 800);
      }
    }
  };

  window.Supervisor = Supervisor;

})(window);
