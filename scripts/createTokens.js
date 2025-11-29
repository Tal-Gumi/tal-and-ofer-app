// scripts/createTokens.js
import { createClient } from "@supabase/supabase-js";
import crypto from "crypto";

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

function genToken(len = 8) {
  return crypto.randomBytes(len).toString("base64url").slice(0, 12);
}

async function main() {
  const tokens = [];
  for (let i = 0; i < 20; i++) {
    tokens.push({ token: genToken(9) });
  }
  const { data, error } = await supabase.from("invitations").insert(tokens).select();
  if (error) {
    console.error("error:", error);
    process.exit(1);
  }
  console.log("Inserted tokens:", data.map(d => d.token));
  process.exit(0);
}

main();
