require("dotenv").config();

const requiredEnvVars = {
  PORT: process.env.PORT,
  MONGO_URI: process.env.MONGO_URI,
  JWT_SECRET: process.env.JWT_SECRET,
  CLOUD_NAME:process.env.CLOUD_NAME,
  API_KEY:process.env.API_KEY,
  API_SECRET:process.env.API_SECRET,
  EMAIL_USER:process.env.EMAIL_USER,
  EMAIL_PASSWORD:process.env.EMAIL_PASSWORD,
  GOOGLE_CLIENT_ID:process.env.GOOGLE_CLIENT_ID,
  BASE_URL:process.env.BASE_URL
};

for (const [key, value] of Object.entries(requiredEnvVars)) {
  if (!value) {
    console.error(`❌ ${key} is not defined in .env file`);
    process.exit(1);
  }
}

module.exports = {
  PORT: process.env.PORT,
  MONGO_URI: process.env.MONGO_URI,
  JWT_SECRET: process.env.JWT_SECRET,
  CLOUD_NAME:process.env.CLOUD_NAME,
  API_KEY:process.env.API_KEY,
  API_SECRET:process.env.API_SECRET,
  EMAIL_USER:process.env.EMAIL_USER,
  EMAIL_PASSWORD:process.env.EMAIL_PASSWORD,
  GOOGLE_CLIENT_ID:process.env.GOOGLE_CLIENT_ID,
  BASE_URL:process.env.BASE_URL

};