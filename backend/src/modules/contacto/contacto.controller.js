import { parseRegistrarContactoInput } from './dtos/RegistrarContactoInput.dto.js';
import { ContactoRepository } from './adapters/contacto.repository.js';
import { RegistrarContactoUseCase } from './use-cases/RegistrarContacto.usecase.js';

const contactoRepository = new ContactoRepository();
const registrarContactoUseCase = new RegistrarContactoUseCase({ contactoRepository });

export async function registrarContacto(req, res) {
  try {
    const dto = parseRegistrarContactoInput(req.body);
    const result = await registrarContactoUseCase.execute(dto, {
      ip: req.ip,
      userAgent: req.get('user-agent')
    });
    return res.status(201).json({ ok: true, data: result });
  } catch (err) {
    const message = err?.errors?.[0]?.message || err.message || 'No se pudo procesar tu registro.';
    return res.status(400).json({ ok: false, message });
  }
}
