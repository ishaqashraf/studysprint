// Stops the build if a client component ever imports this file,
// so the secret key cannot reach the browser.
import "server-only";
import { createClient } from "@supabase/supabase-js";

export function getSupabase() {
  const url = process.env.SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;

  if (!url || !secretKey) {
    throw new Error(
      "SUPABASE_URL and SUPABASE_SECRET_KEY must be set in .env.local",
    );
  }

  return createClient(url, secretKey, { auth: { persistSession: false } });
}
