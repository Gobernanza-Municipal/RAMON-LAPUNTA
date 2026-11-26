import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { appendJsonAtomically } from '../../../core/storage/atomicJsonStore.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '../../../../data');
const CONTACTS_FILE = path.join(DATA_DIR, 'contactos.json');
const AUDIT_FILE = path.join(DATA_DIR, 'legal_consent_audit.json');

export class ContactoRepository {
  async saveContact(record) {
    return appendJsonAtomically(CONTACTS_FILE, record);
  }

  async saveConsentAudit(auditRecord) {
    return appendJsonAtomically(AUDIT_FILE, auditRecord);
  }
}
