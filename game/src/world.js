// world.js — paints the whole scene on the canvas: sky, sea, lighthouse,
// cottage, shed, bell, Kiko the cat, Mira herself, the dialogue bar and the
// inventory strip. One clear job: everything the player sees.

import { PALETTE as P, VIEW, HOTSPOTS, INVENTORY_Y, DIALOGUE_Y, GROUND_Y } from './config.js';
import { ITEMS, inventoryOf } from './state.js';

const STARS = [];
for (let i = 0; i < 130; i++) {
  STARS.push({
    x: (i * 97.3) % VIEW.width,
    y: (i * 57.7) % 330,
    r: 0.6 + ((i * 13) % 10) / 9,
    tw: (i % 5) * 0.7,
  });
}

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawSky(ctx, state, t) {
  const g = ctx.createLinearGradient(0, 0, 0, 420);
  if (state.lampLit) {
    g.addColorStop(0, '#2a2f5e');
    g.addColorStop(0.6, '#7a5a7a');
    g.addColorStop(1, '#e8a34c');
  } else {
    g.addColorStop(0, P.nightSkyTop);
    g.addColorStop(0.6, P.nightSkyMid);
    g.addColorStop(1, '#3a2f52');
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW.width, 430);
  for (const s of STARS) {
    const a = 0.35 + 0.4 * Math.abs(Math.sin(t * 0.6 + s.tw));
    ctx.globalAlpha = state.lampLit ? a * 0.4 : a;
    ctx.fillStyle = '#fff6d8';
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // Moon
  ctx.fillStyle = '#f4ead2';
  ctx.beginPath();
  ctx.arc(150, 110, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = state.lampLit ? '#2a2f5e' : P.nightSkyTop;
  ctx.beginPath();
  ctx.arc(168, 98, 36, 0, Math.PI * 2);
  ctx.fill();
  // Horizon glow / dawn
  const hg = ctx.createLinearGradient(0, 380, 0, 460);
  hg.addColorStop(0, 'rgba(232,163,76,0)');
  hg.addColorStop(1, state.lampLit ? 'rgba(232,163,76,0.85)' : 'rgba(232,163,76,0.28)');
  ctx.fillStyle = hg;
  ctx.fillRect(0, 380, VIEW.width, 80);
}

function drawSea(ctx, state, t) {
  ctx.fillStyle = P.seaDeep;
  ctx.fillRect(0, 430, VIEW.width, 120);
  ctx.strokeStyle = P.seaLight;
  ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    const y = 448 + i * 11;
    const off = Math.sin(t * 0.8 + i * 1.3) * 8;
    ctx.globalAlpha = 0.5 - i * 0.04;
    ctx.beginPath();
    ctx.moveTo(20 + off, y);
    ctx.bezierCurveTo(300 + off, y - 4, 700 + off, y + 4, 1260, y);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // Distant fishing boat with a tiny lantern
  ctx.fillStyle = '#1a2233';
  ctx.beginPath();
  ctx.moveTo(1020, 470);
  ctx.lineTo(1100, 470);
  ctx.lineTo(1085, 488);
  ctx.lineTo(1035, 488);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(1052, 442, 4, 30);
  ctx.fillStyle = '#ffd97a';
  ctx.beginPath();
  ctx.arc(1054, 438, 4, 0, Math.PI * 2);
  ctx.fill();
}

function drawGround(ctx) {
  ctx.fillStyle = P.sand;
  ctx.fillRect(0, 540, VIEW.width, 176);
  ctx.fillStyle = P.sandDark;
  for (let i = 0; i < 40; i++) {
    const x = (i * 173) % VIEW.width;
    const y = 560 + ((i * 41) % 140);
    ctx.beginPath();
    ctx.ellipse(x, y, 14 + (i % 3) * 6, 3, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Grass tufts
  ctx.strokeStyle = P.foliage;
  ctx.lineWidth = 2;
  for (let i = 0; i < 26; i++) {
    const x = (i * 211) % VIEW.width;
    const y = 548 + ((i * 37) % 8);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 4, y - 12);
    ctx.moveTo(x + 3, y);
    ctx.lineTo(x + 5, y - 14);
    ctx.moveTo(x + 7, y);
    ctx.lineTo(x + 11, y - 10);
    ctx.stroke();
  }
}

function drawLighthouse(ctx, state, t) {
  const x = 580, top = 60;
  // Tower
  ctx.fillStyle = P.lighthouseWhite;
  ctx.beginPath();
  ctx.moveTo(x, 540);
  ctx.lineTo(x + 14, top + 110);
  ctx.lineTo(x + 96, top + 110);
  ctx.lineTo(x + 110, 540);
  ctx.closePath();
  ctx.fill();
  // Red bands
  ctx.fillStyle = P.lighthouseRed;
  ctx.beginPath();
  ctx.moveTo(x + 6, 420);
  ctx.lineTo(x + 104, 420);
  ctx.lineTo(x + 108, 470);
  ctx.lineTo(x + 2, 470);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 10, 250);
  ctx.lineTo(x + 100, 250);
  ctx.lineTo(x + 102, 300);
  ctx.lineTo(x + 8, 300);
  ctx.closePath();
  ctx.fill();
  // Gallery + lamp room
  ctx.fillStyle = '#2b2f3a';
  ctx.fillRect(x + 2, top + 78, 106, 12);
  ctx.fillStyle = state.lampLit ? P.lampGlow : '#3a4256';
  ctx.fillRect(x + 12, top + 18, 86, 60);
  ctx.strokeStyle = '#22242e';
  ctx.lineWidth = 3;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(x + 12 + i * 21.5, top + 18);
    ctx.lineTo(x + 12 + i * 21.5, top + 78);
    ctx.stroke();
  }
  // Lamp glow
  if (state.lampLit) {
    const glow = ctx.createRadialGradient(640, 108, 10, 640, 108, 260);
    glow.addColorStop(0, 'rgba(255, 210, 110, 0.9)');
    glow.addColorStop(1, 'rgba(255, 210, 110, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(360, -160, 560, 540);
    // Sweeping beam
    const ang = Math.sin(t * 0.7) * 0.5;
    ctx.save();
    ctx.translate(640, 108);
    ctx.rotate(ang);
    const beam = ctx.createLinearGradient(0, 0, 640, 0);
    beam.addColorStop(0, 'rgba(255, 220, 130, 0.55)');
    beam.addColorStop(1, 'rgba(255, 220, 130, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.lineTo(640, -70);
    ctx.lineTo(640, 70);
    ctx.lineTo(0, 6);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  } else if (state.lampFilled) {
    ctx.fillStyle = 'rgba(255, 217, 122, 0.25)';
    ctx.fillRect(x + 12, top + 18, 86, 60);
  }
  // Roof cap
  ctx.fillStyle = P.roof;
  ctx.beginPath();
  ctx.moveTo(x + 6, top + 18);
  ctx.lineTo(x + 55, top - 22);
  ctx.lineTo(x + 104, top + 18);
  ctx.closePath();
  ctx.fill();
  // Door at the tower base
  ctx.fillStyle = P.doorWood;
  rr(ctx, x + 38, 470, 34, 70, 12);
  ctx.fill();
  ctx.fillStyle = '#d8b45a';
  ctx.beginPath();
  ctx.arc(x + 64, 505, 3, 0, Math.PI * 2);
  ctx.fill();
}

function drawCottage(ctx, state) {
  const x = 860, y = 430;
  ctx.fillStyle = '#e8d9b0';
  ctx.fillRect(x, y, 170, 130);
  ctx.fillStyle = P.roof;
  ctx.beginPath();
  ctx.moveTo(x - 14, y);
  ctx.lineTo(x + 85, y - 62);
  ctx.lineTo(x + 184, y);
  ctx.closePath();
  ctx.fill();
  // Window, warm when the door is open
  ctx.fillStyle = state.doorOpen ? '#ffd97a' : '#3a4256';
  ctx.fillRect(x + 18, y + 34, 34, 34);
  ctx.strokeStyle = '#5d3a22';
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 18, y + 34, 34, 34);
  ctx.beginPath();
  ctx.moveTo(x + 35, y + 34);
  ctx.lineTo(x + 35, y + 68);
  ctx.moveTo(x + 18, y + 51);
  ctx.lineTo(x + 52, y + 51);
  ctx.stroke();
  // Door
  ctx.fillStyle = P.doorWood;
  if (state.doorOpen) {
    ctx.save();
    ctx.translate(x + 108, y + 62);
    ctx.rotate(-0.9);
    ctx.fillRect(0, 0, 34, 96);
    ctx.restore();
    ctx.fillStyle = '#1c1420';
    ctx.fillRect(x + 108, y + 62, 36, 96);
  } else {
    rr(ctx, x + 108, y + 62, 36, 96, 6);
    ctx.fill();
    ctx.fillStyle = '#d8b45a';
    ctx.beginPath();
    ctx.arc(x + 137, y + 112, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  // Chimney with smoke
  ctx.fillStyle = '#8a6a4a';
  ctx.fillRect(x + 128, y - 52, 22, 52);
  ctx.fillStyle = 'rgba(230, 230, 230, 0.35)';
  ctx.beginPath();
  ctx.arc(x + 139, y - 66, 9, 0, Math.PI * 2);
  ctx.arc(x + 146, y - 84, 12, 0, Math.PI * 2);
  ctx.fill();
}

function drawShed(ctx) {
  const x = 170, y = 470;
  ctx.fillStyle = '#6a4a2e';
  ctx.fillRect(x, y, 140, 110);
  ctx.fillStyle = '#4a3220';
  ctx.beginPath();
  ctx.moveTo(x - 10, y);
  ctx.lineTo(x + 70, y - 44);
  ctx.lineTo(x + 150, y);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#3a2415';
  ctx.lineWidth = 2;
  for (let i = 1; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(x + i * 28, y);
    ctx.lineTo(x + i * 28, y + 110);
    ctx.stroke();
  }
  // Oil barrel
  ctx.fillStyle = '#5d6a78';
  ctx.beginPath();
  ctx.ellipse(x + 108, y + 84, 18, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7a8a99';
  ctx.fillRect(x + 92, y + 60, 32, 8);
}

function drawCrank(ctx, state) {
  const cx = 745, cy = 515;
  ctx.strokeStyle = '#2b2f3a';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx, 585);
  ctx.stroke();
  ctx.fillStyle = '#3a3f52';
  ctx.beginPath();
  ctx.arc(cx, cy, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = state.crankOiled ? '#d8b45a' : '#8a6a4a';
  ctx.lineWidth = 5;
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + (state.wickRaised ? 0.9 : 0);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * 30, cy + Math.sin(a) * 30);
    ctx.stroke();
  }
  ctx.fillStyle = '#d8b45a';
  ctx.beginPath();
  ctx.arc(cx, cy, 7, 0, Math.PI * 2);
  ctx.fill();
  if (state.crankOiled && !state.wickRaised) {
    ctx.fillStyle = '#ffe9a8';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText('✦', cx - 8, cy - 44);
  }
}

function drawBell(ctx, state, t) {
  const x = 1085, y = 330;
  ctx.strokeStyle = '#4a3220';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x - 26, 540);
  ctx.lineTo(x, y + 10);
  ctx.lineTo(x + 26, 540);
  ctx.stroke();
  const sway = state.bellRung ? Math.sin(t * 6) * 0.12 : 0;
  ctx.save();
  ctx.translate(x, y + 14);
  ctx.rotate(sway);
  ctx.fillStyle = '#c9a86a';
  ctx.beginPath();
  ctx.moveTo(-22, 46);
  ctx.quadraticCurveTo(-26, 0, 0, 0);
  ctx.quadraticCurveTo(26, 0, 22, 46);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a7448';
  ctx.beginPath();
  ctx.arc(0, 52, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawKiko(ctx, t) {
  const x = 465, y = 585;
  const breathe = Math.sin(t * 2) * 1.5;
  // Tail
  ctx.strokeStyle = P.catFur;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x - 34, y - 8);
  ctx.quadraticCurveTo(x - 58, y - 26, x - 48, y - 44 + Math.sin(t * 3) * 4);
  ctx.stroke();
  // Body
  ctx.fillStyle = P.catFur;
  ctx.beginPath();
  ctx.ellipse(x, y - 12 + breathe * 0.4, 36, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  // Stripes
  ctx.strokeStyle = P.catStripe;
  ctx.lineWidth = 3;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(x + i * 16 - 4, y - 28);
    ctx.lineTo(x + i * 16 + 4, y - 8);
    ctx.stroke();
  }
  // Head
  ctx.beginPath();
  ctx.arc(x + 30, y - 30, 15, 0, Math.PI * 2);
  ctx.fill();
  // Ears
  ctx.beginPath();
  ctx.moveTo(x + 20, y - 40);
  ctx.lineTo(x + 24, y - 54);
  ctx.lineTo(x + 30, y - 42);
  ctx.closePath();
  ctx.moveTo(x + 32, y - 43);
  ctx.lineTo(x + 40, y - 54);
  ctx.lineTo(x + 42, y - 39);
  ctx.closePath();
  ctx.fill();
  // Eyes (glow at night)
  ctx.fillStyle = '#ffe66d';
  ctx.beginPath();
  ctx.arc(x + 25, y - 32, 2.5, 0, Math.PI * 2);
  ctx.arc(x + 35, y - 32, 2.5, 0, Math.PI * 2);
  ctx.fill();
  // Whiskers
  ctx.strokeStyle = 'rgba(255,255,255,0.7)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x + 40, y - 26);
  ctx.lineTo(x + 54, y - 30);
  ctx.moveTo(x + 40, y - 24);
  ctx.lineTo(x + 54, y - 22);
  ctx.stroke();
}

function drawMira(ctx, state, t) {
  const m = state.mira;
  const bob = m.walking ? Math.abs(Math.sin(t * 9)) * 3 : Math.sin(t * 2) * 1;
  const x = m.x, y = m.y - bob;
  const f = m.facing;
  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(m.x, GROUND_Y + 4, 22, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  // Legs
  ctx.strokeStyle = '#3a2f52';
  ctx.lineWidth = 6;
  const step = m.walking ? Math.sin(t * 9) * 8 : 0;
  ctx.beginPath();
  ctx.moveTo(x, y - 34);
  ctx.lineTo(x - 6 + step, y);
  ctx.moveTo(x, y - 34);
  ctx.lineTo(x + 6 - step, y);
  ctx.stroke();
  // Coat
  ctx.fillStyle = P.miraCoat;
  ctx.beginPath();
  ctx.moveTo(x - 13, y - 36);
  ctx.quadraticCurveTo(x - 16, y - 66, x, y - 68);
  ctx.quadraticCurveTo(x + 16, y - 66, x + 13, y - 36);
  ctx.closePath();
  ctx.fill();
  // Belt + satchel
  ctx.fillStyle = '#5d3a22';
  ctx.fillRect(x - 13, y - 42, 26, 4);
  ctx.fillStyle = '#8a6a4a';
  ctx.fillRect(x + (f > 0 ? 8 : -18), y - 52, 10, 12);
  // Head
  ctx.fillStyle = P.miraSkin;
  ctx.beginPath();
  ctx.arc(x, y - 78, 12, 0, Math.PI * 2);
  ctx.fill();
  // Hair + bun
  ctx.fillStyle = P.miraHair;
  ctx.beginPath();
  ctx.arc(x, y - 81, 12.5, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x - f * 10, y - 90, 5, 0, Math.PI * 2);
  ctx.fill();
  // Lantern in hand (glows when the lamp is lit)
  ctx.strokeStyle = '#2b2f3a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + f * 12, y - 56);
  ctx.lineTo(x + f * 22, y - 46);
  ctx.stroke();
  ctx.fillStyle = state.lampLit ? '#ffd97a' : '#8a94a6';
  rr(ctx, x + f * 22 - 5, y - 46, 12, 14, 3);
  ctx.fill();
  if (state.lampLit) {
    const g = ctx.createRadialGradient(x + f * 22, y - 39, 2, x + f * 22, y - 39, 26);
    g.addColorStop(0, 'rgba(255, 217, 122, 0.7)');
    g.addColorStop(1, 'rgba(255, 217, 122, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x + f * 22, y - 39, 26, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawItemIcon(ctx, item, x, y, size) {
  ctx.save();
  ctx.translate(x, y);
  if (item.shape === 'key') {
    ctx.strokeStyle = item.color;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(-6, 0, 8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(2, 0);
    ctx.lineTo(16, 0);
    ctx.moveTo(11, 0);
    ctx.lineTo(11, 7);
    ctx.moveTo(16, 0);
    ctx.lineTo(16, 7);
    ctx.stroke();
  } else if (item.shape === 'can') {
    ctx.fillStyle = item.color;
    rr(ctx, -12, -8, 24, 18, 4);
    ctx.fill();
    ctx.strokeStyle = '#4a5566';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-12, -8);
    ctx.lineTo(-20, -16);
    ctx.lineTo(-14, -18);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(12, -6);
    ctx.lineTo(18, -12);
    ctx.stroke();
    ctx.fillStyle = '#ffd97a';
    ctx.beginPath();
    ctx.arc(0, 2, 3, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // matchbox
    ctx.fillStyle = item.color;
    rr(ctx, -13, -9, 26, 18, 3);
    ctx.fill();
    ctx.fillStyle = '#f4ead2';
    ctx.fillRect(-13, -3, 26, 6);
    ctx.fillStyle = '#2b2118';
    ctx.font = 'bold 8px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('MATCH', 0, -5 + 12);
  }
  ctx.restore();
}

function drawInventory(ctx, state, hovered) {
  const inv = inventoryOf(state);
  const y = INVENTORY_Y;
  ctx.fillStyle = P.uiPanel;
  rr(ctx, 20, y, 1240, 66, 10);
  ctx.fill();
  ctx.strokeStyle = P.uiBorder;
  ctx.lineWidth = 1.5;
  rr(ctx, 20, y, 1240, 66, 10);
  ctx.stroke();
  ctx.fillStyle = P.uiText;
  ctx.font = '600 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('INVENTORY', 36, y + 24);
  ctx.fillStyle = P.uiDim;
  ctx.font = '12px Georgia, serif';
  ctx.fillText('click an object, then click where to use it', 36, y + 46);
  inv.forEach((id, i) => {
    const item = ITEMS[id];
    const sx = 330 + i * 120;
    const sel = state.selected === id;
    ctx.fillStyle = sel ? 'rgba(255, 217, 122, 0.25)' : 'rgba(255, 255, 255, 0.06)';
    rr(ctx, sx, y + 8, 104, 50, 8);
    ctx.fill();
    ctx.strokeStyle = sel ? '#ffd97a' : P.uiBorder;
    ctx.lineWidth = sel ? 2.5 : 1;
    rr(ctx, sx, y + 8, 104, 50, 8);
    ctx.stroke();
    drawItemIcon(ctx, item, sx + 24, y + 33, 1);
    ctx.fillStyle = P.uiText;
    ctx.font = `${sel ? '700' : '400'} 13px Georgia, serif`;
    ctx.fillText(item.name, sx + 44, y + 30);
    ctx.fillStyle = P.uiDim;
    ctx.font = '11px Georgia, serif';
    ctx.fillText(`[${i + 1}]`, sx + 44, y + 47);
  });
  // Objective reminder on the right
  ctx.fillStyle = P.uiDim;
  ctx.font = '12px Georgia, serif';
  ctx.textAlign = 'right';
  const goal = state.lampLit
    ? 'The light is back. Dawn is safe. ★'
    : state.lampFilled && state.wickRaised
      ? 'Goal: light the lamp with a match'
      : state.wickRaised
        ? 'Goal: fill the lamp with oil'
        : state.crankOiled
          ? 'Goal: turn the crank to raise the wick'
          : 'Goal: relight the Great Lamp before dawn';
  ctx.fillText(goal, 1244, y + 24);
  ctx.fillText(state.lampLit ? 'Mira did it — the boats are safe.' : 'A point & click tale in one scene', 1244, y + 46);
  ctx.textAlign = 'left';
}

function drawDialogue(ctx, state) {
  if (!state.dialogue || state.time > state.dialogue.until) return;
  const y = DIALOGUE_Y;
  ctx.fillStyle = P.uiPanel;
  rr(ctx, 180, y, 920, 104, 12);
  ctx.fill();
  ctx.strokeStyle = P.uiBorder;
  ctx.lineWidth = 1.5;
  rr(ctx, 180, y, 920, 104, 12);
  ctx.stroke();
  ctx.fillStyle = '#ffd97a';
  ctx.font = '700 14px Georgia, serif';
  ctx.fillText(state.dialogue.speaker, 204, y + 28);
  ctx.fillStyle = P.uiText;
  ctx.font = 'italic 17px Georgia, serif';
  wrapText(ctx, state.dialogue.text, 204, y + 56, 872, 22);
}

function wrapText(ctx, text, x, y, maxW, lh) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, yy);
      line = w;
      yy += lh;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, yy);
}

function drawHotspotHint(ctx, hovered, state) {
  if (!hovered) return;
  const hs = HOTSPOTS[hovered];
  if (!hs) return;
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 233, 168, 0.9)';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 4]);
  rr(ctx, hs.x - 6, hs.y - 6, hs.w + 12, hs.h + 12, 10);
  ctx.stroke();
  ctx.restore();
  ctx.fillStyle = 'rgba(12, 16, 40, 0.85)';
  const label = state.selected ? `Use ${ITEMS[state.selected].name} on ${hs.label}` : hs.label;
  ctx.font = '600 14px Georgia, serif';
  const w = ctx.measureText(label).width + 18;
  rr(ctx, hs.x + hs.w / 2 - w / 2, hs.y - 34, w, 26, 6);
  ctx.fill();
  ctx.fillStyle = P.uiText;
  ctx.textAlign = 'center';
  ctx.fillText(label, hs.x + hs.w / 2, hs.y - 16);
  ctx.textAlign = 'left';
}

function drawTitle(ctx, state) {
  if (state.time > 6 || state.won) return;
  ctx.fillStyle = 'rgba(11, 16, 38, 0.55)';
  ctx.fillRect(0, 0, VIEW.width, 800);
  ctx.fillStyle = '#ffe9a8';
  ctx.font = '700 44px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('The Last Light of Tanjung Senja', 640, 300);
  ctx.font = 'italic 20px Georgia, serif';
  ctx.fillStyle = '#d8c9a3';
  ctx.fillText('A point & click tale — relight the Great Lamp before dawn.', 640, 344);
  ctx.font = '16px Georgia, serif';
  ctx.fillText('Click anywhere to walk. Click the glowing things to look, talk and use.', 640, 392);
  ctx.fillText('Click to begin', 640, 440);
  ctx.textAlign = 'left';
}

function drawWin(ctx, state) {
  if (!state.won) return;
  ctx.fillStyle = 'rgba(11, 16, 38, 0.45)';
  ctx.fillRect(0, 0, VIEW.width, 800);
  ctx.fillStyle = '#ffe9a8';
  ctx.font = '700 40px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('The Light Is Back!', 640, 320);
  ctx.font = 'italic 20px Georgia, serif';
  ctx.fillStyle = '#f4ead2';
  ctx.fillText('The Great Lamp sweeps the sea again. The fishing boats turn for home,', 640, 364);
  ctx.fillText('and Kiko curls up in the warm light, purring. Dawn is safe.', 640, 392);
  ctx.font = '16px Georgia, serif';
  ctx.fillStyle = '#c9a86a';
  ctx.fillText('— The End —  Press R to play again', 640, 440);
  ctx.textAlign = 'left';
}

export function render(ctx, state, hovered) {
  const t = state.time;
  drawSky(ctx, state, t);
  drawSea(ctx, state, t);
  drawGround(ctx);
  drawLighthouse(ctx, state, t);
  drawCottage(ctx, state);
  drawShed(ctx);
  drawCrank(ctx, state);
  drawBell(ctx, state, t);
  drawKiko(ctx, t);
  drawMira(ctx, state, t);
  drawHotspotHint(ctx, hovered, state);
  drawDialogue(ctx, state);
  drawInventory(ctx, state, hovered);
  drawTitle(ctx, state);
  drawWin(ctx, state);
}

export { drawItemIcon };
