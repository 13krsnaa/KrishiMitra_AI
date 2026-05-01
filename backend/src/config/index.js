require('dotenv').config();

// Helper to strip surrounding quotes (if any) from env values
const stripQuotes = (v) => {
  if (!v || typeof v !== 'string') return v;
  return v.replace(/^\s*"(.*)"\s*$/, '$1').replace(/^\s*'(.*)'\s*$/, '$1');
};

const geminiKeyRaw = stripQuotes(process.env.GEMINI_API_KEY);
const geminiKeyPresent = !!geminiKeyRaw && geminiKeyRaw !== 'your_gemini_api_key_here';

if (geminiKeyPresent) {
  const masked = geminiKeyRaw.length > 8 ? `${geminiKeyRaw.slice(0,4)}...${geminiKeyRaw.slice(-4)}` : '****';
  console.log(`🔐 GEMINI_API_KEY present: ${masked}`);
} else {
  console.log('⚠️ GEMINI_API_KEY not set or using placeholder. AI features will be disabled.');
}

module.exports = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  jwt: {
    secret: process.env.JWT_SECRET || 'fallback-secret-key',
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  },
  govApi: {
    apiKey: process.env.GOV_API_KEY,
    resourceId: process.env.GOV_RESOURCE_ID,
    baseUrl: process.env.GOV_API_BASE_URL || 'https://api.data.gov.in',
  },
  agroApi: {
    apiKey: process.env.AGRO_API_KEY,
    baseUrl: process.env.AGRO_API_BASE_URL || 'https://api.agromonitoring.com/agro/1.0',
  },
  gemini: {
    apiKey: geminiKeyRaw,
  },
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    apiSecret: process.env.CLOUDINARY_API_SECRET,
    folder: process.env.CLOUDINARY_FOLDER || 'krishi-fare',
  },
  admin: {
    email: process.env.ADMIN_EMAIL || 'admin@krishifare.com',
    password: process.env.ADMIN_PASSWORD || 'Admin@123',
  },
  bidding: {
    defaultDuration: parseInt(process.env.DEFAULT_BIDDING_DURATION) || 24,
  },
};
