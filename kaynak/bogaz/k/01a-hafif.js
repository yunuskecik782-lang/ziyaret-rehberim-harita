// ─────────────────────────────────────────────────────────────
//  HAFİF KARE: her karede yinelenen ama sonucu çoğu zaman değişmeyen işler
// ─────────────────────────────────────────────────────────────
// Pencere boyu. Tarayıcıya sormak, o ana kadar değişen bütün göstergelerin yerini yeniden hesaplatır; kare içinde onlarca kez sorulduğu için burada saklanır
let innerWidth = window.innerWidth, innerHeight = window.innerHeight;
function ekranBoyu() { innerWidth = window.innerWidth; innerHeight = window.innerHeight; }
for (const t of ['resize', 'orientationchange']) addEventListener(t, () => { ekranBoyu(); setTimeout(ekranBoyu, 100); });
// Sahnedeki yerler: yaklaşık 1.750 parçanın çoğu durur. Yalnız kendisi, üst grubu ya da ağaçtaki yeri değişen parça yeniden çarpılır
{ // Kod bir parçayı elle günceller, sonra eski yerine koyarsa bir sonraki kare onu yeniden hesaplasın diye damgalanır
  const P = THREE.Object3D.prototype, dunya = P.updateMatrixWorld, yerel = P.updateMatrix;
  P.updateMatrixWorld = function (z) { this._taze = true; dunya.call(this, z); }; P.updateMatrix = function () { this._taze = true; yerel.call(this); };
}
function yerlesim(o, ust, zorla) {
  const m = o.matrix, e = m.elements; let k = o._yer, d = zorla;
  if (!k) { k = o._yer = new Float64Array(17); d = true; } if (o._taze || o.matrixWorldNeedsUpdate || o._ust !== ust) d = true;
  if (o.matrixAutoUpdate) {
    const p = o.position, q = o.quaternion, s = o.scale;
    if (o._taze || !k[16] || k[0] !== p.x || k[1] !== p.y || k[2] !== p.z || k[3] !== q.x || k[4] !== q.y || k[5] !== q.z || k[6] !== q.w || k[7] !== s.x || k[8] !== s.y || k[9] !== s.z) { k[0] = p.x; k[1] = p.y; k[2] = p.z; k[3] = q.x; k[4] = q.y; k[5] = q.z; k[6] = q.w; k[7] = s.x; k[8] = s.y; k[9] = s.z; k[16] = 1; m.compose(p, q, s); d = true; }
  } else { k[16] = 0; for (let i = 0; i < 16; i++) if (k[i] !== e[i]) { k[i] = e[i]; d = true; } }
  if (d) { o._ust = ust; o._taze = o.matrixWorldNeedsUpdate = false; if (o.matrixWorldAutoUpdate) if (ust) o.matrixWorld.multiplyMatrices(ust.matrixWorld, m); else o.matrixWorld.copy(m); }
  for (let L = o.children, i = 0; i < L.length; i++) yerlesim(L[i], o, d);
}
