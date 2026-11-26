import { useState } from 'react';
import { contactoSchema } from '@ramon-lapunta/shared';
import { postContacto } from '../../core/api/apiClient.js';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  acceptTerms: false,
  acceptPrivacy: false,
  website: ''
};

export function useHablemos() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (event) => {
    const { name, type, value, checked } = event.target;
    setError('');
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;
    setError('');
    setSuccess('');

    const parsed = contactoSchema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || 'Verifica los datos ingresados.');
      return;
    }

    setLoading(true);
    try {
      const response = await postContacto(parsed.data);
      setSuccess(response?.data?.message || '¡Registro completado con éxito!');
      setForm(INITIAL_FORM);
    } catch (err) {
      setError(err.message || 'No pudimos registrar tus datos en este momento.');
    } finally {
      setLoading(false);
    }
  };

  return { form, loading, error, success, handleChange, handleSubmit };
}
