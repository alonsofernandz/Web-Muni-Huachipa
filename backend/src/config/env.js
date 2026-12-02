import dotenv from 'dotenv'

dotenv.config()

export const env = {
  port: process.env.PORT || 4000,
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  identityApiBaseUrl: process.env.IDENTITY_API_BASE_URL || 'https://api.decolecta.com/v1',
  identityApiToken: process.env.IDENTITY_API_TOKEN || '',
}