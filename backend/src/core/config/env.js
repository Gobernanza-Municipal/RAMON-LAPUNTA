export const ENV = {
  PORT: Number(process.env.PORT || 4000),
  NODE_ENV: process.env.NODE_ENV || 'development',
  CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:5173',
  TERMS_VERSION: process.env.TERMS_VERSION || '2026.1',
  PRIVACY_POLICY_VERSION: process.env.PRIVACY_POLICY_VERSION || '2026.1'
};
