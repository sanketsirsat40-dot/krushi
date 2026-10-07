/**
 * =====================================================================
 * REUSABLE COMPONENT: MODALS
 * Form-J Official Receipt, QR Trace, Mandi Selector, and Kisan Alerts
 * =====================================================================
 */

(function (window) {
  'use strict';

  var Modal = {
    // -------------------------------------------------------------
    // 1. ALL-INDIA APMC / KRUSHI BAJAR SAMITI SELECTOR MODAL
    // -------------------------------------------------------------
    openMandiSelector: function () {
      this.closeModal();

      var markets = window.KBS ? window.KBS.ALL_INDIA_MARKETS : [];
      var current = window.KBS ? window.KBS.getSelectedMarket() : markets[0];

      var html = '' +
        '<div class="modal-overlay" id="appModalOverlay" onclick="if(event.target===this) window.Modal.closeModal()">' +
          '<div class="modal-content" style="max-width: 700px;">' +
            '<div class="modal-header">' +
              '<h3>📍 कृषी उत्पन्न बाजार समिती निवडा / बदला (All India APMC Directory)</h3>' +
              '<button type="button" class="modal-close" onclick="window.Modal.closeModal()">✕</button>' +
            '</div>' +
            '<div class="modal-body">' +
              '<p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 1rem;">' +
                'आपण ज्या कृषी उत्पन्न बाजार समितीत खरेदी-विक्री किंवा हिशोब करू इच्छिता, ती समिती निवडा. निवडल्यास संपूर्ण पोर्टलचे नाव, यार्ड, पत्ते व संबंधित शेतमाल बदलतील.' +
              '</p>' +

              '<div style="margin-bottom: 1rem;">' +
                '<input type="text" id="mandiSearchInput" class="form-control" placeholder="🔍 बाजार समितीचे नाव, जिल्हा किंवा राज्य शोधा..." oninput="window.Modal.filterMandis(this.value)">' +
              '</div>' +

              '<div style="max-height: 380px; overflow-y: auto; display: flex; flex-direction: column; gap: 0.6rem;" id="mandiListContainer">' +
                markets.map(function (m) {
                  var isSelected = current && current.marketId === m.marketId;
                  return '<div class="card" style="margin: 0; padding: 0.85rem; cursor: pointer; border: 2px solid ' + (isSelected ? 'var(--primary)' : 'var(--border)') + '; background: ' + (isSelected ? 'var(--primary-subtle)' : '#ffffff') + ';" onclick="window.Modal.selectMandi(' + m.marketId + ')">' +
                    '<div style="display: flex; justify-content: space-between; align-items: flex-start;">' +
                      '<div>' +
                        '<div style="font-size: 0.7rem; font-weight: 700; color: var(--gold); text-transform: uppercase;">' + m.state + ' • ' + m.district + '</div>' +
                        '<h4 style="font-size: 0.95rem; font-weight: 800; color: var(--primary-dark); margin: 0.2rem 0;">' + m.marketNameMr + '</h4>' +
                        '<div style="font-size: 0.75rem; color: var(--text-muted);">' + m.locationAddress + '</div>' +
                        '<div style="font-size: 0.7rem; color: var(--primary); font-weight: 700; margin-top: 0.35rem;">प्रमुख शेतमाल: ' + (m.primaryCrops || 'कांदा, धान्य, फळे') + '</div>' +
                      '</div>' +
                      (isSelected ? '<span class="badge-status badge-success">सक्रिय निवड ✓</span>' : '<button class="btn btn-outline-dark btn-sm">निवडा →</button>') +
                    '</div>' +
                  '</div>';
                }).join('') +
              '</div>' +
            '</div>' +
            '<div class="modal-footer">' +
              '<button type="button" class="btn btn-outline-dark" onclick="window.Modal.closeModal()">बंद करा</button>' +
            '</div>' +
          '</div>' +
        '</div>';

      document.body.insertAdjacentHTML('beforeend', html);
    },

    filterMandis: function (query) {
      var q = (query || '').toLowerCase().trim();
      var markets = window.KBS ? window.KBS.ALL_INDIA_MARKETS : [];
      var current = window.KBS ? window.KBS.getSelectedMarket() : markets[0];
      var container = document.getElementById('mandiListContainer');
      if (!container) return;

      var filtered = markets.filter(function (m) {
        return m.marketName.toLowerCase().includes(q) ||
               m.marketNameMr.toLowerCase().includes(q) ||
               m.district.toLowerCase().includes(q) ||
               m.state.toLowerCase().includes(q);
      });

      if (filtered.length === 0) {
        container.innerHTML = '<div style="text-align: center; padding: 2rem; color: var(--text-muted); font-size: 0.85rem;">कोणतीही बाजार समिती सापडली नाही.</div>';
        return;
      }

      container.innerHTML = filtered.map(function (m) {
        var isSelected = current && current.marketId === m.marketId;
        return '<div class="card" style="margin: 0; padding: 0.85rem; cursor: pointer; border: 2px solid ' + (isSelected ? 'var(--primary)' : 'var(--border)') + '; background: ' + (isSelected ? 'var(--primary-subtle)' : '#ffffff') + ';" onclick="window.Modal.selectMandi(' + m.marketId + ')">' +
          '<div style="display: flex; justify-content: space-between; align-items: flex-start;">' +
            '<div>' +
              '<div style="font-size: 0.7rem; font-weight: 700; color: var(--gold); text-transform: uppercase;">' + m.state + ' • ' + m.district + '</div>' +
              '<h4 style="font-size: 0.95rem; font-weight: 800; color: var(--primary-dark); margin: 0.2rem 0;">' + m.marketNameMr + '</h4>' +
              '<div style="font-size: 0.75rem; color: var(--text-muted);">' + m.locationAddress + '</div>' +
              '<div style="font-size: 0.7rem; color: var(--primary); font-weight: 700; margin-top: 0.35rem;">प्रमुख शेतमाल: ' + (m.primaryCrops || 'कांदा, धान्य, फळे') + '</div>' +
            '</div>' +
            (isSelected ? '<span class="badge-status badge-success">सक्रिय निवड ✓</span>' : '<button class="btn btn-outline-dark btn-sm">निवडा →</button>') +
          '</div>' +
        '</div>';
      }).join('');
    },

    selectMandi: function (marketId) {
      var markets = window.KBS ? window.KBS.ALL_INDIA_MARKETS : [];
      var match = markets.find(function (m) { return m.marketId === marketId; });
      if (match && window.KBS) {
        window.KBS.setSelectedMarket(match);
        this.closeModal();
        if (window.showToast) window.showToast('बाजार समिती बदलली: ' + match.marketNameMr, 'success');
        setTimeout(function () { window.location.reload(); }, 300);
      }
    },

    // -------------------------------------------------------------
    // 2. OFFICIAL FORM-J APMC RECEIPT MODAL
    // -------------------------------------------------------------
    openFormJReceipt: function (lotId) {
      this.closeModal();

      var lots = window.KBS ? window.KBS.getStorage('kbs_lots', []) : [];
      var lot = lots.find(function (l) { return l.lotId === Number(lotId); }) || lots[0];
      if (!lot) return;

      var market = window.KBS ? window.KBS.getSelectedMarket() : { marketNameMr: 'कृषी उत्पन्न बाजार समिती' };

      var html = '' +
        '<div class="modal-overlay" id="appModalOverlay" onclick="if(event.target===this) window.Modal.closeModal()">' +
          '<div class="modal-content" style="max-width: 680px; border: 2px solid var(--primary);">' +
            '<div class="modal-body" style="padding: 1.5rem;">' +
              '<div style="text-align: center; border-bottom: 2px dashed #cbd5e1; padding-bottom: 1rem; margin-bottom: 1rem;">' +
                '<div style="font-size: 0.725rem; color: #64748b; font-weight: 700; text-transform: uppercase;">महाराष्ट्र कृषी उत्पन्न पणन (विकास व विनियमन) अधिनियम, १९६३</div>' +
                '<h2 style="font-size: 1.35rem; font-weight: 900; color: #064e3b; margin: 0.25rem 0;">' + (market.marketNameMr || market.marketName) + '</h2>' +
                '<div style="font-size: 0.85rem; font-weight: 800; background: #fef3c7; color: #92400e; display: inline-block; padding: 0.2rem 0.75rem; border-radius: 4px; margin-top: 0.35rem;">' +
                  'नियम २८(१) अन्वये - अधिकृत खरेदी पावती (FORM - J RECEIPT)' +
                '</div>' +
                '<div style="font-size: 0.75rem; color: #64748b; margin-top: 0.4rem;">' + market.locationAddress + ' | फोन: ' + (market.contactPhone || '०२०-२४२६८०००') + '</div>' +
              '</div>' +

              '<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; font-size: 0.8rem; margin-bottom: 1.25rem;">' +
                '<div><strong>पावती / व्हाऊचर क्र:</strong> ' + (lot.voucherNumber || 'FORM-J-2026-' + lot.lotId) + '</div>' +
                '<div style="text-align: right;"><strong>दिनांक:</strong> ' + (lot.date || '२०२६-०३-१५') + '</div>' +
                '<div><strong>लॉट क्रमांक:</strong> ' + lot.lotNumber + '</div>' +
                '<div style="text-align: right;"><strong>टोकन क्र:</strong> ' + (lot.tokenNumber || '-') + '</div>' +
                '<div><strong>शेतकऱ्याचे नाव:</strong> ' + lot.farmerName + '</div>' +
                '<div style="text-align: right;"><strong>गाव/पत्ता:</strong> ' + (lot.village || 'स्थानिक') + '</div>' +
                '<div><strong>मोबाईल:</strong> ' + (lot.farmerMobile || '-') + '</div>' +
                '<div style="text-align: right;"><strong>वाहन क्र:</strong> ' + (lot.vehicleNumber || '-') + '</div>' +
              '</div>' +

              '<table style="width: 100%; border-collapse: collapse; font-size: 0.825rem; margin-bottom: 1rem;">' +
                '<thead>' +
                  '<tr style="background: #f1f5f9; border-top: 1px solid #cbd5e1; border-bottom: 1px solid #cbd5e1;">' +
                    '<th style="padding: 0.6rem; text-align: left;">तपशील / शेतमाल</th>' +
                    '<th style="padding: 0.6rem; text-align: right;">प्रमाण / निव्वळ वजन</th>' +
                    '<th style="padding: 0.6rem; text-align: right;">मंजूर दर</th>' +
                    '<th style="padding: 0.6rem; text-align: right;">एकूण रक्कम (₹)</th>' +
                  '</tr>' +
                '</thead>' +
                '<tbody>' +
                  '<tr>' +
                    '<td style="padding: 0.6rem; border-bottom: 1px solid #e2e8f0;">' +
                      '<strong>' + (lot.grainNameMr || lot.grainName) + '</strong><br>' +
                      '<span style="font-size: 0.7rem; color: #64748b;">' + (lot.faqStatus || 'FAQ Grade-1') + ' | आर्द्रता: ' + (lot.moisturePercent || '8.5') + '%</span>' +
                    '</td>' +
                    '<td style="padding: 0.6rem; text-align: right; border-bottom: 1px solid #e2e8f0;">' + (lot.netWeightQuintal ? (lot.netWeightQuintal + ' क्विंटल') : (lot.approxQuantity + ' ' + (lot.unit || ''))) + '</td>' +
                    '<td style="padding: 0.6rem; text-align: right; border-bottom: 1px solid #e2e8f0;">₹' + Number(lot.offeredRate || 0).toLocaleString('en-IN') + '</td>' +
                    '<td style="padding: 0.6rem; text-align: right; border-bottom: 1px solid #e2e8f0; font-weight: 800;">₹' + Number(lot.totalAmount || 0).toLocaleString('en-IN') + '</td>' +
                  '</tr>' +
                '</tbody>' +
                '<tfoot>' +
                  '<tr style="font-weight: 900; font-size: 0.95rem; background: #ecfdf5;">' +
                    '<td colspan="3" style="padding: 0.75rem; text-align: right; color: #064e3b;">एकूण देय रक्कम (Total Payable):</td>' +
                    '<td style="padding: 0.75rem; text-align: right; color: #064e3b;">₹' + Number(lot.totalAmount || 0).toLocaleString('en-IN') + '</td>' +
                  '</tr>' +
                '</tfoot>' +
              '</table>' +

              '<div style="background: #f8fafc; padding: 0.85rem; border-radius: 8px; border: 1px solid #e2e8f0; font-size: 0.75rem; margin-bottom: 1.5rem;">' +
                '<div><strong>पेमेंट पद्धत:</strong> ' + (lot.paymentStatus === 'PAID' ? '✅ कृषी उत्पन्न बाजार समिती कॅश काऊंटरवर रोख रक्कम अदा केली' : '⏳ बाजार समिती कॅश काऊंटरवर हिशोब प्रलंबित') + '</div>' +
                '<div><strong>काऊंटर:</strong> ' + (lot.disbursementCounter || 'समिती मुख्य कॅश काऊंटर नं. १') + '</div>' +
                '<div><strong>तारीख व वेळ:</strong> ' + (lot.disbursementDate || 'खरेदी वेळी थेट') + '</div>' +
              '</div>' +

              '<div style="display: flex; justify-content: space-between; align-items: flex-end; font-size: 0.75rem; padding-top: 1rem; border-top: 1px solid #e2e8f0;">' +
                '<div style="text-align: center;">' +
                  '<div style="margin-bottom: 1.5rem; color: #64748b;">(शेतकऱ्याची स्वाक्षरी/अंगठा)</div>' +
                  '<strong>' + lot.farmerName + '</strong>' +
                '</div>' +
                '<div style="text-align: center;">' +
                  '<div style="margin-bottom: 1.5rem; color: #064e3b; font-weight: 800;">[ OFFICIAL APMC CASHIER STAMP ]</div>' +
                  '<strong>बाजार समिती अधिकृत कॅशियर</strong>' +
                '</div>' +
              '</div>' +
            '</div>' +

            '<div class="modal-footer">' +
              '<button type="button" class="btn btn-primary" onclick="window.print()">🖨️ प्रिंट काढा (Print)</button>' +
              '<button type="button" class="btn btn-outline-dark" onclick="window.Modal.closeModal()">बंद करा</button>' +
            '</div>' +
          '</div>' +
        '</div>';

      document.body.insertAdjacentHTML('beforeend', html);
    },

    // -------------------------------------------------------------
    // 3. QR LOT TIMELINE TRACKER MODAL
    // -------------------------------------------------------------
    openQrTrace: function (lotId) {
      this.closeModal();

      var lots = window.KBS ? window.KBS.getStorage('kbs_lots', []) : [];
      var lot = lots.find(function (l) { return l.lotId === Number(lotId); }) || lots[0];
      if (!lot) return;

      var steps = [
        { label: '१. शेतकरी नोंदणी व शेतमाल मागणी', done: true, time: 'सकाळी ८:१५' },
        { label: '२. गेट आगमन, टोकन व लॉट निर्मिती (' + (lot.tokenNumber || 'TK-01') + ')', done: true, time: 'सकाळी ९:३०' },
        { label: '३. प्रमाणित इलेक्ट्रॉनिक वजनकाटा (' + (lot.netWeightQuintal ? (lot.netWeightQuintal + ' क्विंटल') : 'प्रलंबित') + ')', done: !!lot.grossWeightKg, time: 'सकाळी १०:१०' },
        { label: '४. वैज्ञानिक गुणवत्ता चाचणी (' + (lot.faqStatus || 'FAQ') + ')', done: !!lot.faqStatus, time: 'सकाळी १०:४५' },
        { label: '५. समिती दर प्रस्ताव (₹' + Number(lot.offeredRate || 0).toLocaleString('en-IN') + ')', done: !!lot.offeredRate, time: 'सकाळी ११:२०' },
        { label: '६. शासकीय Form-J पावती व कॅश काऊंटर हिशोब', done: lot.status === 'PURCHASED', time: 'दुपारी १२:००' }
      ];

      var html = '' +
        '<div class="modal-overlay" id="appModalOverlay" onclick="if(event.target===this) window.Modal.closeModal()">' +
          '<div class="modal-content" style="max-width: 580px;">' +
            '<div class="modal-header">' +
              '<h3>📱 क्यूआर लॉट लाईफटाईम ट्रॅकर (QR Lifecycle)</h3>' +
              '<button type="button" class="modal-close" onclick="window.Modal.closeModal()">✕</button>' +
            '</div>' +
            '<div class="modal-body">' +
              '<div style="display: flex; gap: 1rem; align-items: center; background: #f8fafc; padding: 1rem; border-radius: 8px; margin-bottom: 1.25rem;">' +
                '<div style="font-size: 3rem; background: white; padding: 0.5rem; border: 1px solid var(--border); border-radius: 8px;">🏁</div>' +
                '<div>' +
                  '<div style="font-size: 0.7rem; color: var(--text-muted); font-weight: 700;">सेंट्रल लॉट नंबर</div>' +
                  '<h4 style="font-size: 1.1rem; font-weight: 900; color: var(--primary);">' + lot.lotNumber + '</h4>' +
                  '<p style="font-size: 0.75rem; color: var(--slate-700); margin-top: 0.2rem;">' +
                    'शेतकरी: <strong>' + lot.farmerName + '</strong> | शेतमाल: <strong>' + (lot.grainNameMr || lot.grainName) + '</strong>' +
                  '</p>' +
                '</div>' +
              '</div>' +

              '<div style="display: flex; flex-direction: column; gap: 0.75rem;">' +
                steps.map(function (s) {
                  return '<div style="display: flex; gap: 0.75rem; align-items: center;">' +
                    '<div style="width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 0.8rem; background: ' + (s.done ? '#d1fae5' : '#f1f5f9') + '; color: ' + (s.done ? '#065f46' : '#94a3b8') + ';">' +
                      (s.done ? '✓' : '○') +
                    '</div>' +
                    '<div style="flex: 1;">' +
                      '<div style="font-size: 0.825rem; font-weight: 700; color: ' + (s.done ? 'var(--slate-900)' : 'var(--text-muted)') + ';">' + s.label + '</div>' +
                      '<div style="font-size: 0.7rem; color: var(--text-muted);">' + s.time + '</div>' +
                    '</div>' +
                  '</div>';
                }).join('') +
              '</div>' +
            '</div>' +
            '<div class="modal-footer">' +
              '<button type="button" class="btn btn-outline-dark" onclick="window.Modal.closeModal()">बंद करा</button>' +
            '</div>' +
          '</div>' +
        '</div>';

      document.body.insertAdjacentHTML('beforeend', html);
    },

    // -------------------------------------------------------------
    // 4. KISAN ALERTS & SMS FEED MODAL
    // -------------------------------------------------------------
    openKisanAlerts: function () {
      this.closeModal();

      var alerts = [
        { id: 'SMS-901', sender: 'APMC-MANDI', time: '१० मिनिटांपूर्वी', title: 'थेट कॅश काऊंटर सूचना', msg: 'नमस्कार बाबाजी केरकर, आपला काजू बिया लॉट क्र. LOT-089 हिशोब मंजूर झाला असून रोख रक्कम रु. ४,११,१२५ काऊंटर नं. १ वर तयार आहे.' },
        { id: 'SMS-894', sender: 'APMC-GATE', time: '२ तासांपूर्वी', title: 'गेट आगमन टोकन जारी', msg: 'आपले वाहन MH-12-AG-4412 यार्ड गेटवर दाखल झाले असून टोकन TK-042 जारी झाले आहे. कृपया इलेक्ट्रॉनिक वजनकाट्याकडे जावे.' },
        { id: 'SMS-881', sender: 'APMC-RATES', time: 'आज सकाळी ८:००', title: 'दैनिक बाजार भाव अपडेट', msg: 'आजचे अधिकृत बाजार भाव: काजू बिया सरासरी ₹१२,६००/क्विंटल, हापूस आंबा ₹४,८००/क्रेट, सोयाबीन ₹४,८५०/क्विंटल.' }
      ];

      var html = '' +
        '<div class="modal-overlay" id="appModalOverlay" onclick="if(event.target===this) window.Modal.closeModal()">' +
          '<div class="modal-content" style="max-width: 580px;">' +
            '<div class="modal-header">' +
              '<h3>📱 किसान थेट एसएमएस व व्हॉट्सॲप संदेश (Kisan Live Alerts)</h3>' +
              '<button type="button" class="modal-close" onclick="window.Modal.closeModal()">✕</button>' +
            '</div>' +
            '<div class="modal-body">' +
              '<div style="display: flex; flex-direction: column; gap: 0.75rem;">' +
                alerts.map(function (a) {
                  return '<div class="card" style="margin: 0; padding: 0.85rem; border-left: 4px solid var(--primary);">' +
                    '<div style="display: flex; justify-content: space-between; font-size: 0.7rem; color: var(--text-muted);">' +
                      '<span>प्रेषक: <strong>' + a.sender + '</strong></span>' +
                      '<span>' + a.time + '</span>' +
                    '</div>' +
                    '<h5 style="font-size: 0.85rem; font-weight: 800; color: var(--primary-dark); margin: 0.25rem 0;">' + a.title + '</h5>' +
                    '<p style="font-size: 0.775rem; color: var(--slate-700);">' + a.msg + '</p>' +
                  '</div>';
                }).join('') +
              '</div>' +
            '</div>' +
            '<div class="modal-footer">' +
              '<button type="button" class="btn btn-outline-dark" onclick="window.Modal.closeModal()">बंद करा</button>' +
            '</div>' +
          '</div>' +
        '</div>';

      document.body.insertAdjacentHTML('beforeend', html);
    },

    closeModal: function () {
      var overlay = document.getElementById('appModalOverlay');
      if (overlay) overlay.remove();
    }
  };

  window.Modal = Modal;

})(window);
