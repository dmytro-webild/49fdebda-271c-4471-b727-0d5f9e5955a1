import * as THREE from "three";
import { cloud, rnd, type Add } from "./sample";
import { box, globe, scatter } from "./parts";
import type { ParticleSet, ShapeBuilder } from "./types";

function buildTradingChart(add: Add) {
  // Pure 3D Candlesticks & Ascending Market Growth (NO border box frames or card outlines)
  const candles: [number, number, number, number][] = [
    [-3.5, -1.8, 0.6, 1.0],
    [-2.7, -1.4, 0.7, 1.1],
    [-1.9, -0.9, 0.8, 1.2],
    [-1.1, -0.4, 0.9, 1.4],
    [-0.3, 0.1, 1.0, 1.5],
    [0.5, 0.6, 1.1, 1.6],
    [1.3, 1.1, 1.2, 1.7],
    [2.1, 1.6, 1.3, 1.8],
    [2.9, 2.1, 1.4, 2.0],
    [3.7, 2.6, 1.5, 2.2],
  ];

  for (const [x, y, h, totalH] of candles) {
    // 3D Candlestick body
    add(box(0.4, h, 0.4, x, y, 0), 45);
    // 3D Candlestick wick
    add(box(0.06, totalH, 0.06, x, y, 0), 30);
  }

  // Ascending Trend Line connecting highs
  for (let i = 0; i < candles.length - 1; i++) {
    const [x1, y1, h1] = candles[i];
    const [x2, y2, h2] = candles[i + 1];
    const top1 = y1 + h1 / 2;
    const top2 = y2 + h2 / 2;
    const len = Math.hypot(x2 - x1, top2 - top1);
    const ang = Math.atan2(top2 - top1, x2 - x1);
    add(new THREE.BoxGeometry(len, 0.12, 0.12).rotateZ(ang).translate((x1 + x2) / 2, (top1 + top2) / 2, 0.2), 50);
  }

  // Floating 3D Gold Coins / Tokens along the trend
  for (let i = 0; i < 5; i++) {
    const cx = -3.0 + i * 1.6;
    const cy = -1.2 + i * 0.9;
    add(new THREE.TorusGeometry(0.35, 0.08, 12, 24).rotateY(0.5).translate(cx, cy + 0.6, 0.4), 40);
  }
}

const tradingChart: ShapeBuilder = (count) => ({
  ...cloud((add) => buildTradingChart((g, thr) => add(g.rotateY(0.25), thr)), count, 0.5),
  motion: "static",
});

function buildExchange(add: Add) {
  // Pure 3D Financial Growth Rings & Curve Nodes (NO card or frame outlines)
  for (let k = 0; k < 3; k++) {
    const r = 2.0 + k * 1.2;
    add(new THREE.TorusGeometry(r, 0.06, 12, 48).rotateX(0.4).rotateY(k * 0.5), 60);
  }

  const curvePts: [number, number, number][] = [
    [-4.0, -2.0, -0.5],
    [-2.5, -1.2, 0.2],
    [-1.0, -0.3, 0.6],
    [0.5, 0.7, 0.4],
    [2.0, 1.5, 0.8],
    [3.5, 2.3, 1.2],
  ];

  for (let i = 0; i < curvePts.length - 1; i++) {
    const [x1, y1, z1] = curvePts[i];
    const [x2, y2, z2] = curvePts[i + 1];
    const len = Math.hypot(x2 - x1, y2 - y1);
    const ang = Math.atan2(y2 - y1, x2 - x1);
    add(new THREE.BoxGeometry(len, 0.1, 0.1).rotateZ(ang).translate((x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2), 40);
    add(new THREE.SphereGeometry(0.25, 12, 12).translate(x1, y1, z1), 35);
  }
}

const exchange: ShapeBuilder = (count) => ({
  ...cloud((add) => buildExchange((g, thr) => add(g, thr)), count, 0.5),
  motion: "spin",
});

function buildPerformanceWindow(add: Add) {
  // Frameless 3D Candlestick Growth & Financial Performance Wave
  // Strictly NO outer card frame, NO window borders, NO rectangular outlines!
  const curvePts: [number, number, number][] = [
    [-3.6, -1.8, -0.4],
    [-2.7, -1.3, -0.1],
    [-1.8, -0.7, 0.2],
    [-0.9, -0.2, 0.4],
    [0.0, 0.4, 0.5],
    [0.9, 0.9, 0.6],
    [1.8, 1.4, 0.7],
    [2.7, 1.9, 0.8],
    [3.6, 2.4, 0.9],
  ];

  // 3D Ascending Candlesticks along the growth curve
  for (let i = 0; i < curvePts.length; i++) {
    const [x, y, z] = curvePts[i];
    // Candle body
    add(box(0.35, 0.8 + i * 0.12, 0.35, x, y, z), 40);
    // Candle wick
    add(box(0.06, 1.5 + i * 0.15, 0.06, x, y, z), 25);
  }

  // Smooth Ascending Growth Line
  for (let i = 0; i < curvePts.length - 1; i++) {
    const [x1, y1, z1] = curvePts[i];
    const [x2, y2, z2] = curvePts[i + 1];
    const len = Math.hypot(x2 - x1, y2 - y1);
    const ang = Math.atan2(y2 - y1, x2 - x1);
    add(new THREE.BoxGeometry(len, 0.12, 0.12).rotateZ(ang).translate((x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2 + 0.2), 45);
  }

  // Floating 3D Financial Tokens (Dollar torus rings)
  add(new THREE.TorusGeometry(0.4, 0.09, 12, 24).rotateY(0.4).translate(-2.8, 1.6, 0.5), 45);
  add(new THREE.TorusGeometry(0.4, 0.09, 12, 24).rotateY(-0.4).translate(2.8, 2.2, 0.8), 45);
}

const performanceWindow: ShapeBuilder = (count) => ({
  ...cloud((add) => buildPerformanceWindow((g, thr) => add(g.rotateY(0.3).rotateX(-0.1), thr)), count, 0.4),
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
  hero: tradingChart,
  overview: exchange,
  scan: performanceWindow,
  ambient: ledger,
  close: globe(0),
  scanBox: false,
};
