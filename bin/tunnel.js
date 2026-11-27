import { spawn, exec, execSync } from 'node:child_process';
import http from 'node:http';
import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';
import dns from 'node:dns';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const API_PORT = 4000;
const WEB_PORT = 5173;
const BIN_DIR = path.join(ROOT_DIR, 'bin');
const CLOUDFLARED_BIN = path.join(BIN_DIR, 'cloudflared.exe');

function getLocalIp() {
  const ifaces = os.networkInterfaces();
  for (const name of Object.keys(ifaces)) {
    for (const net of ifaces[name] || []) {
      if (net.family === 'IPv4' && !net.internal) {
        return net.address;
      }
    }
  }
  return '127.0.0.1';
}

function isPortOpen(port) {
  return new Promise((resolve) => {
    const req = http.get(`http://127.0.0.1:${port}/`, () => resolve(true));
    req.on('error', () => resolve(false));
    req.setTimeout(1200, () => {
      try { req.destroy(); } catch {}
      resolve(false);
    });
  });
}

function checkDns(hostname) {
  return new Promise((resolve) => {
    dns.lookup(hostname, (err, address) => resolve(Boolean(!err && address)));
  });
}

async function waitForPort(port, maxAttempts = 30) {
  for (let i = 0; i < maxAttempts; i++) {
    if (await isPortOpen(port)) return true;
    await new Promise((r) => setTimeout(r, 350));
  }
  return false;
}

async function main() {
  try {
    execSync('taskkill /f /im cloudflared.exe 2>nul', { stdio: 'ignore', shell: true });
  } catch {}

  const childProcs = [];
  const apiRunning = await isPortOpen(API_PORT);
  const webRunning = await isPortOpen(WEB_PORT);

  if (apiRunning && webRunning) {
    console.log(`[1/3] ✓ Backend (:${API_PORT}) y Frontend (:${WEB_PORT}) detectados activos.`);
  } else {
    console.log('[1/3] Iniciando servidores locales en segundo plano...');
    if (!apiRunning) {
      const apiProc = spawn(process.execPath, ['src/server.js'], {
        cwd: path.join(ROOT_DIR, 'backend'),
        stdio: 'ignore',
        env: { ...process.env, PORT: String(API_PORT) }
      });
      childProcs.push(apiProc);
      await waitForPort(API_PORT, 25);
      console.log(`      ✓ Backend API listo en http://127.0.0.1:${API_PORT}`);
    }
    if (!webRunning) {
      const viteCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';
      const webProc = spawn(viteCmd, ['--workspace=frontend', 'run', 'dev', '--', '--host'], {
        cwd: ROOT_DIR,
        stdio: 'ignore',
        shell: true
      });
      childProcs.push(webProc);
      await waitForPort(WEB_PORT, 35);
      console.log(`      ✓ Frontend Web listo en http://127.0.0.1:${WEB_PORT}`);
    }
  }

  console.log('\n[2/3] Verificando componente Cloudflare Tunnel...');
  if (!fs.existsSync(BIN_DIR)) fs.mkdirSync(BIN_DIR, { recursive: true });
  if (!fs.existsSync(CLOUDFLARED_BIN)) {
    console.log('      Descargando cloudflared.exe...');
    execSync(
      `curl -L -o "${CLOUDFLARED_BIN}" https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe`,
      { stdio: 'inherit' }
    );
  }
  console.log('      ✓ Componente Cloudflare listo.');

  console.log(`\n[3/3] Conectando con Cloudflare Tunnel hacia http://127.0.0.1:${WEB_PORT}...\n`);
  const tunnel = spawn(
    CLOUDFLARED_BIN,
    ['tunnel', '--url', `http://127.0.0.1:${WEB_PORT}`, '--no-autoupdate'],
    { cwd: ROOT_DIR }
  );

  let urlDetected = false;
  let fullBuffer = '';
  const localIp = getLocalIp();

  async function handleUrl(publicUrl) {
    try {
      const clipProc = spawn('clip', { stdio: ['pipe', 'ignore', 'ignore'] });
      clipProc.stdin.write(publicUrl);
      clipProc.stdin.end();
    } catch {}

    const { hostname } = new URL(publicUrl);
    console.log('='.repeat(72));
    console.log('  🌐 ¡ENLACE TEMPORAL DE CLOUDFLARE GENERADO!');
    console.log('='.repeat(72));
    console.log('\n  🌍 ENLACE PÚBLICO (Para compartir por WhatsApp o abrir desde cualquier red):');
    console.log(`  👉  ${publicUrl}\n`);
    console.log('  📱 ENLACE LOCAL WI-FI (Para celulares en la misma red Wi-Fi):');
    console.log(`  👉  http://${localIp}:${WEB_PORT}\n`);
    console.log('  📋 ¡El enlace público ha sido copiado automáticamente al portapapeles!');
    console.log('='.repeat(72));

    console.log('\n  ⏳ Esperando propagación DNS de Cloudflare...');
    for (let i = 0; i < 8; i++) {
      await new Promise((r) => setTimeout(r, 1800));
      if (await checkDns(hostname)) break;
    }
    try {
      exec(`start "" "${publicUrl}"`);
    } catch {}

    console.log('\n  📌 Mantén esta ventana abierta mientras compartas el enlace (Ctrl+C para cerrar).\n');
  }

  function onData(data) {
    fullBuffer += data.toString();
    if (!urlDetected) {
      const match = fullBuffer.match(/https:\/\/[a-zA-Z0-9-]+\.trycloudflare\.com/);
      if (match) {
        urlDetected = true;
        handleUrl(match[0]);
      }
    }
  }

  tunnel.stdout.on('data', onData);
  tunnel.stderr.on('data', onData);

  const cleanup = () => {
    try { tunnel.kill(); } catch {}
    for (const p of childProcs) {
      try { p.kill(); } catch {}
    }
    process.exit(0);
  };

  process.on('SIGINT', cleanup);
  process.on('SIGTERM', cleanup);
}

main().catch((err) => {
  console.error('\n[!] Error al generar enlace temporal:', err.message);
  process.exit(1);
});
