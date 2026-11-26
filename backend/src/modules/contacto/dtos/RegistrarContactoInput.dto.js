import { contactoSchema, sanitizeText } from '@ramon-lapunta/shared';

export function parseRegistrarContactoInput(body) {
  if (!body || typeof body !== 'object') {
    throw new Error('Solicitud inválida.');
  }
  const normalized = {
    fullName: typeof body.fullName === 'string' ? sanitizeText(body.fullName) : '',
    email: typeof body.email === 'string' ? sanitizeText(body.email).toLowerCase() : '',
    phone: typeof body.phone === 'string' ? sanitizeText(body.phone) : '',
    acceptTerms: body.acceptTerms === true,
    acceptPrivacy: body.acceptPrivacy === true,
    website: typeof body.website === 'string' ? body.website : ''
  };
  return contactoSchema.parse(normalized);
}
