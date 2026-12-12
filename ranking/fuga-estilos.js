// ── Estilos do jogo "Fuja do Kobi" ─────────────────────────────────────────────
// Cada estilo é um "arquivo de visual": nome, CSS (sempre começando com body.fg-est-<id>)
// e, se quiser, um boneco próprio no lugar do Kobi: boneco(tamanho, humor) → SVG.
// Humores usados no jogo: angry, laugh, surprised, cool, love.
// Para criar um estilo novo é só copiar o bloco "stickman" e mudar.
(function () {
  const INK = '#151515';

  // Kobi MONSTRO: o que persegue você na Fuga (você é o Kobi fofinho no lugar do mouse).
  // Corpo torto roxo-esverdeado, chifrinhos, um olho grande e um pequeno, dentes tortos e gosma pingando.
  let monN = 0;
  function kobiMonstro(size, mood) {
    const id = 'km' + (monN++ % 50);
    const olhoG = mood === 'love' ? '<path d="M30 38 q-7-8-12-2 q-5 7 12 16 q17-9 12-16 q-5-6-12 2z" fill="#FF4F7A"/>'
      : mood === 'surprised' ? '<circle cx="31" cy="42" r="12" fill="#FFE45A" stroke="#1a0f1f" stroke-width="3"/><circle cx="31" cy="42" r="3" fill="#1a0f1f"/>'
      : '<circle cx="31" cy="42" r="12" fill="#FFE45A" stroke="#1a0f1f" stroke-width="3"/><ellipse cx="33" cy="43" rx="3.4" ry="8" fill="#C3122F"/>';
    const olhoP = mood === 'love' ? '<path d="M68 39 q-5-6-9-1 q-4 5 9 12 q13-7 9-12 q-4-5-9 1z" fill="#FF4F7A"/>'
      : '<circle cx="68" cy="40" r="7" fill="#B6FF6A" stroke="#1a0f1f" stroke-width="3"/><circle cx="69" cy="41" r="2.6" fill="#1a0f1f"/>';
    const sob = mood === 'cool' || mood === 'love' ? '' : '<path d="M17 27 L44 35 M56 33 L80 25" stroke="#1a0f1f" stroke-width="5" stroke-linecap="round"/>';
    const boca = mood === 'surprised' ? '<ellipse cx="50" cy="71" rx="9" ry="11" fill="#2a0715"/><path d="M44 63 l3 5 l3-5 l3 5 l3-5" fill="#fff"/>'
      : mood === 'laugh' ? '<path d="M27 62 Q50 92 75 62 Z" fill="#2a0715"/><path d="M30 63 l4 7 l4-6 l4 7 l4-7 l4 7 l4-7 l4 7 l4-6 l3 6" fill="#fff" stroke="#fff" stroke-width="1" stroke-linejoin="round"/><path d="M42 80 q8 5 16 0" stroke="#FF4F7A" stroke-width="5" fill="none" stroke-linecap="round"/>'
      : '<path d="M27 66 Q38 60 50 67 Q62 74 74 64 L72 74 Q50 84 30 76 Z" fill="#2a0715"/><path d="M33 67 l3 6 l3-5 M45 68 l2 7 l3-6 M58 70 l3 5 l3-6" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>';
    return `<svg width="${size}" height="${size}" viewBox="0 0 100 100" style="overflow:visible"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8A5BD6"/><stop offset="1" stop-color="#3D7A3A"/></linearGradient></defs>
<path d="M24 20 L18 4 L33 16 Z M76 18 L86 3 L69 15 Z" fill="#E9E2C8" stroke="#1a0f1f" stroke-width="3" stroke-linejoin="round"/>
<path d="M14 30 Q12 12 34 14 Q52 8 70 13 Q90 12 88 34 Q94 54 86 72 Q88 90 66 88 Q50 94 34 89 Q10 92 13 70 Q6 50 14 30 Z" fill="url(#${id})" stroke="#1a0f1f" stroke-width="4" stroke-linejoin="round"/>
<circle cx="78" cy="58" r="4" fill="#6FBF4A" opacity=".7"/><circle cx="22" cy="78" r="3" fill="#6FBF4A" opacity=".7"/><circle cx="58" cy="22" r="2.5" fill="#B48AF0" opacity=".8"/>
<path d="M30 88 q2 9 -1 12 q-4-3 -2-12 M70 87 q1 6 -2 8 q-3-2 -1-8" fill="#7CD34F" stroke="#1a0f1f" stroke-width="2"/>
${sob}${olhoG}${olhoP}${boca}</svg>`;
  }
  window.kobiMonstro = kobiMonstro;

  // boneco de palitinho desenhado à mão, com as perninhas correndo
  function stickman(size, mood) {
    const olhos = {
      angry: `<path d="M38 22 L46 26 M62 22 L54 26" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="43" cy="31" r="3" fill="${INK}"/><circle cx="57" cy="31" r="3" fill="${INK}"/><path d="M42 41 Q50 36 58 41" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`,
      laugh: `<path d="M38 30 Q43 24 48 30 M52 30 Q57 24 62 30" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><path d="M40 37 Q50 48 60 37 Z" fill="${INK}"/>`,
      surprised: `<circle cx="43" cy="28" r="4" fill="none" stroke="${INK}" stroke-width="3"/><circle cx="57" cy="28" r="4" fill="none" stroke="${INK}" stroke-width="3"/><ellipse cx="50" cy="40" rx="5" ry="6" fill="${INK}"/>`,
      cool: `<path d="M34 26 H66" stroke="${INK}" stroke-width="3"/><rect x="36" y="25" width="12" height="8" rx="3" fill="${INK}"/><rect x="52" y="25" width="12" height="8" rx="3" fill="${INK}"/><path d="M43 40 Q50 44 57 39" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
      love: `<path d="M43 31 l-5 -5 a3 3 0 0 1 5 -3 a3 3 0 0 1 5 3 z M57 31 l-5 -5 a3 3 0 0 1 5 -3 a3 3 0 0 1 5 3 z" fill="#E0245E"/><path d="M42 39 Q50 46 58 39" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
    }[mood] || '';
    const bracos = mood === 'angry' ? 'M50 58 L30 44 M50 58 L72 46' : mood === 'laugh' ? 'M50 58 L28 48 M50 58 L74 50' : 'M50 58 L30 70 M50 58 L70 70';
    return `<svg class="stk" width="${size}" height="${size}" viewBox="0 0 100 120" overflow="visible">
      <g fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="50" cy="31" r="21" fill="#fff"/>
        <path d="M50 52 L50 86"/>
        <path d="${bracos}"/>
        <path class="stk-p1" d="M50 86 L36 112"/>
        <path class="stk-p2" d="M50 86 L64 112"/>
      </g>${olhos}</svg>`;
  }

  const S = 'body.fg-est-stickman';
  const LETRA = '"Comic Sans MS","Segoe Print","Chalkboard SE",cursive';
  const stickCss = `
${S} .fg-dim{background:#fbf8ef;background-image:linear-gradient(90deg,transparent 78px,#f2a7a7 78px 80px,transparent 80px),repeating-linear-gradient(0deg,transparent 0 33px,#cfe0f2 33px 35px)}
${S} .fg-chao,${S} .fg-ceus{display:none}
${S} .fg-msg{color:${INK};text-shadow:none;font-family:${LETRA}}
${S} .fg-msg span{color:#d62828!important}
${S} .fg-n{color:#fff;-webkit-text-stroke:6px ${INK};paint-order:stroke;text-shadow:none;font-family:${LETRA}}
${S} .fg-hud{background:#fff;color:${INK};border:3px solid ${INK};box-shadow:4px 4px 0 ${INK};font-family:${LETRA};border-radius:14px 10px 16px 12px}
${S} .fg-hud .t{color:${INK}}${S} .fg-hud .p{color:#b8860b}${S} .fg-hud .f{background:#ffe066;color:${INK};border:2px solid ${INK}}
${S} .fg-lvl{color:${INK};text-shadow:none;font-family:${LETRA};background:linear-gradient(transparent 55%,#ffe066 55% 88%,transparent 88%);padding:0 14px}
${S} .fg-lvl small{color:${INK}}
${S} .fg-bar{background:repeating-linear-gradient(45deg,${INK} 0 3px,transparent 3px 10px),#fff;border:3px solid ${INK};box-shadow:3px 3px 0 ${INK};border-radius:6px 3px 7px 4px}
${S} .fg-bar.warn{background:transparent;border:3px dashed ${INK};box-shadow:none}
${S} .fg-star{color:transparent;text-shadow:0 0 0 ${INK};filter:none}
${S} .fg-star.ouro{text-shadow:0 0 0 #e0a800;filter:drop-shadow(0 0 0 ${INK})}
${S} .fg-pw{background:#fff;border:3px solid ${INK};box-shadow:3px 3px 0 ${INK};color:transparent;text-shadow:0 0 0 ${INK};animation:fgIn2 .35s cubic-bezier(.2,1.6,.4,1) both,fgStar 1s ease-in-out infinite alternate}
${S} .fg-bomb{border:3px dashed ${INK};background:rgba(0,0,0,.06)}
${S} .fg-bomb.boom{background:radial-gradient(circle,${INK} 0 18%,transparent 19% 30%,${INK} 31% 36%,transparent 37%)}
${S} .fg-tiro{background:${INK};width:9px;height:9px}
${S} .fg-ring.arma{border-color:#d62828;box-shadow:none;background:linear-gradient(#d62828,#d62828) center/2px 100% no-repeat,linear-gradient(#d62828,#d62828) center/100% 2px no-repeat}
${S} .fg-ring{border-color:${INK};box-shadow:none}${S} .fg-ring.hurt{border-color:#d62828}
${S} .fg-pop{color:${INK}!important;text-shadow:none;font-family:${LETRA}}
${S} .fg-fala{background:#fff;border:3px solid ${INK};box-shadow:3px 3px 0 ${INK};font-family:${LETRA}}
${S} .fg-tele{border-color:${INK};box-shadow:none}
${S} .fg-flash{background:${INK}}${S} .fg-flash.red{background:#d62828}
${S} .fg-card{background:#fff;color:${INK};border:4px solid ${INK};box-shadow:8px 8px 0 ${INK};font-family:${LETRA};rotate:-1.5deg}
${S} .fg-card .pt{color:${INK};text-shadow:none}${S} .fg-card .pt small{color:${INK}}${S} .fg-card .ti{color:#2a9d8f}${S} .fg-card .tm b{color:#d62828!important}
${S} .fg-card .st span{background:#f1efe6;border:2px solid ${INK}}
${S} .fg-card button{border:3px solid ${INK};box-shadow:3px 3px 0 ${INK};font-family:${LETRA};background:#ffe066;color:${INK}}${S} .fg-card button.x{background:#fff;color:${INK}}
${S} .monster2 svg,${S} .fg-pup svg{filter:none!important}
${S} .monster2.dash .stk g{stroke:#d62828}${S} .monster2.ice .stk g{stroke:#2b8fd6}${S} .fg-pup.ice .stk g{stroke:#2b8fd6}
${S} .stk-p1{animation:stkA .22s ease-in-out infinite alternate;transform-origin:50px 86px}
${S} .stk-p2{animation:stkB .22s ease-in-out infinite alternate;transform-origin:50px 86px}
@keyframes stkA{from{rotate:-18deg}to{rotate:22deg}}@keyframes stkB{from{rotate:18deg}to{rotate:-22deg}}
${S} .roar,${S} .chewtxt{color:${INK}!important;text-shadow:none!important;font-family:${LETRA}}
${S} .crumb{color:${INK}!important}
`;

  window.FUGA_ESTILOS = {
    normal: { nome: 'Normal', css: '' },
  };
})();
