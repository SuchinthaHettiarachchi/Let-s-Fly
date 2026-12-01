const dotenv = require('dotenv');
dotenv.config();

const config = {
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '15m',
  frontendUrls: (process.env.FRONTEND_URL || 'http://localhost:3000')
  .split(',')
  .map(url => url.trim()),
  cookieDomain: process.env.COOKIE_DOMAIN || undefined,
  r2: {
    accountId: process.env.R2_ACCOUNT_ID || '',
    accessKeyId: process.env.R2_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY || '',
    bucket: process.env.R2_BUCKET || '',
    s3Api: (process.env.S3_API || '').replace(/\/+$/, ''),
    publicUrl: (process.env.R2_PUBLIC_URL || '').replace(/\/+$/, ''),
    storageLimitBytes: Number(process.env.R2_STORAGE_LIMIT_GB || process.env.R2_STORAGE_QUOTA_GB || 10) * 1024 * 1024 * 1024,
    quotaBytes: Number(process.env.R2_STORAGE_LIMIT_GB || process.env.R2_STORAGE_QUOTA_GB || 10) * 1024 * 1024 * 1024,
  },
};

module.exports = config;