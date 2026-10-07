/**
 * =====================================================================
 * FARMER MODULE JAVASCRIPT LOGIC
 * =====================================================================
 */

(function (window) {
  'use strict';

  var Farmer = {
    // 1. Initialize Farmer Dashboard
    initDashboard: function () {
      var user = window.Auth.getUser();
      if (!user) return;

      var lots = window.KBS.getStorage('kbs_lots', []);
      var farmerLots = lots.filter(function (l) {
        return l.farmerId === user.userId || l.farmerMobile === user.mobileNumber;
      });

      var totalSettled = farmerLots
        .filter(function (l) { return l.paymentStatus === 'PAID' || l.status === 'PURCHASED'; })
        .reduce(function (sum, l) { return sum + (l.totalAmount || 0); }, 0);

      var pendingOffers = farmerLots.filter(function (l) { return l.status === 'OFFER_MADE'; }).length;

      var elLotsCount = document.getElementById('farmerLotsCount');
      if (elLotsCount) elLotsCount.innerText = farmerLots.length + ' लॉट्स';

      var elSettledAmt = document.getElementById('farmerSettledAmt');
      if (elSettledAmt) elSettledAmt.innerText = window.KBS.formatCurrency(totalSettled);

      var elPendingOffers = document.getElementById('farmerPendingOffers');
      if (elPendingOffers) elPendingOffers.innerText = pendingOffers + ' प्रलंबित';

      this.renderLotsTable('farmerLotsTable', farmerLots);
    },

    // 2. Render Lots Table
    renderLotsTable: function (tableId, lots) {
      var tbody = document.getElementById(tableId);
      if (!tbody) return;

      if (!lots || lots.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 2rem; color: var(--text-muted);">कोणतेही लॉट्स आढळले नाहीत. नवीन विक्री मागणी नोंदवा.</td></tr>';
        return;
      }

      tbody.innerHTML = lots.map(function (l) {
        var statusBadge = '';
        var actionBtn = '';

        if (l.status === 'CREATED') {
          statusBadge = '<span class="badge-status badge-pending">गेट आगमन (टोकन: ' + (l.tokenNumber || '-') + ')</span>';
          actionBtn = '<button class="btn btn-outline-dark btn-sm" onclick="window.Modal.openQrTrace(' + l.lotId + ')">ट्रॅक करा 📱</button>';
        } else if (l.status === 'WEIGHED') {
          statusBadge = '<span class="badge-status badge-info">वजन पूर्ण (' + (l.netWeightQuintal || '-') + ' क्विंटल)</span>';
          actionBtn = '<button class="btn btn-outline-dark btn-sm" onclick="window.Modal.openQrTrace(' + l.lotId + ')">ट्रॅक करा 📱</button>';
        } else if (l.status === 'OFFER_MADE') {
          statusBadge = '<span class="badge-status badge-pending" style="background: #fef3c7; color: #b45309;">दर प्रस्ताव प्राप्त!</span>';
          actionBtn = '<div style="display: flex; gap: 0.35rem;">' +
            '<button class="btn btn-primary btn-sm" onclick="Farmer.respondOffer(' + l.lotId + ', true)">स्वीकारा ✓</button>' +
            '<button class="btn btn-danger btn-sm" onclick="Farmer.respondOffer(' + l.lotId + ', false)">नामंजूर ✕</button>' +
          '</div>';
        } else if (l.status === 'PURCHASED') {
          var isPaid = l.paymentStatus === 'PAID';
          statusBadge = '<span class="badge-status badge-success">' + (isPaid ? 'खरेदी पूर्ण • कॅश वाटप' : 'खरेदी मान्य • काऊंटर बाकी') + '</span>';
          actionBtn = '<button class="btn btn-gold btn-sm" onclick="window.Modal.openFormJReceipt(' + l.lotId + ')">Form-J पावती 📜</button>';
        } else if (l.status === 'REJECTED') {
          statusBadge = '<span class="badge-status badge-danger">दर नामंजूर केला</span>';
          actionBtn = '<span style="font-size: 0.75rem; color: var(--text-muted);">पुनरावलोकन</span>';
        }

        return '<tr>' +
          '<td><strong>' + l.lotNumber + '</strong><br><span style="font-size: 0.7rem; color: var(--text-muted);">' + (l.tokenNumber || '-') + '</span></td>' +
          '<td>' + (l.grainNameMr || l.grainName) + '<br><span style="font-size: 0.7rem; color: var(--text-muted);">' + (l.vehicleNumber || '-') + '</span></td>' +
          '<td>' + (l.netWeightQuintal ? (l.netWeightQuintal + ' क्विंटल') : (l.approxQuantity + ' ' + (l.unit || ''))) + '</td>' +
          '<td>' + (l.faqStatus || 'तपासणी सुरू') + '</td>' +
          '<td>' + (l.offeredRate ? window.KBS.formatCurrency(l.offeredRate) : 'निश्चित होत आहे') + '</td>' +
          '<td><strong style="color: var(--primary);">' + (l.totalAmount ? window.KBS.formatCurrency(l.totalAmount) : '-') + '</strong></td>' +
          '<td>' + statusBadge + '<div style="margin-top: 0.35rem;">' + actionBtn + '</div></td>' +
        '</tr>';
      }).join('');
    },

    // 3. Submit New Sale Request
    submitSaleRequest: async function (e) {
      e.preventDefault();
      var user = window.Auth.getUser();
      if (!user) return;

      var market = window.KBS.getSelectedMarket();
      var cropId = document.getElementById('reqCropSelect').value;
      var grains = window.KBS.getStorage('kbs_grains', []);
      var grain = grains.find(function(g) { return String(g.grainId) === String(cropId); }) || grains[0];

      var approxQty = parseFloat(document.getElementById('reqQuantity').value) || 20;
      var expectedPrice = parseFloat(document.getElementById('reqExpectedPrice').value) || 0;
      var vehicle = document.getElementById('reqVehicle').value.trim();
      var date = document.getElementById('reqDate').value;

      var reqData = {
        farmerId: user.userId,
        farmerName: user.fullName,
        farmerMobile: user.mobileNumber,
        marketId: market.marketId,
        grainId: grain.grainId,
        grainName: grain.grainName,
        grainNameMr: grain.grainNameMr,
        approxQuantity: approxQty,
        unit: grain.standardUnit || "QUINTAL",
        expectedPricePerUnit: expectedPrice,
        vehicleNumber: vehicle,
        expectedSellingDate: date,
        villageLocation: user.village || "स्थानिक",
        status: "PENDING"
      };

      try {
        await window.Api.createRequest(reqData);
        window.showToast("शेतमाल विक्री मागणी यशस्वीरीत्या नोंदवली! टोकन व लॉट जनरेट झाले.", "success");
        setTimeout(function () {
          window.location.href = "my-requests.html";
        }, 1200);
      } catch (err) {
        window.showToast("नोंदणी अयशस्वी: " + (err.error || "कृपया पुन्हा प्रयत्न करा"), "error");
      }
    },

    // 4. Respond to Supervisor Purchase Offer
    respondOffer: async function (lotId, accept) {
      var promptMsg = accept
        ? "आपण हा शासकीय दर मान्य करत आहात का? मान्य केल्यास अधिकृत Form-J पावती तयार होईल."
        : "आपण हा दर नामंजूर करत आहात का?";

      if (!confirm(promptMsg)) return;

      try {
        await window.Api.respondOffer(lotId, accept);
        window.showToast(accept ? "दर मान्य केला! Form-J पावती तयार झाली." : "दर नामंजूर केला.", "info");
        setTimeout(function () { window.location.reload(); }, 800);
      } catch (err) {
        window.showToast("त्रुटी आढळली.", "error");
      }
    },

    // 5. Submit Complaint
    submitComplaint: function (e) {
      e.preventDefault();
      var user = window.Auth.getUser();
      if (!user) return;

      var category = document.getElementById('compCategory').value;
      var subject = document.getElementById('compSubject').value.trim();
      var desc = document.getElementById('compDesc').value.trim();

      var complaints = window.KBS.getStorage('kbs_complaints', []);
      var newComp = {
        complaintId: complaints.length + 1,
        farmerId: user.userId,
        farmerName: user.fullName,
        category: category,
        subject: subject,
        description: desc,
        status: "OPEN",
        createdAt: new Date().toISOString()
      };

      complaints.unshift(newComp);
      window.KBS.setStorage('kbs_complaints', complaints);
      window.showToast("तक्रार नोंदवली गेली! समिती चौकशी अधिकारी लवकरच निर्णय देतील.", "success");
      setTimeout(function () { window.location.reload(); }, 1200);
    }
  };

  window.Farmer = Farmer;

})(window);
