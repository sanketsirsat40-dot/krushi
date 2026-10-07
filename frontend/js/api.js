/**
 * =====================================================================
 * ALL INDIA KRUSHI BAJAR SAMITI (APMC) - API SERVICE LAYER
 * Connects directly to Spring Boot Backend (http://localhost:8080/api)
 * =====================================================================
 */

(function (window) {
  'use strict';

  var API_BASE_URL = window.location.hostname === 'localhost' && window.location.port === '8080'
    ? '/api'
    : 'http://localhost:8080/api';

  var Api = {
    baseUrl: API_BASE_URL,

    getHeaders: function () {
      var headers = {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      };
      var token = localStorage.getItem('kbs_token');
      if (token) {
        headers['Authorization'] = 'Bearer ' + token;
      }
      return headers;
    },

    request: async function (endpoint, options) {
      options = options || {};
      options.headers = Object.assign(this.getHeaders(), options.headers || {});

      try {
        var response = await fetch(this.baseUrl + endpoint, options);
        if (!response.ok) {
          var errorData = null;
          try {
            errorData = await response.json();
          } catch (e) {
            errorData = { error: 'Server error (' + response.status + ')' };
          }
          throw errorData;
        }
        return await response.json();
      } catch (err) {
        // Log & throw error for caller handling
        console.warn('API call failed to ' + endpoint + ':', err);
        throw err;
      }
    },

    // --- AUTHENTICATION APIS ---
    login: async function (identifier, password) {
      try {
        return await this.request('/auth/login', {
          method: 'POST',
          body: JSON.stringify({ identifier: identifier, password: password })
        });
      } catch (err) {
        // Fallback to local pool verification if backend is offline
        return Api.localFallback.login(identifier, password);
      }
    },

    registerFarmer: async function (farmerData) {
      try {
        return await this.request('/auth/register-farmer', {
          method: 'POST',
          body: JSON.stringify(farmerData)
        });
      } catch (err) {
        return Api.localFallback.registerFarmer(farmerData);
      }
    },

    registerAdmin: async function (adminData) {
      try {
        return await this.request('/auth/register-admin', {
          method: 'POST',
          body: JSON.stringify(adminData)
        });
      } catch (err) {
        return Api.localFallback.registerAdmin(adminData);
      }
    },

    // --- MARKETS & COMMODITIES ---
    getMarkets: async function () {
      try {
        return await this.request('/markets');
      } catch (err) {
        return Api.localFallback.getMarkets();
      }
    },

    getGrains: async function () {
      try {
        return await this.request('/grains');
      } catch (err) {
        return Api.localFallback.getGrains();
      }
    },

    getPrices: async function () {
      try {
        return await this.request('/prices');
      } catch (err) {
        return Api.localFallback.getPrices();
      }
    },

    updatePrice: async function (priceId, updatedData) {
      try {
        return await this.request('/prices/' + priceId, {
          method: 'PUT',
          body: JSON.stringify(updatedData)
        });
      } catch (err) {
        return Api.localFallback.updatePrice(priceId, updatedData);
      }
    },

    // --- SALE REQUESTS ---
    getRequests: async function () {
      try {
        return await this.request('/requests');
      } catch (err) {
        return Api.localFallback.getRequests();
      }
    },

    createRequest: async function (requestData) {
      try {
        return await this.request('/requests', {
          method: 'POST',
          body: JSON.stringify(requestData)
        });
      } catch (err) {
        return Api.localFallback.createRequest(requestData);
      }
    },

    approveRequest: async function (requestId, scheduleData) {
      try {
        return await this.request('/requests/' + requestId + '/approve', {
          method: 'PATCH',
          body: JSON.stringify(scheduleData)
        });
      } catch (err) {
        return Api.localFallback.approveRequest(requestId, scheduleData);
      }
    },

    // --- TOKENS & LOTS ---
    createToken: async function (tokenData) {
      try {
        return await this.request('/tokens', {
          method: 'POST',
          body: JSON.stringify(tokenData)
        });
      } catch (err) {
        return Api.localFallback.createToken(tokenData);
      }
    },

    getLots: async function () {
      try {
        return await this.request('/lots');
      } catch (err) {
        return Api.localFallback.getLots();
      }
    },

    // --- WEIGHMENTS & QUALITY ---
    recordWeighment: async function (weighData) {
      try {
        return await this.request('/weighments', {
          method: 'POST',
          body: JSON.stringify(weighData)
        });
      } catch (err) {
        return Api.localFallback.recordWeighment(weighData);
      }
    },

    recordQuality: async function (qualityData) {
      try {
        return await this.request('/quality', {
          method: 'POST',
          body: JSON.stringify(qualityData)
        });
      } catch (err) {
        return Api.localFallback.recordQuality(qualityData);
      }
    },

    // --- OFFERS & PURCHASES ---
    createOffer: async function (offerData) {
      try {
        return await this.request('/offers', {
          method: 'POST',
          body: JSON.stringify(offerData)
        });
      } catch (err) {
        return Api.localFallback.createOffer(offerData);
      }
    },

    respondOffer: async function (offerId, accept) {
      try {
        return await this.request('/offers/' + offerId + '/respond', {
          method: 'POST',
          body: JSON.stringify({ accept: accept })
        });
      } catch (err) {
        return Api.localFallback.respondOffer(offerId, accept);
      }
    },

    // --- PAYMENTS ---
    getPayments: async function () {
      try {
        return await this.request('/payments');
      } catch (err) {
        return Api.localFallback.getPayments();
      }
    },

    disburseCash: async function (paymentId) {
      try {
        return await this.request('/payments/' + paymentId + '/disburse-cash', {
          method: 'POST'
        });
      } catch (err) {
        return Api.localFallback.disburseCash(paymentId);
      }
    },

    // --- AUDIT LOGS ---
    getAuditLogs: async function () {
      try {
        return await this.request('/audit-logs');
      } catch (err) {
        return Api.localFallback.getAuditLogs();
      }
    }
  };

  // Provide robust getter/setter for localFallback across all script load orders
  Object.defineProperty(Api, 'localFallback', {
    get: function () {
      return this._localFallback || window.KBS_FALLBACK || (window.KBS && window.KBS.localFallback) || {};
    },
    set: function (val) {
      this._localFallback = val;
    },
    configurable: true,
    enumerable: true
  });

  if (window.KBS_FALLBACK) {
    Api.localFallback = window.KBS_FALLBACK;
  } else if (window.KBS && window.KBS.localFallback) {
    Api.localFallback = window.KBS.localFallback;
  }

  window.Api = Api;

})(window);
