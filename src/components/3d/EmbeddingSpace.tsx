'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { HERO } from '@/lib/content';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const K = 5;

function mulberry32(seed: number) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function EmbeddingSpace() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const rqRef = useRef<HTMLParagraphElement>(null);
  const labelElsRef = useRef<(HTMLDivElement | null)[]>([]);
  const labelDotsRef = useRef<(HTMLElement | null)[]>([]);
  const labelTextRef = useRef<(HTMLSpanElement | null)[]>([]);
  const manualRef = useRef(-1);
  const holdRef = useRef(0);

  const [no3d, setNo3d] = useState(false);
  const [activeCluster, setActiveCluster] = useState<number>(-1);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setNo3d(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    const canvas = renderer.domElement;
    wrap.insertBefore(canvas, wrap.firstChild);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
    camera.position.set(0, 0, 7);
    camera.lookAt(0, 0, 0);

    const group = new THREE.Group();
    group.scale.setScalar(0.9);
    group.rotation.x = 0.18;
    scene.add(group);

    const rand = mulberry32(42);
    const gauss = () => (rand() + rand() + rand() - 1.5) / 1.5;

    const clusters = HERO.stage.clusters.map((c, ci) => {
      const angle = (ci / HERO.stage.clusters.length) * Math.PI * 2 + 0.4;
      return {
        ...c,
        ctr: new THREE.Vector3(
          Math.cos(angle) * 1.45,
          ci % 2 ? 0.6 : -0.5,
          Math.sin(angle) * 1.45
        ),
        col: new THREE.Color(c.hex),
      };
    });

    interface PointData {
      p: THREE.Vector3;
      ci: number;
      name: string | null;
      size: number;
      h: number;
      t: number;
    }

    const pts: PointData[] = [];
    clusters.forEach((c, ci) => {
      for (let j = 0; j < c.tags.length + 14; j++) {
        const named = j < c.tags.length;
        const p = new THREE.Vector3(gauss(), gauss() * 0.9, gauss())
          .multiplyScalar(named ? 0.8 : 0.95)
          .add(c.ctr);
        pts.push({
          p,
          ci,
          name: named ? c.tags[j] : null,
          size: named ? 0.07 : 0.04,
          h: 0,
          t: 0,
        });
      }
    });

    const N = pts.length;
    const sphereGeo = new THREE.SphereGeometry(1, 10, 8);
    const sphereMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const inst = new THREE.InstancedMesh(sphereGeo, sphereMat, N);
    inst.frustumCulled = false;
    group.add(inst);

    const dummy = new THREE.Object3D();
    const tmpC = new THREE.Color();
    for (let i = 0; i < N; i++) {
      inst.setColorAt(i, clusters[pts[i].ci].col);
    }

    const ev: number[] = [];
    const seen: Record<string, boolean> = {};
    pts.forEach((a, i) => {
      const best: [number, number][] = [];
      pts.forEach((b, j) => {
        if (i !== j && a.ci === b.ci) {
          best.push([a.p.distanceToSquared(b.p), j]);
        }
      });
      best.sort((m, n) => m[0] - n[0]);
      best.slice(0, 2).forEach((b) => {
        const key = `${Math.min(i, b[1])}-${Math.max(i, b[1])}`;
        if (seen[key]) return;
        seen[key] = true;
        const qPt = pts[b[1]].p;
        ev.push(a.p.x, a.p.y, a.p.z, qPt.x, qPt.y, qPt.z);
      });
    });

    const eg = new THREE.BufferGeometry();
    eg.setAttribute('position', new THREE.Float32BufferAttribute(ev, 3));
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0xecebe5,
      transparent: true,
      opacity: 0.1,
    });
    group.add(new THREE.LineSegments(eg, edgeMat));

    const lpos = new Float32Array(K * 6);
    const lg = new THREE.BufferGeometry();
    lg.setAttribute('position', new THREE.BufferAttribute(lpos, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xecebe5,
      transparent: true,
      opacity: 0.7,
    });
    const lines = new THREE.LineSegments(lg, lineMat);
    lines.frustumCulled = false;
    scene.add(lines);

    const qm = new THREE.Group();
    const ringGeo = new THREE.RingGeometry(0.13, 0.15, 40);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xecebe5,
      side: THREE.DoubleSide,
    });
    const centerGeo = new THREE.SphereGeometry(0.035, 12, 8);
    const centerMat = new THREE.MeshBasicMaterial({ color: 0xecebe5 });
    qm.add(new THREE.Mesh(ringGeo, ringMat));
    qm.add(new THREE.Mesh(centerGeo, centerMat));
    scene.add(qm);

    let w = 1;
    let h = 1;
    const ptr = { on: false, nx: 0, ny: 0 };
    const q = new THREE.Vector3();
    const target = new THREE.Vector3();
    const v = new THREE.Vector3();
    const wp = pts.map(() => new THREE.Vector3());
    const idx = pts.map((_, i) => i);
    const dist = new Array<number>(N);
    let dragging = false;
    let lx = 0;
    let ly = 0;
    let vel = 0;
    let tiltX = 0;
    let frameN = 0;
    let lastWin = -1;
    const labelNames = new Array<string>(K).fill('');

    const onWrapPointerMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      ptr.nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      ptr.ny = -(((e.clientY - r.top) / r.height) * 2 - 1);
      ptr.on = true;
      manualRef.current = -1;
    };

    const onWrapPointerLeave = () => {
      ptr.on = false;
    };

    const onCanvasPointerDown = (e: PointerEvent) => {
      dragging = true;
      lx = e.clientX;
      ly = e.clientY;
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if capture is unsupported
      }
    };

    const onCanvasPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lx;
      const dy = e.clientY - ly;
      lx = e.clientX;
      ly = e.clientY;
      group.rotation.y += dx * 0.01;
      tiltX = Math.max(-0.6, Math.min(0.6, tiltX + dy * 0.006));
      vel = dx * 0.003;
    };

    const stopDrag = () => {
      dragging = false;
    };

    wrap.addEventListener('pointermove', onWrapPointerMove);
    wrap.addEventListener('pointerleave', onWrapPointerLeave);
    canvas.addEventListener('pointerdown', onCanvasPointerDown);
    canvas.addEventListener('pointermove', onCanvasPointerMove);
    canvas.addEventListener('pointerup', stopDrag);
    canvas.addEventListener('pointercancel', stopDrag);

    const resize = () => {
      w = wrap.clientWidth;
      h = wrap.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
    };

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(resize);
      ro.observe(wrap);
    } else {
      window.addEventListener('resize', resize);
    }
    resize();

    const pickTarget = (now: number) => {
      if (manualRef.current >= 0 && now < holdRef.current) {
        target.copy(clusters[manualRef.current].ctr).applyMatrix4(group.matrixWorld);
        return;
      }
      if (ptr.on) {
        v.set(ptr.nx, ptr.ny, 0.5).unproject(camera).sub(camera.position).normalize();
        const t = -camera.position.z / v.z;
        target.copy(camera.position).addScaledVector(v, t);
        return;
      }
      const ci = reducedMotion
        ? 2
        : Math.floor(now / 3200) % clusters.length;
      target.copy(clusters[ci].ctr).applyMatrix4(group.matrixWorld);
    };

    const auto = reducedMotion ? 0 : 0.0035;
    let visible = true;
    let rafId = 0;
    let disposed = false;

    const frame = (now: number) => {
      if (disposed || !visible || document.hidden) {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(frame);

      frameN++;
      group.rotation.y += auto + vel;
      vel *= 0.95;
      tiltX *= 0.985;
      group.rotation.x += (0.18 + tiltX - group.rotation.x) * 0.05;
      group.updateMatrixWorld(true);

      pickTarget(now);
      q.lerp(target, 0.12);
      qm.position.copy(q);
      qm.scale.setScalar(1 + (reducedMotion ? 0 : 0.12 * Math.sin(now * 0.006)));

      for (let i = 0; i < N; i++) {
        wp[i].copy(pts[i].p).applyMatrix4(group.matrixWorld);
        dist[i] = wp[i].distanceToSquared(q);
        pts[i].t = 0;
      }
      idx.sort((a, b) => dist[a] - dist[b]);

      for (let r = 0; r < K; r++) {
        const pi = idx[r];
        pts[pi].t = 1;
        lpos[r * 6] = q.x;
        lpos[r * 6 + 1] = q.y;
        lpos[r * 6 + 2] = q.z;
        lpos[r * 6 + 3] = wp[pi].x;
        lpos[r * 6 + 4] = wp[pi].y;
        lpos[r * 6 + 5] = wp[pi].z;
      }
      (lg.attributes.position as THREE.BufferAttribute).needsUpdate = true;

      for (let j = 0; j < N; j++) {
        const pt = pts[j];
        pt.h += (pt.t - pt.h) * 0.18;
        dummy.position.copy(pt.p);
        dummy.scale.setScalar(pt.size * (1 + pt.h * 0.9));
        dummy.updateMatrix();
        inst.setMatrixAt(j, dummy.matrix);
        const base = pt.name ? 0.62 : 0.3;
        const f = base + (1 - base) * pt.h;
        tmpC.copy(clusters[pt.ci].col).multiplyScalar(f);
        inst.setColorAt(j, tmpC);
      }
      inst.instanceMatrix.needsUpdate = true;
      if (inst.instanceColor) inst.instanceColor.needsUpdate = true;

      for (let k = 0; k < K; k++) {
        const pt = pts[idx[k]];
        const el = labelElsRef.current[k];
        const dot = labelDotsRef.current[k];
        const tx = labelTextRef.current[k];
        if (!el || !dot || !tx) continue;

        if (pt.name) {
          v.copy(wp[idx[k]]).project(camera);
          const sx = Math.min((v.x * 0.5 + 0.5) * w + 10, w - 110);
          const sy = (-v.y * 0.5 + 0.5) * h - 10;
          el.style.transform = `translate(${Math.max(8, sx).toFixed(1)}px,${sy.toFixed(1)}px)`;
          if (labelNames[k] !== pt.name) {
            labelNames[k] = pt.name;
            tx.textContent = pt.name;
            dot.style.setProperty('--c', `#${clusters[pt.ci].col.getHexString()}`);
          }
          el.style.opacity = '1';
        } else {
          el.style.opacity = '0';
        }
      }

      if (frameN % 8 === 0) {
        const votes = [0, 0, 0, 0, 0];
        const names: string[] = [];
        for (let m = 0; m < K; m++) {
          const pt = pts[idx[m]];
          votes[pt.ci]++;
          if (pt.name) names.push(pt.name);
        }
        let win = 0;
        for (let c2 = 1; c2 < votes.length; c2++) {
          if (votes[c2] > votes[win]) win = c2;
        }
        const sim = Math.max(
          0,
          Math.min(0.99, 1 - Math.sqrt(dist[idx[0]]) / 1.6)
        ).toFixed(2);
        const rq = rqRef.current;
        if (rq) {
          rq.textContent = '';
          const b = document.createElement('b');
          b.textContent = `nearest: ${clusters[win].name}`;
          rq.appendChild(b);
          rq.appendChild(
            document.createTextNode(
              ` · similarity ${sim}${names.length ? ` · ${names.join(', ')}` : ''}`
            )
          );
        }
        if (win !== lastWin) {
          lastWin = win;
          setActiveCluster(win);
        }
      }

      renderer.render(scene, camera);
    };

    const startLoop = () => {
      if (!disposed && visible && !document.hidden && rafId === 0) {
        rafId = requestAnimationFrame(frame);
      }
    };

    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
      if (visible) startLoop();
    });
    io.observe(wrap);

    const onVisibility = () => {
      if (!document.hidden) startLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);

    startLoop();

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', resize);
      wrap.removeEventListener('pointermove', onWrapPointerMove);
      wrap.removeEventListener('pointerleave', onWrapPointerLeave);
      canvas.removeEventListener('pointerdown', onCanvasPointerDown);
      canvas.removeEventListener('pointermove', onCanvasPointerMove);
      canvas.removeEventListener('pointerup', stopDrag);
      canvas.removeEventListener('pointercancel', stopDrag);
      sphereGeo.dispose();
      sphereMat.dispose();
      eg.dispose();
      edgeMat.dispose();
      lg.dispose();
      lineMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      centerGeo.dispose();
      centerMat.dispose();
      renderer.dispose();
      if (canvas.parentNode === wrap) {
        wrap.removeChild(canvas);
      }
    };
  }, [reducedMotion]);

  return (
    <div
      ref={wrapRef}
      className={`stage glass${no3d ? ' no3d' : ''}`}
      id="stage"
      data-cursor={HERO.stage.cursorLabel}
    >
      <div className="hud tl">
        {HERO.stage.hudLine1}
        <br />
        <b>{HERO.stage.hudLine2}</b>
        <br />
        {HERO.stage.hudLine3}
      </div>

      {Array.from({ length: K }).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            labelElsRef.current[i] = el;
          }}
          className="vt"
          aria-hidden="true"
        >
          <i
            ref={(el) => {
              labelDotsRef.current[i] = el;
            }}
          />
          <span
            ref={(el) => {
              labelTextRef.current[i] = el;
            }}
          />
        </div>
      ))}

      <div className="sbar">
        <p className="rq" ref={rqRef}>
          <b>nearest: …</b>
        </p>
        <div
          className="chips"
          onPointerMove={(e) => e.stopPropagation()}
        >
          {HERO.stage.clusters.map((c, i) => {
            const hexStr = `#${c.hex.toString(16).padStart(6, '0')}`;
            return (
              <button
                key={c.chip}
                type="button"
                className={`cc${activeCluster === i ? ' on' : ''}`}
                style={{ '--c': hexStr } as React.CSSProperties}
                onClick={() => {
                  manualRef.current = i;
                  holdRef.current = performance.now() + 8000;
                }}
              >
                <i />
                <span>{c.chip}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
