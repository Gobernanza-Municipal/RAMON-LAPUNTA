import * as THREE from 'three';

function canvasTex(w, h, draw, repeat = null) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  if (repeat) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat[0], repeat[1]);
  }
  return tex;
}

export function makeAsphaltTex() {
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#1e293b';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1400; i += 1) {
      const v = 26 + ((i * 37) % 26);
      g.fillStyle = `rgb(${v},${v + 6},${v + 14})`;
      g.fillRect((i * 53) % w, (i * 97) % h, 2, 2);
    }
  }, [6, 1]);
}

export function makeConcreteTex() {
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#e2e8f0';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(71,85,105,0.22)';
    g.lineWidth = 2;
    for (let y = 0; y < h; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    for (let x = 0; x < w; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  }, [3, 2]);
}

export function makeWaterTex() {
  return canvasTex(256, 256, (g, w, h) => {
    const grd = g.createLinearGradient(0, 0, 0, h);
    grd.addColorStop(0, '#0369a1');
    grd.addColorStop(0.5, '#0ea5e9');
    grd.addColorStop(1, '#0284c7');
    g.fillStyle = grd;
    g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(224,242,254,0.52)';
    g.lineWidth = 3;
    for (let i = 0; i < 24; i += 1) {
      const y = (i * 19) % h;
      const x = (i * 47) % w;
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x + 28, y - 5, x + 56, y);
      g.stroke();
    }
  }, [3, 3]);
}

export function makeRadialTex(inner, outer) {
  return canvasTex(128, 128, (g, w, h) => {
    const grd = g.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w / 2);
    grd.addColorStop(0, inner);
    grd.addColorStop(1, outer);
    g.fillStyle = grd;
    g.fillRect(0, 0, w, h);
  });
}

export function makeSignTex(title, subtitle, bg = '#04213C', accent = '#F5B800') {
  return canvasTex(512, 128, (g) => {
    g.fillStyle = bg;
    g.fillRect(0, 0, 512, 128);
    g.strokeStyle = accent;
    g.lineWidth = 8;
    g.strokeRect(8, 8, 496, 112);
    g.fillStyle = '#ffffff';
    g.font = 'bold 34px "Plus Jakarta Sans", sans-serif';
    g.textAlign = 'center';
    g.fillText(title, 256, 62);
    g.fillStyle = accent;
    g.font = 'bold 21px "Plus Jakarta Sans", sans-serif';
    g.fillText(subtitle, 256, 98);
  });
}

export function createCoastalSkyEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const g = c.getContext('2d');
  const sky = g.createLinearGradient(0, 0, 0, 256);
  sky.addColorStop(0.0, '#0369a1');
  sky.addColorStop(0.35, '#38bdf8');
  sky.addColorStop(0.5, '#e0f2fe');
  sky.addColorStop(0.65, '#0c4a6e');
  sky.addColorStop(1.0, '#04213C');
  g.fillStyle = sky;
  g.fillRect(0, 0, 512, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  envScene.add(new THREE.Mesh(new THREE.SphereGeometry(40, 20, 14), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide })));
  const rt = pmrem.fromScene(envScene, 0.035);
  pmrem.dispose();
  tex.dispose();
  return rt.texture;
}
