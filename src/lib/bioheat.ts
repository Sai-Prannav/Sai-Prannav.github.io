// Transient Pennes bioheat equation for a heated spherical tumor in normal tissue (1-D, explicit finite differences).
// Properties, 50 mm domain and 37 °C start/boundary follow the TFEC 2027 paper; the coarser grid is for the browser.
export interface Case { radiusMm: number; perfusion: number; heatKw: number; k?: number }
const N = 101, L = 0.05, DT = 0.1, DR = L / (N - 1), T0 = 37;

/** Center temperature every 5 s (index 0 = start) and the final radial profile. */
export function solve({ radiusMm, perfusion, heatKw, k = 0.55 }: Case, seconds = 300) {
  const cond: number[] = [], sink: number[] = [], heat: number[] = [], cap: number[] = [];
  for (let i = 0; i < N; i++) {
    const tumor = i * DR <= radiusMm / 1000 + 1e-9;
    cond.push(tumor ? k : 0.5);
    sink.push((tumor ? perfusion : 0.003) * 1060 * 3770);
    heat.push(500 + (tumor ? heatKw * 1000 : 0));
    cap.push(tumor ? 1050 * 3800 : 1000 * 3600);
  }
  let T = new Array<number>(N).fill(T0);
  const center = [T0];
  for (let s = 1; s <= Math.round(seconds / DT); s++) {
    const next = T.slice();
    next[0] = T[0] + (DT / cap[0]) * ((6 * cond[0] * (T[1] - T[0])) / DR ** 2 + sink[0] * (T0 - T[0]) + heat[0]);
    for (let i = 1; i < N - 1; i++) {
      const r = i * DR, a = (r + DR / 2) ** 2 * (cond[i] + cond[i + 1]) / 2, b = (r - DR / 2) ** 2 * (cond[i] + cond[i - 1]) / 2;
      next[i] = T[i] + (DT / cap[i]) * ((a * (T[i + 1] - T[i]) - b * (T[i] - T[i - 1])) / (r * DR) ** 2 + sink[i] * (T0 - T[i]) + heat[i]);
    }
    T = next;
    if (s % 50 === 0) center.push(T[0]);
  }
  return { center, profile: T };
}
