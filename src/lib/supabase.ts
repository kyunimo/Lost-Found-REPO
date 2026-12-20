import { createClient } from "@supabase/supabase-js";

export const isEmailVerificationCallback = (() => {
  const query = new URLSearchParams(window.location.search);
  const hash = new URLSearchParams(window.location.hash.slice(1));
  const type = query.get("type") ?? hash.get("type");
  const emailLinkError = query.get("error_code") === "otp_expired" ||
    query.get("error_description")?.toLowerCase().includes("email link");
  return (
    ((type === "email" || type === "signup") && (query.has("token_hash") || query.has("code") || query.has("error") || hash.has("access_token") || hash.has("error"))) ||
    Boolean(emailLinkError) ||
    (query.has("code") && !type)
  );
})();

const verificationQuery = new URLSearchParams(window.location.search);
const verificationHash = new URLSearchParams(window.location.hash.slice(1));
export const hasEmailVerificationError = verificationQuery.has("error") ||
  verificationQuery.get("error_code") === "otp_expired" ||
  verificationQuery.get("error_description")?.toLowerCase().includes("email link") ||
  verificationHash.has("error");

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);
