// app/api/invite/route.js
import { supabaseAdmin } from "../../../lib/supabaseServer";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const token = searchParams.get("token");
    if (!token) return new Response(JSON.stringify({ error: "missing token" }), { status: 400 });

    const { data, error } = await supabaseAdmin
      .from("invitations")
      .select("*")
      .eq("token", token)
      .single();

    if (error && error.code === "PGRST116") { // not found
      return new Response(JSON.stringify({ found: false }), { status: 200 });
    }
    if (error) throw error;

    return new Response(JSON.stringify({ found: true, invitation: data }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
