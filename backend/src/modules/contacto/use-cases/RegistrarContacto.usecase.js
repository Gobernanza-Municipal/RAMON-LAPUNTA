import crypto from 'node:crypto';
import { maskEmail } from '@ramon-lapunta/shared';
import { ENV } from '../../../core/config/env.js';

const recentEmailsCache = new Set();

export class RegistrarContactoUseCase {
  constructor({ contactoRepository }) {
    this.contactoRepository = contactoRepository;
  }

  async execute(dto, metadata) {
    const publicId = crypto.randomUUID();
    const now = new Date().toISOString();
    const dedupeKey = `${dto.email}:${dto.phone}`;

    if (recentEmailsCache.has(dedupeKey)) {
      return { publicId, alreadyRegistered: true, message: 'Tus datos ya fueron registrados recientemente.' };
    }

    await this.contactoRepository.saveContact({
      id: publicId,
      fullName: dto.fullName,
      email: dto.email,
      phone: dto.phone,
      createdAt: now
    });

    await this.contactoRepository.saveConsentAudit({
      auditId: `audit_${crypto.randomUUID()}`,
      contactId: publicId,
      emailMasked: maskEmail(dto.email),
      ipAddress: metadata.ip || 'unknown',
      userAgent: metadata.userAgent || 'unknown',
      termsVersion: ENV.TERMS_VERSION,
      privacyPolicyVersion: ENV.PRIVACY_POLICY_VERSION,
      method: 'explicit_double_checkbox_consent',
      acceptedAt: now
    });

    recentEmailsCache.add(dedupeKey);
    return { publicId, alreadyRegistered: false, message: '¡Gracias por registrarte! Seguiremos en contacto cerca de ti.' };
  }
}
