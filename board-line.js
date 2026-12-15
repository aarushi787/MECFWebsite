/**
 * Board line: a short conveyor carrying one circuit board past three rigs set
 * back from it — a scan hood (CAE simulation), a bench scope (signal
 * diagnostics) and a chamber ridged with foam cones (EMC testing). The
 * pointer's x picks the nearest rig; the board glides to park under it on a
 * 700ms ease, and that rig's one distinguishing part — the hood's rim, the
 * scope's trace, the chamber's centre cone — takes the bright stroke. Each
 * rig also keeps a small floor light that rises and dims outward from the
 * pick, staggered by its distance in the line. At rest the board sits at the
 * middle rig, scope lit. The slider is that stagger, in ms.
 *
 * The pattern: one of many, adapted — a single item (the board) travels to
 * the chosen station instead of many items reacting in place. Tweens, a
 * stagger by distance, identity carried by geometry, a hit test on the
 * ground plane (which never moves).
 */
const {
  Cam, circ, disposer, facing, fit, flatDot, hull, mk, open, place, pointer,
  prism, proj, put, ringAt, rings, rrect, run, solid, tdone, tset, tval,
  tween, register, reflect, unproj,
} = HL;

const SX = [0, 70, 140], SY = -15, NAMES = ["sim", "probe", "chamber"];
const RX0 = -26, RX1 = 166, RY0 = 12, RY1 = 29, RB = -3;
const MID01 = (SX[0] + SX[1]) / 2, MID12 = (SX[1] + SX[2]) / 2;
const BY = (RY0 + RY1) / 2, BW = 17, BD = 8, BH = 7, DOTY = 14, LIFT = 8;

const poly = (pts) => "M" + pts.map((p) => p[0].toFixed(2) + " " + p[1].toFixed(2)).join("L") + "Z";
const circAt = (R, cx, cy, n = 28) => circ(R, n).map((q) => ({ u: q.u + cx, v: q.v + cy, nu: q.nu, nv: q.nv }));

/** A rounded box, straight up from z0 to z1. */
function box(parent, P, front, x0, y0, x1, y1, r, b, z0, z1) {
  const [ring, inner] = rings(x0, y0, x1, y1, r, b);
  const el = solid(parent);
  put(el, prism(P, front, ring, inner, z0, z1));
  return el;
}

/** A drum: a circular ring extruded from z0 to z1 — the scan hood, the knob. */
function drum(parent, P, front, cx, cy, R, b, z0, z1) {
  const ring = circAt(R, cx, cy), inner = circAt(Math.max(0.3, R - b), cx, cy);
  const el = solid(parent);
  put(el, prism(P, front, ring, inner, z0, z1));
  return el;
}

/** A foam cone: a wide rounded foot tapering to a near-point tip. */
function cone(parent, P, front, cx, cy, r0, r1, b, z0, z1) {
  const foot = rrect(cx - r0, cy - r0, cx + r0, cy + r0, r0 * 0.7, 8);
  const top = rrect(cx - r1, cy - r1, cx + r1, cy + r1, r1 * 0.7, 8);
  const inner = rrect(cx - r1 + b, cy - r1 + b, cx + r1 - b, cy + r1 - b, Math.max(0.1, r1 * 0.7 - b), 8);
  const el = solid(parent);
  el.sil.setAttribute("d", poly(hull(ringAt(P, foot, z0).concat(ringAt(P, top, z1)))));
  el.cr.setAttribute("d", open(ringAt(P, run(inner, front), z1)));
  return el;
}

/** An open zigzag trace, on the vertical plane at y = yf. */
function trace(parent, P, cx, yf, z, pts) {
  return mk("path", { class: "nf lo", d: open(pts.map(([dx, dz]) => P(cx + dx, yf, z + dz))) }, parent);
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;

  const C = Cam(45, 0.5, 1.95);
  fit(C, [
    [RX0 - 4, SY - 11, RB], [RX1 + 4, RY1 + 4, RB], [RX1 + 4, SY - 11, 0], [RX0 - 4, RY1 + 4, 0],
    [SX[0], SY, 17], [SX[2], SY, 19], [SX[1], BY, BH + 3],
  ], 200, 166);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);

  // three rigs, far to near within their own row, left to right
  // sim: a stepped scanning turret, squat and wide, standing on the ground
  box(g, P, front, SX[0] - 9, SY - 9, SX[0] + 9, SY + 9, 3, 0.9, 0, 9);
  const sim = drum(g, P, front, SX[0], SY, 6, 1.2, 9, 15);

  // probe: a low bench case with a zigzag trace on its front face and a dial
  box(g, P, front, SX[1] - 10, SY - 6, SX[1] + 10, SY + 6, 2, 0.8, 0, 11);
  const scopeTrace = trace(g, P, SX[1], SY + 6, 5, [[-7, 0], [-3.5, 3.4], [0, -3.4], [3.5, 3.4], [7, 0]]);

  // chamber: a low wide case ridged with a tight row of foam cones
  box(g, P, front, SX[2] - 13, SY - 7, SX[2] + 13, SY + 7, 2.4, 0.9, 0, 10);
  cone(g, P, front, SX[2] - 8.4, SY, 2.1, 0.5, 0.15, 10, 14);
  cone(g, P, front, SX[2] - 4.2, SY, 2.1, 0.5, 0.15, 10, 14);
  const coneM = cone(g, P, front, SX[2], SY, 2.1, 0.5, 0.15, 10, 15);
  cone(g, P, front, SX[2] + 4.2, SY, 2.1, 0.5, 0.15, 10, 14);
  cone(g, P, front, SX[2] + 8.4, SY, 2.1, 0.5, 0.15, 10, 14);

  const rigHi = [sim.sil, scopeTrace, coneM.sil];

  // three floor lights, one per rig, staggered outward from the pick
  const dots = SX.map((x) => ({ el: flatDot(g, C, 2.6, "dot off"), z: tween(0) }));

  // the rail, then the board riding its top
  const [rr, ri] = rings(RX0, RY0, RX1, RY1, 6, 2);
  reflect(svg, g, P, front, rr, RB, 10);
  put(solid(g), prism(P, front, rr, ri, RB, 0));

  const bx = tween(SX[1]);
  const board = solid(g), chipA = solid(g), chipB = solid(g);

  function drawBoard(now) {
    const x = tval(bx, now);
    put(board, prism(P, front, ...rings(x - BW, BY - BD, x + BW, BY + BD, 2, 0.8), 0, BH));
    put(chipA, prism(P, front, ...rings(x - 9, BY - 5, x - 2, BY + 1, 0.8, 0.3), BH, BH + 3));
    put(chipB, prism(P, front, ...rings(x + 3, BY - 1, x + 10, BY + 5, 0.8, 0.3), BH, BH + 2.4));
    dots.forEach((d, i) => place(d.el, P(SX[i], SY + DOTY, tval(d.z, now))));
  }

  const B = register(stage, (_dt, now) => {
    drawBoard(now);
    return !tdone(bx, now) || dots.some((d) => !tdone(d.z, now));
  });
  bag.add(B.unregister);

  let act = -1;
  function setActive(a, resting) {
    if (a !== act) {
      const now = performance.now();
      act = a;
      tset(bx, SX[a], now, 0);
      dots.forEach((d, i) => tset(d.z, i === a ? LIFT : 0, now, Math.abs(i - a) * stag));
      rigHi.forEach((el, i) => el.classList.toggle("hi", i === a));
      dots.forEach((d, i) => d.el.setAttribute("class", i === a ? "dot" : "dot off"));
      B.wake();
    }
    read.textContent = resting ? "rest" : NAMES[a];
  }
  setActive(1, true);

  bag.add(pointer(stage, {
    move: (p) => {
      const x = unproj(C, p[0], p[1], 0)[0];
      setActive(x < MID01 ? 0 : x < MID12 ? 1 : 2, false);
    },
    leave: () => setActive(1, true),
  }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { stag = v; },
    destroy: bag.dispose,
  };
}

hairline({
  name: "board-line",
  means: "A circuit board glides along a rail to the rig the pointer picks: sim hood, scope, or EMC chamber.",
  rules: [1, 2, 8, 9],
  range: [0, 40, 90],
  tour: [[80, 150], [200, 150], [320, 150], null],
  mount,
});
