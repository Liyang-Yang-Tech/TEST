/**
 * GameHub — 全局彩蛋系统 v1.0
 * Konami Code · 隐藏点击 · 节日主题 · 连击检测
 */
(function() {
  'use strict';

  // ═══════════════════════════════════════════
  // 成就存储
  // ═══════════════════════════════════════════
  var STORAGE_KEY = 'gamehub_easter_eggs';
  var COMBO_KEY = 'gamehub_combo_clicks';

  function getStore() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch(e) { return {}; }
  }
  function saveStore(s) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch(e) {}
  }
  function unlock(id, name) {
    var s = getStore();
    if (!s[id]) {
      s[id] = { name: name, time: new Date().toISOString() };
      saveStore(s);
      showToast('🥚 彩蛋解锁: ' + name + '!');
    }
  }

  // ═══════════════════════════════════════════
  // Toast 通知
  // ═══════════════════════════════════════════
  function showToast(msg) {
    var toast = document.createElement('div');
    toast.className = 'egg-toast';
    toast.textContent = msg;
    toast.style.cssText = 'position:fixed;bottom:80px;left:50%;transform:translateX(-50%);z-index:99999;background:var(--bg-card);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid var(--card-border);border-radius:26px;padding:12px 24px;color:var(--text-primary);font-weight:700;font-size:0.88rem;box-shadow:var(--glow-shadow);animation:eggToastIn 0.4s cubic-bezier(0.22,0,0,1),eggToastOut 0.4s 2.5s cubic-bezier(0.22,0,0,1) forwards;';
    document.body.appendChild(toast);
    setTimeout(function() { if (toast.parentNode) toast.parentNode.removeChild(toast); }, 3000);
  }

  // ═══════════════════════════════════════════
  // 🎹 Konami Code
  // ═══════════════════════════════════════════
  var konamiCode = [38,38,40,40,37,39,37,39,66,65]; // ↑↑↓↓←→←→BA
  var konamiPos = 0;

  document.addEventListener('keydown', function(e) {
    if (e.keyCode === konamiCode[konamiPos]) {
      konamiPos++;
      if (konamiPos === konamiCode.length) {
        konamiPos = 0;
        triggerKonami();
      }
    } else {
      konamiPos = (e.keyCode === 38) ? 1 : 0; // Reset unless it's a new start
    }
  });

  function triggerKonami() {
    unlock('konami', 'Konami 秘技');
    document.body.classList.add('konami-active');

    // Fullscreen particle effect
    var overlay = document.createElement('div');
    overlay.className = 'konami-overlay';
    overlay.innerHTML = '<div class="konami-text">🎮 GREAT GAME! 🎮</div>';
    for (var i = 0; i < 30; i++) {
      var p = document.createElement('div');
      p.className = 'konami-particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDelay = Math.random() * 1.5 + 's';
      p.style.animationDuration = (1.5 + Math.random() * 2) + 's';
      p.style.setProperty('--px', (Math.random() - 0.5) * 200 + 'px');
      p.style.setProperty('--py', -(100 + Math.random() * 200) + 'px');
      overlay.appendChild(p);
    }
    document.body.appendChild(overlay);

    // Theme flash
    var origAccent = getComputedStyle(document.documentElement).getPropertyValue('--primary-accent').trim();
    var colors = ['#FFD700','#FF4500','#00FF7F','#FF69B4','#00BFFF','#FF0000','#9370DB'];
    var flashCount = 0;
    var flashInterval = setInterval(function() {
      document.documentElement.style.setProperty('--primary-accent', colors[flashCount % colors.length]);
      flashCount++;
      if (flashCount >= 12) {
        clearInterval(flashInterval);
        document.documentElement.style.setProperty('--primary-accent', origAccent);
      }
    }, 150);

    setTimeout(function() {
      document.body.classList.remove('konami-active');
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
    }, 4000);
  }

  // ═══════════════════════════════════════════
  // 🎬 连击检测
  // ═══════════════════════════════════════════
  var comboData = { target: null, count: 0, timer: null };

  document.addEventListener('click', function(e) {
    var el = e.target;
    // Only track clicks on interactive elements
    if (!el.closest('button') && !el.closest('a') && !el.closest('.gamecard') && !el.closest('.gamenav__logo')) return;

    var id = el.tagName + (el.className || '') + (el.textContent || '').substring(0, 20);
    if (comboData.target === id) {
      comboData.count++;
      if (comboData.count === 5) {
        unlock('combo5', '连击达人');
        document.body.style.animation = 'gentleFloat 0.4s ease-out 3';
        setTimeout(function() { document.body.style.animation = ''; }, 1200);
      } else if (comboData.count === 10) {
        unlock('combo10', '疯狂连击');
        showToast('🔥 连击 x' + comboData.count + '!');
      }
    } else {
      comboData.target = id;
      comboData.count = 1;
    }
    clearTimeout(comboData.timer);
    comboData.timer = setTimeout(function() { comboData.count = 0; comboData.target = null; }, 2000);
  });

  // ═══════════════════════════════════════════
  // 📅 节日检测
  // ═══════════════════════════════════════════
  function checkHoliday() {
    var now = new Date();
    var month = now.getMonth() + 1;
    var day = now.getDate();

    // Halloween (Oct 25-31)
    if (month === 10 && day >= 25) {
      document.body.classList.add('festive-halloween');
      unlock('halloween', '万圣节惊魂');
    }
    // Christmas (Dec 20-26)
    else if (month === 12 && day >= 20 && day <= 26) {
      document.body.classList.add('festive-christmas');
      unlock('christmas', '圣诞快乐');
    }
    // New Year (Dec 31 - Jan 2)
    else if ((month === 12 && day >= 31) || (month === 1 && day <= 2)) {
      document.body.classList.add('festive-newyear');
      unlock('newyear', '新年快乐');
    }
  }
  checkHoliday();

  // ═══════════════════════════════════════════
  // 🔍 隐藏点击元素（每个页面动态注入）
  // ═══════════════════════════════════════════
  function injectHiddenElements() {
    // Hidden star in footer copyright
    var bottom = document.querySelector('.gamefooter__bottom p');
    if (bottom) {
      var hidden = document.createElement('span');
      hidden.textContent = ' ★';
      hidden.style.cssText = 'cursor:pointer;opacity:0.08;transition:opacity 0.3s;font-size:0.65rem;';
      hidden.title = '你发现了一个秘密...';
      hidden.addEventListener('mouseenter', function() { this.style.opacity = '1'; });
      hidden.addEventListener('mouseleave', function() { this.style.opacity = '0.08'; });
      hidden.addEventListener('click', function(e) {
        e.stopPropagation();
        unlock('hidden_star', '隐藏的星星');
        showToast('⭐ 你发现了一颗隐藏的星星！');
      });
      bottom.appendChild(hidden);
    }

    // Hidden click on logo (5 clicks)
    var logoClicks = 0;
    var logo = document.querySelector('.gamenav__logo');
    if (logo) {
      logo.addEventListener('click', function(e) {
        // Don't interfere with normal navigation
        if (e.detail === 1) {
          logoClicks++;
          if (logoClicks >= 5) {
            logoClicks = 0;
            unlock('logo_lover', 'Logo 狂热者');
            showToast('💜 你真的很喜欢这个 Logo!');
          }
        }
      });
    }
  }

  // ═══════════════════════════════════════════
  // 成就统计 API
  // ═══════════════════════════════════════════
  window.GameHubEasterEggs = {
    getAchievements: function() { return getStore(); },
    getCount: function() { return Object.keys(getStore()).length; },
    unlock: unlock,
    checkHoliday: checkHoliday
  };

  // Init on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      injectHiddenElements();
    });
  } else {
    injectHiddenElements();
  }
})();
