/**
 * GameHub — Theme Engine v3.0
 * localStorage 持久化 · CSS 变量即时注入 · 平滑过渡
 */
(function(){
'use strict';

var DEFAULT = {
  bgGradient: 'radial-gradient(ellipse 70% 50% at 50% -10%, rgba(77,166,255,0.06) 0%, transparent 60%), radial-gradient(ellipse 50% 40% at 80% 80%, rgba(124,92,240,0.04) 0%, transparent 55%)',
  bgImage: 'none',
  primaryAccent: '#4da6ff',
  primaryAccentRGB: '77,166,255',
  glowShadow: '0 0 32px rgba(77,166,255,0.18)',
  cardBg: 'rgba(15,18,38,0.72)',
  cardBorder: 'rgba(255,255,255,0.06)',
  navBg: 'rgba(8,11,26,0.78)',
};

function getGameId(){ try{return localStorage.getItem('gamehub_current_game_id');}catch(e){return null;} }
function findGame(id){ return (id && typeof gameDatabase!=='undefined') ? (gameDatabase.find(function(g){return g.id===id;})||null) : null; }

function hexToRgb(hex){
  var h=hex.replace('#','');
  return parseInt(h.substring(0,2),16)+', '+parseInt(h.substring(2,4),16)+', '+parseInt(h.substring(4,6),16);
}

function buildTheme(game){
  if(!game) return DEFAULT;
  var rgb=hexToRgb(game.themeColor);
  return {
    bgGradient: game.bgGradient || DEFAULT.bgGradient,
    bgImage: 'none',
    primaryAccent: game.themeColor,
    primaryAccentRGB: rgb,
    glowShadow: game.glowShadow,
    cardBg: 'rgba(15,18,38,0.76)',
    cardBorder: 'rgba('+rgb+',0.15)',
    navBg: 'rgba(8,11,26,0.82)',
  };
}

function apply(theme){
  var root=document.documentElement;
  var vars={
    '--primary-accent': theme.primaryAccent,
    '--primary-accent-rgb': theme.primaryAccentRGB,
    '--glow-shadow': theme.glowShadow,
    '--card-bg': theme.cardBg,
    '--card-border': theme.cardBorder,
    '--nav-bg': theme.navBg,
    '--card-border-hover': 'rgba('+theme.primaryAccentRGB+',0.25)',
    '--badge-bg': 'rgba('+theme.primaryAccentRGB+',0.12)',
    '--button-gradient': 'linear-gradient(135deg, '+theme.primaryAccent+', #7c5cf0)',
    '--accent-gradient': 'linear-gradient(135deg, '+theme.primaryAccent+', #7c5cf0)',
  };
  for(var k in vars){if(vars.hasOwnProperty(k))root.style.setProperty(k,vars[k]);}
  document.body.setAttribute('data-theme-game',getGameId()||'default');
  window.dispatchEvent(new CustomEvent('themeupdated',{detail:{gameId:getGameId()}}));
}

function init(){
  var game=findGame(getGameId());
  apply(buildTheme(game));
}

window.GameHubTheme={
  switchTo:function(gid){try{localStorage.setItem('gamehub_current_game_id',gid);}catch(e){}apply(buildTheme(findGame(gid)));},
  reset:function(){try{localStorage.removeItem('gamehub_current_game_id');}catch(e){}apply(DEFAULT);},
  getCurrent:function(){var gid=getGameId();return {gameId:gid||'default',game:findGame(gid)};},
  init:init
};

if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.addEventListener('pageshow',function(e){if(e.persisted)init();});
})();
