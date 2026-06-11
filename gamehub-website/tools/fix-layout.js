var fs=require('fs');
var idx=fs.readFileSync('index.html','utf8');
var css=fs.readFileSync('css/pages.css','utf8');

// Replace old mini-game section
var start=idx.indexOf('<!-- 🎮 互动小游戏 -->');
var end=idx.indexOf('</section>', idx.indexOf('id="spinWheel"'))+10;
var old=idx.substring(start,end);

var nu='<!-- 🎮 互动小游戏 -->\n'+
'  <section class="container" id="minigames">\n'+
'    <div class="play-row">\n'+
'      <div class="play-box" id="miniGameSection">\n'+
'        <div class="play-box__icon">🎯</div>\n'+
'        <div class="play-box__title">猜评分</div>\n'+
'        <div class="play-box__desc">看海报猜评分 · 5轮挑战</div>\n'+
'        <button class="btn btn--primary" id="mgStartBtn">开始挑战</button>\n'+
'        <div class="play-box__game" id="mgPlayArea" style="display:none">\n'+
'          <div class="mg-poster" id="mgPoster"></div>\n'+
'          <div class="mg-title" id="mgTitle"></div>\n'+
'          <div class="mg-hint" id="mgHint"></div>\n'+
'          <div class="mg-options" id="mgOptions"></div>\n'+
'          <div class="mg-feedback" id="mgFeedback"></div>\n'+
'        </div>\n'+
'        <div class="play-box__result" id="mgResultArea" style="display:none">\n'+
'          <div class="mg-final-score" id="mgFinalScore"></div>\n'+
'          <div class="mg-rank" id="mgRank"></div>\n'+
'          <button class="btn btn--primary" id="mgPlayAgain">再来一局</button>\n'+
'        </div>\n'+
'        <div class="play-box__score" id="mgScore">得分: 0 / 0 轮</div>\n'+
'      </div>\n'+
'      <div class="play-box" id="spinWheel">\n'+
'        <div class="play-box__icon">🎰</div>\n'+
'        <div class="play-box__title">幸运轮盘</div>\n'+
'        <div class="play-box__desc">不知道玩什么？随机推荐</div>\n'+
'        <button class="btn btn--primary" id="spinWheelBtn">🎰 开始旋转</button>\n'+
'        <div class="spin-result" id="spinResult" style="display:none">\n'+
'          <div class="spin-card" id="spinCard">\n'+
'            <div class="spin-poster"></div>\n'+
'            <div class="spin-info"><span class="spin-title"></span><span class="spin-rating"></span></div>\n'+
'          </div>\n'+
'        </div>\n'+
'      </div>\n'+
'    </div>\n'+
'  </section>';

idx=idx.replace(old,nu);
fs.writeFileSync('index.html',idx);

// Replace old mini-games and mg-card CSS with clean play-row/play-box
var oldCssStart=css.indexOf('/* ═══════════════════════════════════════════\n   互动小游戏');
var oldCssEnd=css.indexOf('/* ── Golden Signal', oldCssStart);
var oldCss=css.substring(oldCssStart,oldCssEnd);

var newCss='/* ═══════════════════════════════════════════\n   互动小游戏\n   ═══════════════════════════════════════════ */\n'+
'.play-row { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin-bottom: 44px; }\n'+
'.play-box { background: var(--bg-card); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); border:1px solid var(--card-border); border-radius: var(--card-radius); padding: 28px 24px; text-align: center; transition: all var(--transition-smooth); }\n'+
'.play-box:hover { border-color: var(--card-border-hover); box-shadow: var(--glow-shadow); }\n'+
'.play-box__icon { font-size: 2rem; margin-bottom: 6px; }\n'+
'.play-box__title { font-size: 1.1rem; font-weight: 800; color: var(--text-primary); margin-bottom: 2px; }\n'+
'.play-box__desc { font-size: 0.80rem; color: var(--text-secondary); margin-bottom: 14px; }\n'+
'.play-box__game { margin-top: 12px; }\n'+
'.play-box__result { margin-top: 12px; }\n'+
'.play-box__score { margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--card-border); font-size: 0.80rem; color: var(--text-secondary); font-weight: 600; }\n'+
'@media (max-width: 640px) { .play-row { grid-template-columns: 1fr; } }\n'+
'\n'+
'/* Keep existing mg-* sub-classes for game content */\n'+
'.mg-poster { width: 120px; height: 160px; margin: 0 auto 10px; border-radius: 8px; border: 1px solid var(--card-border); background-size: cover; background-position: center; }\n'+
'.mg-title { font-size: 0.95rem; font-weight: 700; color: var(--text-primary); margin-bottom: 6px; }\n'+
'.mg-hint { display: flex; flex-wrap: wrap; gap: 4px; justify-content: center; margin-bottom: 10px; }\n'+
'.mg-genre-tag { padding: 2px 8px; border-radius: 10px; font-size: 0.70rem; font-weight: 600; background: var(--badge-bg); color: var(--primary-accent); }\n'+
'.mg-options { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; max-width: 260px; margin: 0 auto 8px; }\n'+
'.mg-option-btn { padding: 9px 12px; border-radius: 12px; border: 1.5px solid var(--card-border); background: transparent; color: var(--text-primary); font-size: 0.85rem; font-weight: 700; cursor: pointer; transition: all var(--transition-fast); }\n'+
'.mg-option-btn:hover { border-color: var(--primary-accent); background: var(--badge-bg); }\n'+
'.mg-option-btn:disabled { cursor: default; opacity: 0.8; }\n'+
'.mg-option-btn.mg-correct { border-color: #4caf50; background: rgba(76,175,80,0.15); color: #4caf50; }\n'+
'.mg-option-btn.mg-wrong { border-color: #e53935; background: rgba(229,57,53,0.10); color: #e53935; }\n'+
'.mg-feedback { font-size: 1rem; font-weight: 700; min-height: 24px; margin-top: 4px; }\n'+
'.mg-correct-fb { color: #4caf50; } .mg-close-fb { color: #ff9800; } .mg-wrong-fb { color: #e53935; }\n'+
'.mg-final-score { font-size: 2rem; font-weight: 900; color: var(--primary-accent); }\n'+
'.mg-rank { font-size: 1rem; font-weight: 700; color: var(--text-primary); margin: 4px 0 12px; }\n'+
'\n';

css=css.replace(oldCss,newCss);
fs.writeFileSync('css/pages.css',css);
console.log('Done - rewrote mini-games section');
