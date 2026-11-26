import { GetPortalDataUseCase } from './use-cases/GetPortalData.usecase.js';

const getPortalDataUseCase = new GetPortalDataUseCase();

export function getPortalData(_req, res) {
  const data = getPortalDataUseCase.execute();
  res.set('Cache-Control', 'public, max-age=300');
  return res.status(200).json({ ok: true, data });
}
