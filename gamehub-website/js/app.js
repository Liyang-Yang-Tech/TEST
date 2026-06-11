/**
 * GameHub — 主交互逻辑 v4.0
 * 轮播 · 卡片网格 · 筛选 · 主题 · 小游戏
 */
(function() {
  'use strict';

  var $ = function(sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function(sel, ctx) { return (ctx || document).querySelectorAll(sel); };

  // ═══════════════════════════════════════════
  // 轮播图
  // ═══════════════════════════════════════════
  var Carousel = {
    currentIndex: 0,
    totalSlides: 0,
    autoTimer: null,
    AUTO_INTERVAL: 4500,
    isTransitioning: false,
    track: null,
    dotsContainer: null,
    featuredGames: [],

    init: function() {
      var self = this;
      this.track = $('#carouselTrack');
      this.dotsContainer = $('#carouselDots');
      if (!this.track) return;

      // Top 6 by rating, skip non-Steam games for reliable images
      this.featuredGames = gameDatabase.slice()
        .filter(function(g) { return g.appid; }) // Steam games only
        .sort(function(a, b) { return b.rating - a.rating; })
        .slice(0, 6);
      this.totalSlides = this.featuredGames.length;
      this.render();
      this.bindEvents();
      this.goTo(0);
      this.startAuto();
    },

    render: function() {
      var self = this;
      var trackHTML = this.featuredGames.map(function(game) {
        // Try Steam header image (smaller, loads in China) + poster + color fallback
        var heroSrc = game.appid ? 'https://cdn.cloudflare.steamstatic.com/steam/apps/' + game.appid + '/library_hero.jpg' : game.posterSrc;
        var bgStyle = 'background-image:url(' + heroSrc + '),url(' + game.posterSrc + '),' + game.posterFallback + ';background-size:cover;background-position:center;';
        return '<div class="hero-carousel__slide" data-game-id="' + game.id + '" style="' + bgStyle + '">' +
          '<div class="hero-carousel__info">' +
            '<div class="rating-badge">⭐ ' + game.rating.toFixed(1) + '</div>' +
            '<h2>' + game.title + '</h2>' +
            '<p class="game-desc">' + game.description.substring(0, 120) + '…</p>' +
            '<a href="detail.html?id=' + game.id + '" class="btn btn--primary" data-game-id="' + game.id + '">查看详情</a>' +
          '</div></div>';
      }).join('');
      this.track.innerHTML = trackHTML;
      // Force visible backgrounds via JS (bypass any CSS interference)
      var slides = this.track.querySelectorAll('.hero-carousel__slide');
      this.featuredGames.forEach(function(game, i) {
        if (slides[i]) slides[i].style.setProperty('background-color', game.themeColor, 'important');
      });

      var dotsHTML = '';
      for (var i = 0; i < this.totalSlides; i++) {
        dotsHTML += '<button aria-label="切换到第' + (i + 1) + '张"></button>';
      }
      this.dotsContainer.innerHTML = dotsHTML;

      this.track.querySelectorAll('a[data-game-id]').forEach(function(a) {
        a.addEventListener('click', function(e) {
          e.preventDefault();
          var gid = this.getAttribute('data-game-id');
          GameHubTheme.switchTo(gid);
          setTimeout(function() { window.location.href = 'detail.html?id=' + gid; }, 120);
        });
      });
      this.track.querySelectorAll('.hero-carousel__slide').forEach(function(slide) {
        slide.addEventListener('click', function(e) {
          if (e.target.closest('a')) return;
          var gid = this.getAttribute('data-game-id');
          GameHubTheme.switchTo(gid);
          setTimeout(function() { window.location.href = 'detail.html?id=' + gid; }, 120);
        });
      });
    },

    bindEvents: function() {
      var self = this;
      $('#carouselPrev').addEventListener('click', function() { self.prev(); });
      $('#carouselNext').addEventListener('click', function() { self.next(); });
      this.dotsContainer.querySelectorAll('button').forEach(function(dot, idx) {
        dot.addEventListener('click', function() { self.goTo(idx); });
      });
      document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') self.prev();
        if (e.key === 'ArrowRight') self.next();
      });
      var touchStartX = 0;
      var carouselEl = $('#heroCarousel');
      carouselEl.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });
      carouselEl.addEventListener('touchend', function(e) {
        var diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 50) { diff > 0 ? self.next() : self.prev(); }
      });
      carouselEl.addEventListener('mouseenter', function() { self.stopAuto(); });
      carouselEl.addEventListener('mouseleave', function() { self.startAuto(); });
    },

    goTo: function(index) {
      if (this.isTransitioning) return;
      this.isTransitioning = true;
      var self = this;
      setTimeout(function() { self.isTransitioning = false; }, 520);
      this.currentIndex = ((index % this.totalSlides) + this.totalSlides) % this.totalSlides;
      this.track.style.transform = 'translateX(' + (-this.currentIndex * 100) + '%)';
      var dots = this.dotsContainer.querySelectorAll('button');
      dots.forEach(function(d, i) { d.classList.toggle('active', i === this.currentIndex); }.bind(this));
    },

    next: function() { this.goTo(this.currentIndex + 1); },
    prev: function() { this.goTo(this.currentIndex - 1); },

    next: function() { this.goTo(this.currentIndex + 1); },
    prev: function() { this.goTo(this.currentIndex - 1); },

    startAuto: function() {
      var self = this;
      this.stopAuto();
      this.autoTimer = setInterval(function() { self.next(); }, this.AUTO_INTERVAL);
    },
    stopAuto: function() {
      if (this.autoTimer) { clearInterval(this.autoTimer); this.autoTimer = null; }
    }
  };

  // ═══════════════════════════════════════════
  // 游戏卡片网格
  // ═══════════════════════════════════════════
  var GameGrid = {
    container: null,
    allGames: [],
    activeFilter: '全部',

    init: function() {
      this.container = $('#gameGrid');
      if (!this.container) return;
      this.allGames = gameDatabase.slice().sort(function(a, b) { return b.rating - a.rating; });
      this.render(this.allGames);
      this.buildFilterBar();
    },

    render: function(games) {
      var self = this;
      this.container.className = 'game-grid';

      if (!games.length) {
        this.container.innerHTML =
          '<div class="empty-state" style="grid-column:1/-1;text-align:center;padding:64px 24px;">' +
            '<p style="font-size:1.2rem;font-weight:700;color:var(--text-primary);margin-bottom:8px;">🎮 该类型暂无游戏</p>' +
            '<p style="font-size:0.88rem;color:var(--text-secondary);margin-bottom:18px;">试试其他分类，或查看全部50款精选3A大作</p>' +
            '<button class="btn btn--primary" id="resetFilterBtn">查看全部游戏</button>' +
          '</div>';
        var resetBtn = document.getElementById('resetFilterBtn');
        if (resetBtn) {
          resetBtn.addEventListener('click', function() {
            self.applyFilter('全部');
            var bar = document.querySelector('.filter-bar');
            if (bar) {
              bar.querySelectorAll('.filter-bar__btn').forEach(function(b) { b.classList.remove('active'); });
              var allBtn = bar.querySelector('[data-filter="全部"]');
              if (allBtn) allBtn.classList.add('active');
            }
          });
        }
        return;
      }

      var html = '';
      games.forEach(function(game, idx) {
        var posterStyle = 'background-image:url(' + game.posterSrc + '),' + game.posterFallback + ';background-size:cover;background-position:center;';
        // Golden Signal: 9.5+ get special rating badge
        var ratingClass = game.rating >= 9.5 ? ' gamecard__rating--gold' : '';
        html +=
          '<article class="gamecard" data-game-id="' + game.id + '" style="animation-delay:' + (idx * 0.025).toFixed(2) + 's;">' +
            '<div class="gamecard__poster" style="' + posterStyle + '" role="img" aria-label="' + game.title + '"></div>' +
            '<div class="gamecard__body">' +
              '<h3 class="gamecard__title" title="' + game.title + '">' + game.title + '</h3>' +
              '<div class="gamecard__meta">' +
                '<span class="gamecard__rating' + ratingClass + '">⭐ ' + game.rating.toFixed(1) + '</span>' +
                '<span>' + game.releaseYear + '</span>' +
                '<span>' + (game.platforms[0] || '') + '</span>' +
              '</div>' +
            '</div>' +
          '</article>';
      });
      this.container.innerHTML = html;

      // 绑定点击
      this.container.querySelectorAll('.gamecard').forEach(function(card) {
        card.style.cursor = 'pointer';
        card.addEventListener('click', function(e) {
          e.preventDefault();
          var gid = card.getAttribute('data-game-id');
          GameHubTheme.switchTo(gid);
          setTimeout(function() { window.location.href = 'detail.html?id=' + gid; }, 130);
        });
      });
    },

    buildFilterBar: function() {
      var filterBar = $('#filterBar');
      if (!filterBar) return;

      var genreSet = new Set();
      this.allGames.forEach(function(g) { g.genre.forEach(function(genre) { genreSet.add(genre); }); });
      var genres = ['全部'].concat(Array.from(genreSet).sort());

      var self = this;
      filterBar.innerHTML = genres.map(function(g) {
        return '<button class="filter-bar__btn' + (g === '全部' ? ' active' : '') + '" data-filter="' + g + '">' + g + '</button>';
      }).join('');

      filterBar.querySelectorAll('.filter-bar__btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
          filterBar.querySelectorAll('.filter-bar__btn').forEach(function(b) { b.classList.remove('active'); });
          this.classList.add('active');
          self.activeFilter = this.getAttribute('data-filter');
          self.applyFilter(self.activeFilter);
        });
      });

      // Footer 类型链接联动筛选
      document.querySelectorAll('[data-filter]').forEach(function(el) {
        if (el.closest('.filter-bar')) return;
        el.addEventListener('click', function(e) {
          e.preventDefault();
          var targetBtn = filterBar.querySelector('[data-filter="' + this.getAttribute('data-filter') + '"]');
          if (targetBtn) targetBtn.click();
          $('#genres').scrollIntoView({ behavior: 'smooth' });
        });
      });
    },

    applyFilter: function(genre) {
      if (genre === '全部') {
        this.render(this.allGames);
      } else {
        var filtered = this.allGames.filter(function(g) { return g.genre.indexOf(genre) !== -1; });
        this.render(filtered);
      }
    }
  };

  // ═══════════════════════════════════════════
  // 返回顶部
  // ═══════════════════════════════════════════
  function initBackToTop() {
    var btn = $('#backToTop');
    if (!btn) return;
    var ticking = false;
    window.addEventListener('scroll', function() {
      if (!ticking) {
        requestAnimationFrame(function() {
          btn.classList.toggle('visible', window.scrollY > 500);
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
    btn.addEventListener('click', function() { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  // ═══════════════════════════════════════════
  // 移动端菜单
  // ═══════════════════════════════════════════
  function initMobileMenu() {
    var toggle = $('#navToggle');
    var navLinks = $('#navLinks');
    if (!toggle || !navLinks) return;

    toggle.addEventListener('click', function() {
      navLinks.classList.toggle('open');
      var spans = toggle.querySelectorAll('span');
      if (navLinks.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px,5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });

    navLinks.querySelectorAll('a').forEach(function(a) {
      a.addEventListener('click', function() {
        navLinks.classList.remove('open');
        var spans = toggle.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      });
    });
  }

  // ═══════════════════════════════════════════
  // 🎮 小游戏: 猜评分
  // ═══════════════════════════════════════════
  function initMiniGame() {
    var gameSection = $('#miniGameSection');
    if (!gameSection) return;

    var currentGame = null;
    var score = 0;
    var rounds = 0;
    var maxRounds = 5;
    var played = [];

    var elements = {
      poster: $('#mgPoster'),
      title: $('#mgTitle'),
      hint: $('#mgHint'),
      options: $('#mgOptions'),
      feedback: $('#mgFeedback'),
      score: $('#mgScore'),
      startBtn: $('#mgStartBtn'),
      playArea: $('#mgPlayArea'),
      resultArea: $('#mgResultArea')
    };

    function pickGame() {
      var pool = gameDatabase.filter(function(g) { return played.indexOf(g.id) === -1; });
      if (!pool.length) { played = []; pool = gameDatabase.slice(); }
      var g = pool[Math.floor(Math.random() * pool.length)];
      played.push(g.id);
      return g;
    }

    function generateOptions(correctRating) {
      var opts = [correctRating];
      // Generate 3 wrong options within ±1.5 range
      var attempts = 0;
      while (opts.length < 4 && attempts < 50) {
        var fake = Math.round((correctRating + (Math.random() - 0.5) * 3) * 10) / 10;
        if (fake >= 7.0 && fake <= 10.0 && fake !== correctRating && opts.indexOf(fake) === -1) {
          opts.push(fake);
        }
        attempts++;
      }
      // Fill remaining if needed
      while (opts.length < 4) {
        var f = parseFloat((7.0 + Math.random() * 3).toFixed(1));
        if (opts.indexOf(f) === -1) opts.push(f);
      }
      // Shuffle
      return opts.sort(function() { return Math.random() - 0.5; });
    }

    function startRound() {
      currentGame = pickGame();
      elements.poster.style.backgroundImage = 'url(' + currentGame.posterSrc + '),' + currentGame.posterFallback;
      elements.poster.style.backgroundSize = 'cover';
      elements.poster.style.backgroundPosition = 'center';
      elements.title.textContent = '这是什么游戏？';
      elements.hint.innerHTML = '<span class="mg-genre-tag">' + currentGame.genre.join('</span><span class="mg-genre-tag">') + '</span>';
      elements.feedback.innerHTML = '';
      elements.feedback.className = 'mg-feedback';

      var options = generateOptions(currentGame.rating);
      elements.options.innerHTML = options.map(function(opt) {
        return '<button class="mg-option-btn">⭐ ' + opt.toFixed(1) + '</button>';
      }).join('');

      elements.options.querySelectorAll('.mg-option-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var guess = parseFloat(btn.textContent.replace('⭐ ', ''));
          handleGuess(guess, currentGame);
        });
      });
    }

    function handleGuess(guess, game) {
      rounds++;
      var diff = Math.abs(guess - game.rating);
      var correct = diff < 0.05;
      var points = correct ? 100 : (diff < 0.5 ? 50 : (diff < 1.0 ? 20 : 0));

      if (correct) score += points;

      // Reveal the game
      elements.title.textContent = game.title + ' (⭐ ' + game.rating.toFixed(1) + ')';

      // Highlight correct/wrong
      elements.options.querySelectorAll('.mg-option-btn').forEach(function(btn) {
        btn.disabled = true;
        var val = parseFloat(btn.textContent.replace('⭐ ', ''));
        if (Math.abs(val - game.rating) < 0.05) btn.classList.add('mg-correct');
        if (Math.abs(val - guess) < 0.05 && !btn.classList.contains('mg-correct')) btn.classList.add('mg-wrong');
      });

      // Feedback
      var msgs = correct ? ['🎯 完美!', '🔥 太准了!', '💯 满分!'] :
                (diff < 0.5 ? ['👍 很接近!', '👀 差一点!'] :
                ['😅 再练练', '📉 有点远']);
      var msg = msgs[Math.floor(Math.random() * msgs.length)];
      elements.feedback.innerHTML = msg + ' <span style="font-size:0.85rem;">+' + points + '分</span>';
      elements.feedback.className = 'mg-feedback ' + (correct ? 'mg-correct-fb' : (diff < 0.5 ? 'mg-close-fb' : 'mg-wrong-fb'));

      elements.score.textContent = '得分: ' + score + ' / ' + rounds + ' 轮';

      if (rounds >= maxRounds) {
        setTimeout(endGame, 1500);
      } else {
        setTimeout(function() { startRound(); }, 1500);
      }
    }

    function endGame() {
      elements.playArea.style.display = 'none';
      elements.resultArea.style.display = 'block';
      var pct = Math.round(score / (maxRounds * 100) * 100);
      var rank = pct >= 80 ? '🏆 游戏鉴赏家' : (pct >= 50 ? '🎮 资深玩家' : '🕹️ 继续加油');
      $('#mgFinalScore').textContent = score + ' 分 (' + pct + '%)';
      $('#mgRank').textContent = rank;
      elements.score.textContent = '得分: ' + score + ' / ' + rounds + ' 轮';
    }

    function resetGame() {
      score = 0;
      rounds = 0;
      played = [];
      elements.playArea.style.display = 'block';
      elements.resultArea.style.display = 'none';
      elements.score.textContent = '得分: 0 / 0 轮';
      startRound();
    }

    // Start button
    elements.startBtn.addEventListener('click', function() {
      gameSection.classList.add('mg-active');
      elements.startBtn.style.display = 'none';
      elements.playArea.style.display = 'block';
      resetGame();
    });

    // Play again
    var playAgainBtn = $('#mgPlayAgain');
    if (playAgainBtn) {
      playAgainBtn.addEventListener('click', function() { resetGame(); });
    }
  }

  // ═══════════════════════════════════════════
  // 🎰 小游戏: 幸运轮盘 - 随机推荐游戏
  // ═══════════════════════════════════════════
  function initSpinWheel() {
    var spinBtn = $('#spinWheelBtn');
    var spinResult = $('#spinResult');
    var spinCard = $('#spinCard');
    if (!spinBtn) return;

    var isSpinning = false;

    spinBtn.addEventListener('click', function() {
      if (isSpinning) return;
      isSpinning = true;
      spinBtn.disabled = true;
      spinBtn.textContent = '🎰 旋转中...';

      // Pick a random game with dramatic effect
      var games = gameDatabase.slice();
      var finalGame = games[Math.floor(Math.random() * games.length)];

      // Flash through games rapidly
      var flashCount = 0;
      var maxFlashes = 12;
      var flashInterval = setInterval(function() {
        var randomGame = games[Math.floor(Math.random() * games.length)];
        var posterStyle = 'background-image:url(' + randomGame.posterSrc + '),' + randomGame.posterFallback + ';background-size:cover;background-position:center;';
        spinCard.querySelector('.spin-poster').style.backgroundImage = 'url(' + randomGame.posterSrc + '),' + randomGame.posterFallback;
        spinCard.querySelector('.spin-poster').style.backgroundSize = 'cover';
        spinCard.querySelector('.spin-poster').style.backgroundPosition = 'center';
        spinCard.querySelector('.spin-title').textContent = randomGame.title;
        spinCard.querySelector('.spin-rating').innerHTML = '⭐ ' + randomGame.rating.toFixed(1);

        flashCount++;
        if (flashCount >= maxFlashes) {
          clearInterval(flashInterval);
          // Show final result
          spinCard.querySelector('.spin-poster').style.backgroundImage = 'url(' + finalGame.posterSrc + '),' + finalGame.posterFallback;
          spinCard.querySelector('.spin-poster').style.backgroundSize = 'cover';
          spinCard.querySelector('.spin-poster').style.backgroundPosition = 'center';
          spinCard.querySelector('.spin-title').textContent = finalGame.title;
          spinCard.querySelector('.spin-rating').innerHTML = '⭐ ' + finalGame.rating.toFixed(1);
          spinResult.style.display = 'block';

          // Make card clickable to go to detail
          spinCard.style.cursor = 'pointer';
          spinCard.onclick = function() {
            GameHubTheme.switchTo(finalGame.id);
            setTimeout(function() { window.location.href = 'detail.html?id=' + finalGame.id; }, 120);
          };

          spinBtn.textContent = '🎰 再转一次';
          spinBtn.disabled = false;
          isSpinning = false;
        }
      }, 80);
    });
  }

  // ═══════════════════════════════════════════
  // 页面初始化
  // ═══════════════════════════════════════════
  function init() {
    Carousel.init();
    GameGrid.init();
    initBackToTop();
    initMobileMenu();
    initMiniGame();
    initSpinWheel();

    // 高亮当前页导航
    var currentPath = window.location.pathname.split('/').pop() || 'index.html';
    $$('.gamenav__links a').forEach(function(a) {
      var href = a.getAttribute('href');
      if (href === currentPath || (currentPath === '' && href === 'index.html')) {
        a.classList.add('active');
      }
    });

    // 主题重置按钮
    var themeReset = document.getElementById('themeReset');
    if (themeReset) {
      themeReset.addEventListener('click', function() { GameHubTheme.reset(); });
    }

    console.log('%c🎮 GameHub %cv4.0 Ready',
      'color: #4da6ff; font-size: 16px; font-weight: bold;',
      'color: #8892b0;');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
