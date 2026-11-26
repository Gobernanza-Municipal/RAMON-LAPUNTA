export function sanitizeText(input) {
  if (typeof input !== 'string') return '';
  return input
    .replace(/[<>]/g, '')
    .replace(/javascript:/gi, '')
    .trim();
}

export function isValidPeruvianPhone(phone) {
  if (typeof phone !== 'string') return false;
  return /^9\d{8}$/.test(phone.replace(/\s+/g, ''));
}

export function maskSensitiveData(text) {
  if (typeof text !== 'string') return '';
  return text
    .replace(/\b(\d{2})\d{4}(\d{2})\b/g, '$1****$2')
    .replace(/\b(?:\d[ -]*?){13,16}\b/g, '[TARJETA PROTEGIDA]');
}

export function maskEmail(email) {
  if (typeof email !== 'string' || !email.includes('@')) return '***';
  const [local, domain] = email.split('@');
  const visible = local.slice(0, 2);
  return `${visible}***@${domain}`;
}
