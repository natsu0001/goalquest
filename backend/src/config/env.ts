
import "dotenv/config";

const requiredEnv = [
  "SUPABASE_URL",
  "SUPABASE_SECRET_KEY",
] as const;

for (const key of requiredEnv) {
  if (!process.env[key]) {
    throw new Error(`Missing environment variable: ${key}`);
  }
}

export const env = {
  supabaseUrl: process.env.SUPABASE_URL!,
  supabasePublishableKey: process.env.SUPABASE_PUBLISHABLE_KEY!,
  supabaseSecretKey: process.env.SUPABASE_SECRET_KEY!,
  port: Number(process.env.PORT) || 5000,
};
