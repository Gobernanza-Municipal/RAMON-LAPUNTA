import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  IMPACTO_CATEGORIAS,
  RECONOCIMIENTOS_LIST,
  GALERIA_PHOTOS,
  MEDIOS_ITEMS,
  impactoCardSchema,
  reconocimientoSchema,
  galeriaPhotoSchema,
  medioItemSchema,
  contactoSchema,
  calculateReadingTime,
  maskSensitiveData,
  isValidPeruvianPhone
} from '../packages/shared/src/index.js';

describe('Portal Ramón Garay León — Integridad SEO, Zod y Dominio', () => {
  it('certifica SEO, metadatos, canonical, Open Graph y favicon SVG en frontend/index.html', () => {
    const htmlPath = path.resolve(process.cwd(), 'frontend/index.html');
    const html = fs.readFileSync(htmlPath, 'utf8');

    expect(html).toMatch(/<title>[^<]{15,}<\/title>/i);
    expect(html).toMatch(/<meta\s+name="description"[\s\S]*?content="[^"]{21,}"/i);
    expect(html).toMatch(/<meta\s+name="viewport"/i);
    expect(html).toMatch(/<link\s+rel="canonical"/i);
    expect(html).toMatch(/property="og:title"/i);
    expect(html).toMatch(/name="twitter:card"/i);
    expect(html).toMatch(/rel="icon"\s+type="image\/svg\+xml"/i);
  });

  it('valida 100% de esquemas Zod y unicidad de slugs en Impacto, Reconocimientos, Galería y Medios', () => {
    const allCards = IMPACTO_CATEGORIAS.flatMap((c) => c.cards);
    expect(IMPACTO_CATEGORIAS.length).toBe(6);
    allCards.forEach((card) => expect(() => impactoCardSchema.parse(card)).not.toThrow());
    expect(new Set(allCards.map((c) => c.slug)).size).toBe(allCards.length);

    RECONOCIMIENTOS_LIST.forEach((r) => expect(() => reconocimientoSchema.parse(r)).not.toThrow());
    GALERIA_PHOTOS.forEach((p) => expect(() => galeriaPhotoSchema.parse(p)).not.toThrow());
    MEDIOS_ITEMS.forEach((m) => expect(() => medioItemSchema.parse(m)).not.toThrow());
  });

  it('valida formulario Hablemos con doble consentimiento obligatorio (Ley 29733)', () => {
    const valid = contactoSchema.safeParse({
      fullName: 'Lucía Mendoza Ramos',
      email: 'lucia@lapunta.pe',
      phone: '987654321',
      acceptTerms: true,
      acceptPrivacy: true,
      website: ''
    });
    expect(valid.success).toBe(true);

    const missingConsent = contactoSchema.safeParse({
      fullName: 'Lucía Mendoza Ramos',
      email: 'lucia@lapunta.pe',
      phone: '987654321',
      acceptTerms: true,
      acceptPrivacy: false
    });
    expect(missingConsent.success).toBe(false);
  });

  it('valida utilidades puras compartidas (readingTime, teléfono peruano y anonimización PII)', () => {
    expect(calculateReadingTime('Texto breve de prueba sobre La Punta')).toBe(1);
    expect(isValidPeruvianPhone('999888777')).toBe(true);
    expect(isValidPeruvianPhone('12345')).toBe(false);
    expect(maskSensitiveData('DNI 74909613')).toBe('DNI 74****13');
  });
});
