import { z } from 'zod';

const PERU_PHONE_REGEX = /^9\d{8}$/;

export const contactoSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, 'Ingresa tus nombres y apellidos completos.')
    .max(120, 'El nombre no puede superar los 120 caracteres.'),
  email: z
    .string()
    .trim()
    .email('Ingresa un correo electrónico válido.')
    .max(120, 'El correo no puede superar los 120 caracteres.'),
  phone: z
    .string()
    .trim()
    .transform((val) => val.replace(/\s+/g, ''))
    .refine((val) => PERU_PHONE_REGEX.test(val), {
      message: 'Ingresa un celular peruano válido de 9 dígitos que inicie con 9.'
    }),
  acceptTerms: z.literal(true, {
    errorMap: () => ({ message: 'Debes aceptar los Términos y Condiciones del Servicio.' })
  }),
  acceptPrivacy: z.literal(true, {
    errorMap: () => ({ message: 'Debes autorizar el uso de tus datos conforme a la Política de Privacidad.' })
  }),
  website: z.string().max(0).optional()
});
