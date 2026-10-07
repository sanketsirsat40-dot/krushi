/**
 * =====================================================================
 * STAFF & WEIGHBRIDGE OPERATOR MODULE JAVASCRIPT LOGIC
 * =====================================================================
 */

(function (window) {
  'use strict';

  var Staff = {
    initDashboard: function () {
      var lots = window.KBS.getStorage('kbs_lots', []);

      var elGateCount = document.getElementById('staffGateCount');
      if (elGateCount) elGateCount.innerText = lots.length + ' वाहने';

      var elWeighedCount = document.getElementById('staffWeighedCount');
      if (elWeighedCount) elWeighedCount.innerText = lots.filter(function (l) { return l.grossWeightKg > 0; }).length + ' पूर्ण';

      var elPendingCount = document.getElementById('staffPendingCount');
      if (elPendingCount) elPendingCount.innerText = lots.filter(function (l) { return !l.grossWeightKg; }).length + ' प्रलंबित';

      this.renderStaffLotsTable('staffLotsTable', lots);
    },

    renderStaffLotsTable: function (tableId, lots) {
      var tbody = document.getElementById(tableId);
      if (!tbody) return;

      if (!lots || lots.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem; color: var(--text-muted);">नोंदवलेले कोणतेही लॉट्स नाहीत.</td></tr>';
        return;
      }

      tbody.innerHTML = lots.map(function (l) {
        return '<tr>' +
          '<td><strong>' + l.lotNumber + '</strong><br><span style="font-size: 0.7rem; color: var(--text-muted);">' + (l.tokenNumber || '-') + '</span></td>' +
          '<td>' + l.farmerName + '<br><span style="font-size: 0.7rem; color: var(--text-muted);">' + (l.village || 'स्थानिक') + '</span></td>' +
          '<td>' + (l.grainNameMr || l.grainName) + '<br><span style="font-size: 0.7rem; color: var(--text-muted);">' + (l.vehicleNumber || '-') + '</span></td>' +
          '<td>' + (l.netWeightQuintal ? (l.netWeightQuintal + ' क्विंटल (' + l.netWeightKg + ' kg)') : '<span style="color: #d97706;">काट्यावर बाकी</span>') + '</td>' +
          '<td><span class="badge-status badge-info">' + l.status + '</span></td>' +
          '<td><button class="btn btn-outline-dark btn-sm" onclick="window.Modal.openQrTrace(' + l.lotId + ')">तपशील 📱</button></td>' +
        '</tr>';
      }).join('');
    },

    // Submit Gate Entry & Token
    submitGateEntry: async function (e) {
      e.preventDefault();
      var name = document.getElementById('gateFarmerName').value.trim();
      var mobile = document.getElementById('gateFarmerMobile').value.trim();
      var village = document.getElementById('gateVillage').value.trim();
      var cropSelect = document.getElementById('gateCropSelect');
      var cropName = cropSelect.options[cropSelect.selectedIndex].text;
      var vehicle = document.getElementById('gateVehicle').value.trim();

      var tokenData = {
        farmerName: name,
        farmerMobile: mobile,
        village: village,
        grainName: cropName,
        grainNameMr: cropName,
        vehicleNumber: vehicle,
        approxQuantity: 20
      };

      try {
        await window.Api.createToken(tokenData);
        window.showToast("गेट आगमन टोकन व सेंट्रल लॉट जारी झाला!", "success");
        setTimeout(function () { window.location.href = "tokens.html"; }, 1000);
      } catch (err) {
        window.showToast("त्रुटी आढळली.", "error");
      }
    },

    // Calculate Net Weight dynamically
    calculateNetWeight: function () {
      var gross = parseFloat(document.getElementById('wGross').value) || 0;
      var tare = parseFloat(document.getElementById('wTare').value) || 0;
      var net = Math.max(0, gross - tare);
      var netQ = (net / 100).toFixed(2);

      var disp = document.getElementById('wNetDisplay');
      if (disp) {
        disp.value = net + ' kg (' + netQ + ' क्विंटल)';
      }
    },

    // Submit Certified Weighment
    submitWeighment: async function (e) {
      e.preventDefault();
      var lotId = parseInt(document.getElementById('wLotSelect').value, 10);
      var gross = parseFloat(document.getElementById('wGross').value) || 0;
      var tare = parseFloat(document.getElementById('wTare').value) || 0;

      if (gross <= tare) {
        if (window.showToast) {
          window.showToast("एकूण वजन (Gross) रिकाम्या वजनापेक्षा (Tare) जास्त असणे आवश्यक आहे!", "error");
        }
        return;
      }

      var weighData = {
        lotId: lotId,
        gross: gross,
        tare: tare
      };

      try {
        await window.Api.recordWeighment(weighData);
        window.showToast("वजनकाटा नोंदणी पूर्ण व प्रमाणित!", "success");
        setTimeout(function () { window.location.href = "quality.html"; }, 1000);
      } catch (err) {
        window.showToast("वजन नोंद अयशस्वी.", "error");
      }
    },

    // Submit Quality Inspection
    submitQuality: async function (e) {
      e.preventDefault();
      var lotId = parseInt(document.getElementById('qLotSelect').value, 10);
      var moisture = parseFloat(document.getElementById('qMoisture').value) || 8.5;
      var grade = document.getElementById('qGrade').value;

      var qData = {
        lotId: lotId,
        moisture: moisture,
        grade: grade
      };

      try {
        await window.Api.recordQuality(qData);
        window.showToast("वैज्ञानिक गुणवत्ता तपासणी व FAQ प्रतवारी नोंदवली!", "success");
        setTimeout(function () { window.location.href = "reports.html"; }, 1000);
      } catch (err) {
        window.showToast("गुणवत्ता नोंद अयशस्वी.", "error");
      }
    }
  };

  window.Staff = Staff;

})(window);
