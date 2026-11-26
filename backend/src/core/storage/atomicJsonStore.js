import fs from 'node:fs/promises';
import path from 'node:path';

export async function readJsonArray(filePath) {
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    if (err.code === 'ENOENT') return [];
    throw err;
  }
}

export async function appendJsonAtomically(filePath, record) {
  const dir = path.dirname(filePath);
  await fs.mkdir(dir, { recursive: true });
  const items = await readJsonArray(filePath);
  items.push(record);
  const tempPath = `${filePath}.${Date.now()}.tmp`;
  await fs.writeFile(tempPath, JSON.stringify(items, null, 2), 'utf8');
  await fs.rename(tempPath, filePath);
  return record;
}
