import * as THREE from "three";
import { cloud, rnd, type Add } from "./sample";
import { box, globe, lathe, plan, scatter } from "./parts";
import type { ParticleSet, ShapeBuilder } from "./types";

const COIN_T = 0.17;

const reeded = (R: number, T: number) => {
  const g = new THREE.CylinderGeometry(R, R, T * 0.7, 160, 1, true);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const a = Math.atan2(p.getZ(i), p.getX(i));
    const k = Math.round(((a + Math.PI) / (Math.PI * 2)) * 160) % 2 ? 0.975 : 1;
    p.setXYZ(i, p.getX(i) * k, p.getY(i), p.getZ(i) * k);
  }
  return g;
};

function coin(add: Add, m: THREE.Matrix4, R: number, face: boolean) {
  const T = COIN_T * R;
  const h = T / 2;
  add(reeded(R, T).applyMatrix4(m), 25);
  add(lathe([[R * 0.985, h * 0.7], [R, h * 0.85], [R * 0.97, h], [R * 0.86, h], [R * 0.84, h * 0.62]], 96).applyMatrix4(m), 25);
  add(lathe([[R * 0.84, -h * 0.62], [R * 0.86, -h], [R * 0.97, -h], [R, -h * 0.85], [R * 0.985, -h * 0.7]], 96).applyMatrix4(m), 25);
  if (!face) return;
  add(new THREE.RingGeometry(R * 0.7, R * 0.84, 96, 1).rotateX(-Math.PI / 2).translate(0, h * 0.62, 0).applyMatrix4(m), 25);
  add(new THREE.TorusGeometry(R * 0.7, R * 0.018, 6, 96).rotateX(Math.PI / 2).translate(0, h * 0.62, 0).applyMatrix4(m), 50);
  for (const r of [0.56, 0.44, 0.32]) add(new THREE.TorusGeometry(R * r, R * 0.009, 5, 80).rotateX(Math.PI / 2).translate(0, h * 0.62, 0).applyMatrix4(m), 18);
  add(new THREE.CylinderGeometry(R * 0.18, R * 0.2, R * 0.05, 48, 1).translate(0, h * 0.62 + R * 0.025, 0).applyMatrix4(m), 22);
  for (let i = 0; i < 24; i++) add(new THREE.BoxGeometry(R * 0.1, R * 0.012, R * 0.008).translate(R * 0.25, h * 0.62, 0).rotateY((i * Math.PI) / 12).applyMatrix4(m), 3);
}

const at = (x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) =>
  new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, "YXZ")), new THREE.Vector3(1, 1, 1));

function buildCoins(add: Add) {
  const stacks: [number, number, number][] = [[-1.7, -0.6, 5], [0.3, -2.1, 9]];
  for (const [x, z, n] of stacks)
    for (let i = 0; i < n; i++) coin(add, at(x + Math.sin(i * 2.3) * 0.03, COIN_T * (i + 0.5), z + Math.cos(i * 1.7) * 0.03, 0, i * 0.4), 1, i === n - 1);
  coin(add, at(2.0, 1.48, 0.4, Math.PI / 2 - 0.3, -0.3), 1.5, true);
  coin(add, at(-1.2, COIN_T / 2, 1.7, 0, 0.6), 1, true);
}

const coins: ShapeBuilder = (count) => ({ ...cloud((add) => buildCoins((g, t) => add(g.rotateX(0.5), t)), count, 0.5), motion: "static" });

const exchange: ShapeBuilder = (N) =>
  plan(N, 16, (p) => {
    p.rect(0, 1.2, 5.6, 2.9, { h: 0.12, fill: 0.05 });
    p.rect(0, 1.3, 5.0, 2.5, { z: 0.12, h: 0.12 });
    p.rect(0, 1.5, 4.2, 1.9, { z: 0.24, h: 1.3, fill: 0.1 });
    p.rect(0, 1.5, 3.4, 1.2, { z: 1.54, h: 0.25, w: 0.7 });
    for (let i = 0; i < 8; i++) p.ring(-1.82 + i * 0.52, 0.32, 0.12, { z: 0.24, h: 1.3, w: 0.8 });
    p.line(-2.2, 0.32, 2.2, 0.32, { z: 1.62, w: 0.9 });
    p.ring(0, -2.0, 1.4, { dash: 0.3, w: 0.7 });
    p.ring(0, -2.0, 0.55, { h: 0.08, fill: 0.15, g: 0.37 });
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      p.line(Math.cos(a) * 0.75, -2.0 + Math.sin(a) * 0.75, Math.cos(a) * 1.25, -2.0 + Math.sin(a) * 1.25, { w: 0.5 });
    }
    for (const s of [-1, 1]) {
      const cx = s * 5.4;
      p.rect(cx, 0.2, 3.8, 6.0, { h: 0.18, w: 0.6 });
      for (let r = 0; r < 6; r++) {
        const y = 2.6 - r * 0.95;
        p.rect(cx, y, 2.9, 0.22, { h: 0.18, fill: 0.2 });
        for (let k = 0; k < 6; k++) p.rect(cx - 1.2 + k * 0.48, y + 0.16, 0.34, 0.03, { z: 0.18, h: 0.16, w: 0.7, g: (r * 6 + k + (s > 0 ? 3 : 0)) % 9 === 4 ? 0.11 + r * 0.07 + k * 0.03 + (s > 0 ? 0.5 : 0) : 0 });
      }
    }
    p.line(-7.6, -3.55, 7.6, -3.55, { w: 0.5 });
    p.line(-7.6, -3.3, 7.6, -3.3, { dash: 0.18, w: 0.8 });
  });

function buildTraderMan(add: Add) {
  // --- 0. QUANT MATH BLACKBOARD WALL (Behind Trader from ref-1.jpg photo) ---
  const bz = 3.0; // blackboard Z plane behind chair
  // Blackboard panel & wooden frame
  add(box(7.6, 4.4, 0.05, 0, 1.8, bz), 25);
  add(box(7.8, 0.12, 0.1, 0, 4.0, bz), 20);
  add(box(7.8, 0.12, 0.1, 0, -0.4, bz), 20);
  add(box(0.12, 4.4, 0.1, -3.8, 1.8, bz), 20);
  add(box(0.12, 4.4, 0.1, 3.8, 1.8, bz), 20);

  // Math Formula 1: dS_t = \mu S_t dt + \sigma S_t dW_t
  add(box(0.15, 0.4, 0.02, -2.8, 3.3, bz - 0.05), 30);
  add(box(0.2, 0.35, 0.02, -2.5, 3.3, bz - 0.05), 30);
  add(box(0.1, 0.18, 0.02, -2.35, 3.15, bz - 0.05), 25);
  add(box(0.25, 0.04, 0.02, -2.1, 3.35, bz - 0.05), 25);
  add(box(0.25, 0.04, 0.02, -2.1, 3.25, bz - 0.05), 25);
  add(box(0.18, 0.35, 0.02, -1.75, 3.3, bz - 0.05), 30);
  add(box(0.2, 0.35, 0.02, -1.45, 3.3, bz - 0.05), 30);
  add(box(0.1, 0.18, 0.02, -1.3, 3.15, bz - 0.05), 25);
  add(box(0.15, 0.4, 0.02, -1.05, 3.3, bz - 0.05), 30);
  add(box(0.2, 0.04, 0.02, -0.75, 3.3, bz - 0.05), 25);
  add(box(0.04, 0.2, 0.02, -0.75, 3.3, bz - 0.05), 25);
  add(new THREE.TorusGeometry(0.1, 0.02, 6, 16).translate(-0.45, 3.3, bz - 0.05), 25);
  add(box(0.2, 0.35, 0.02, -0.2, 3.3, bz - 0.05), 30);
  add(box(0.25, 0.35, 0.02, 0.15, 3.3, bz - 0.05), 30);

  // Math Formula 2: V = E[ e^{-rT} max(S_T - K, 0) ]
  add(box(0.25, 0.38, 0.02, -2.8, 2.5, bz - 0.05), 30);
  add(box(0.25, 0.04, 0.02, -2.4, 2.55, bz - 0.05), 25);
  add(box(0.25, 0.04, 0.02, -2.4, 2.45, bz - 0.05), 25);
  add(box(0.22, 0.38, 0.02, -2.0, 2.5, bz - 0.05), 30);
  add(box(0.04, 0.45, 0.02, -1.7, 2.5, bz - 0.05), 25);
  add(box(0.18, 0.3, 0.02, -1.4, 2.5, bz - 0.05), 25);
  add(box(0.15, 0.18, 0.02, -1.2, 2.68, bz - 0.05), 25);
  add(box(0.45, 0.28, 0.02, -0.75, 2.48, bz - 0.05), 30);
  add(box(0.04, 0.42, 0.02, -0.4, 2.5, bz - 0.05), 25);
  add(box(0.2, 0.35, 0.02, -0.15, 2.5, bz - 0.05), 25);
  add(box(0.18, 0.04, 0.02, 0.1, 2.5, bz - 0.05), 25);
  add(box(0.2, 0.35, 0.02, 0.35, 2.5, bz - 0.05), 25);
  add(box(0.04, 0.45, 0.02, 0.7, 2.5, bz - 0.05), 25);

  // Math Formula 3: \sum_{i=1}^n w_i x_i
  add(box(0.5, 0.05, 0.02, -2.6, 1.6, bz - 0.05), 30);
  add(new THREE.BoxGeometry(0.45, 0.05, 0.02).rotateZ(-0.7).translate(-2.7, 1.35, bz - 0.05), 30);
  add(new THREE.BoxGeometry(0.45, 0.05, 0.02).rotateZ(0.7).translate(-2.7, 1.1, bz - 0.05), 30);
  add(box(0.5, 0.05, 0.02, -2.6, 0.85, bz - 0.05), 30);
  add(box(0.22, 0.18, 0.02, -2.6, 0.65, bz - 0.05), 25);
  add(box(0.12, 0.15, 0.02, -2.6, 1.8, bz - 0.05), 25);
  add(box(0.4, 0.3, 0.02, -2.0, 1.2, bz - 0.05), 30);

  // Sharpe ratio graph (Right side of blackboard)
  add(box(0.03, 2.2, 0.02, 1.6, 1.8, bz - 0.05), 35);
  add(box(2.2, 0.03, 0.02, 2.7, 0.7, bz - 0.05), 35);
  add(new THREE.ConeGeometry(0.08, 0.2, 8).translate(1.6, 2.9, bz - 0.05), 20);
  add(new THREE.ConeGeometry(0.08, 0.2, 8).rotateZ(-Math.PI / 2).translate(3.8, 0.7, bz - 0.05), 20);
  const curvePts = [[1.6, 0.8], [1.9, 1.1], [2.3, 1.5], [2.8, 2.0], [3.4, 2.5], [3.7, 2.7]];
  for (let i = 0; i < curvePts.length - 1; i++) {
    const [x1, y1] = curvePts[i];
    const [x2, y2] = curvePts[i + 1];
    const len = Math.hypot(x2 - x1, y2 - y1);
    const ang = Math.atan2(y2 - y1, x2 - x1);
    add(new THREE.BoxGeometry(len, 0.04, 0.02).rotateZ(ang).translate((x1 + x2) / 2, (y1 + y2) / 2, bz - 0.05), 35);
  }
  add(box(0.8, 0.3, 0.02, 2.7, 0.3, bz - 0.05), 30);

  // --- 1. DESK & WORKSTATION ---
  add(box(7.5, 0.2, 3.8, 0, 0, 0), 20);
  for (const x of [-3.2, 3.2]) {
    add(box(0.25, 2.8, 0.25, x, -1.4, 0), 20);
    add(box(0.35, 0.15, 3.2, x, -2.8, 0), 20);
    add(box(0.35, 0.15, 3.2, x, -0.15, 0), 20);
  }
  add(box(6.2, 0.8, 0.08, 0, -0.7, -0.8), 25);
  add(box(0.9, 1.8, 1.6, 2.2, -1.9, 0.2), 25);

  // --- 2. MULTI-MONITOR SETUP (3 Trading Screens for XAUUSD) ---
  add(box(2.8, 1.7, 0.08, 0, 1.8, -0.8), 30);
  add(box(0.18, 0.9, 0.12, 0, 0.55, -0.8), 20);
  add(box(0.8, 0.06, 0.6, 0, 0.13, -0.8), 20);
  add(box(2.6, 0.08, 0.02, 0, 2.5, -0.74), 40);

  const candleXs = [-1.0, -0.7, -0.4, -0.1, 0.2, 0.5, 0.8, 1.1];
  const candleYs = [1.5, 1.8, 1.6, 2.1, 1.9, 2.3, 2.1, 2.4];
  for (let i = 0; i < candleXs.length; i++) {
    const x = candleXs[i];
    const y = candleYs[i];
    add(box(0.08, 0.4, 0.02, x, y, -0.74), 40);
    add(box(0.02, 0.6, 0.02, x, y, -0.74), 40);
  }
  for (let i = 0; i < candleXs.length - 1; i++) {
    const x1 = candleXs[i], y1 = candleYs[i] + 0.2;
    const x2 = candleXs[i + 1], y2 = candleYs[i + 1] + 0.2;
    const midX = (x1 + x2) / 2;
    const midY = (y1 + y2) / 2;
    const len = Math.hypot(x2 - x1, y2 - y1);
    const ang = Math.atan2(y2 - y1, x2 - x1);
    add(new THREE.BoxGeometry(len, 0.03, 0.02).rotateZ(ang).translate(midX, midY, -0.74), 50);
  }

  const leftM = new THREE.Matrix4().compose(
    new THREE.Vector3(-2.6, 1.8, -0.3),
    new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), 0.42),
    new THREE.Vector3(1, 1, 1)
  );
  add(box(2.6, 1.6, 0.08, 0, 0, 0).applyMatrix4(leftM), 30);
  add(box(0.18, 0.9, 0.12, 0, -1.25, 0).applyMatrix4(leftM), 20);
  add(box(0.8, 0.06, 0.6, 0, -1.67, 0).applyMatrix4(leftM), 20);
  for (let y = -0.4; y <= 0.4; y += 0.25) {
    add(box(2.4, 0.02, 0.02, 0, y, 0.05).applyMatrix4(leftM), 35);
  }

  const rightM = new THREE.Matrix4().compose(
    new THREE.Vector3(2.6, 1.8, -0.3),
    new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -0.42),
    new THREE.Vector3(1, 1, 1)
  );
  add(box(2.6, 1.6, 0.08, 0, 0, 0).applyMatrix4(rightM), 30);
  add(box(0.18, 0.9, 0.12, 0, -1.25, 0).applyMatrix4(rightM), 20);
  add(box(0.8, 0.06, 0.6, 0, -1.67, 0).applyMatrix4(rightM), 20);
  for (let r = 0; r < 5; r++) {
    add(box(2.2, 0.12, 0.02, 0, 0.5 - r * 0.24, 0.05).applyMatrix4(rightM), 35);
  }

  // --- 3. DESK ACCESSORIES ---
  add(box(1.3, 0.06, 0.45, -0.3, 0.13, 0.7), 25);
  add(box(0.8, 0.02, 0.6, 0.8, 0.11, 0.7), 20);
  add(box(0.22, 0.1, 0.35, 0.8, 0.16, 0.7), 25);
  add(new THREE.CylinderGeometry(0.16, 0.14, 0.4, 20).translate(1.6, 0.3, 0.8), 20);
  add(new THREE.CylinderGeometry(0.14, 0.14, 0.45, 16).translate(2.1, 0.32, 0.6), 20);

  // --- 4. TRADER MAN & EXECUTIVE CHAIR (matching photo ref-1.jpg) ---
  const chairZ = 2.0;
  for (let i = 0; i < 5; i++) {
    const ang = (i / 5) * Math.PI * 2;
    add(box(0.12, 0.1, 1.1, -0.4, -2.6, chairZ).rotateY(ang), 20);
    add(new THREE.SphereGeometry(0.1, 12, 12).translate(-0.4 + Math.sin(ang) * 1.1, -2.7, chairZ + Math.cos(ang) * 1.1), 15);
  }
  add(new THREE.CylinderGeometry(0.12, 0.15, 1.2, 16).translate(-0.4, -2.0, chairZ), 20);
  add(box(1.6, 0.22, 1.6, -0.4, -1.3, chairZ), 30);
  add(box(1.5, 2.2, 0.22, -0.4, -0.1, chairZ + 0.75).rotateX(-0.1), 35);
  add(box(1.0, 0.45, 0.25, -0.4, 1.1, chairZ + 0.85).rotateX(-0.1), 30);
  for (const s of [-1, 1]) {
    add(box(0.14, 0.4, 0.9, -0.4 + s * 0.85, -0.9, chairZ - 0.1), 20);
  }

  // Head and Face (user from ref-1.jpg)
  add(new THREE.SphereGeometry(0.46, 22, 22).translate(-0.4, 1.5, chairZ - 0.1), 35);
  add(new THREE.CylinderGeometry(0.18, 0.2, 0.38, 16).translate(-0.4, 1.08, chairZ - 0.1), 25);

  // Wavy/textured top hair (clustered curls) matching ref-1.jpg photo
  for (let hx = -0.3; hx <= 0.3; hx += 0.15) {
    for (let hz = -0.25; hz <= 0.15; hz += 0.15) {
      const topDist = Math.hypot(hx, hz);
      if (topDist < 0.38) {
        add(new THREE.SphereGeometry(0.14, 10, 10).translate(-0.4 + hx, 1.9 + Math.cos(hx * 3) * 0.05, chairZ - 0.1 + hz), 25);
      }
    }
  }

  // Suit Blazer & Crew-neck shirt (from ref-1.jpg)
  add(box(1.5, 1.4, 0.85, -0.4, 0.2, chairZ - 0.1), 40);
  add(box(0.18, 0.8, 0.12, -0.65, 0.45, chairZ - 0.45).rotateZ(0.2), 30);
  add(box(0.18, 0.8, 0.12, -0.15, 0.45, chairZ - 0.45).rotateZ(-0.2), 30);
  add(box(0.5, 0.7, 0.1, -0.4, 0.4, chairZ - 0.42), 25);
  add(box(0.6, 0.12, 0.4, -0.4, 0.92, chairZ - 0.25), 25);

  for (const s of [-1, 1]) {
    add(box(0.3, 0.8, 0.35, -0.4 + s * 0.72, 0.3, chairZ - 0.15).rotateX(0.4), 30);
  }
  add(new THREE.CylinderGeometry(0.13, 0.11, 1.2, 12).rotateX(Math.PI / 2 - 0.2).rotateY(0.15).translate(-0.6, 0.2, chairZ - 0.7), 30);
  add(box(0.25, 0.1, 0.25, -0.5, 0.18, 0.7), 25);
  add(new THREE.CylinderGeometry(0.13, 0.11, 1.2, 12).rotateX(Math.PI / 2 - 0.2).rotateY(-0.35).translate(0.0, 0.2, chairZ - 0.7), 30);
  add(box(0.25, 0.1, 0.25, 0.8, 0.18, 0.7), 25);

  for (const s of [-1, 1]) {
    add(box(0.4, 0.35, 1.2, -0.4 + s * 0.38, -1.2, chairZ - 0.6), 30);
    add(box(0.35, 1.3, 0.35, -0.4 + s * 0.38, -2.0, chairZ - 1.1), 30);
    add(box(0.38, 0.2, 0.6, -0.4 + s * 0.38, -2.7, chairZ - 1.25), 25);
  }
}

const traderMan: ShapeBuilder = (count) => ({
  ...cloud((add) => buildTraderMan((g, thr) => add(g.rotateX(-0.15).rotateY(0.45), thr)), count, 0.4),
  motion: "static",
});

const ledger: ShapeBuilder = (count) =>
  scatter(count, "flow", (v) => {
    if (rnd() < 0.04) {
      v.set((rnd() - 0.5) * 2, -0.3 + rnd() * 0.9, rnd() * 2 - 1);
      return;
    }
    const k = Math.floor(rnd() * 10);
    const col = k % 5;
    const row = Math.floor(k / 5);
    const z = rnd() * 2 - 1;
    const u = (z + 1) * Math.PI;
    const ph = col * 1.3 + row * 2.1;
    const w = 0.13;
    const s = rnd() < 0.4 ? (rnd() < 0.5 ? -w / 2 : w / 2) : (rnd() - 0.5) * w;
    const tw = u + ph;
    v.set(-0.72 + col * 0.36 + Math.cos(tw) * s, -0.12 + row * 0.34 + 0.05 * Math.sin(u * 2 + ph) + Math.sin(tw) * s * 0.6, z);
  });

export const finance: ParticleSet = {
  id: "finance",
  label: "Finance",
  industries: ["finance", "fintech", "banking", "investment", "insurance", "accounting", "crypto", "payments", "treasury"],
  hero: coins,
  overview: exchange,
  scan: traderMan,
  ambient: ledger,
  close: globe(0),
  scanBox: true,
};
