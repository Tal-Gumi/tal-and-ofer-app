// app/api/rsvp/route.js
import { supabaseAdmin } from "../../../lib/supabaseServer";

export async function POST(req) {
  try {
    const body = await req.json();
    const { token, name, email, phone, coming, guests, notes } = body;
    if (!token) return new Response(JSON.stringify({ error: "missing token" }), { status: 400 });

    // עדכון הרשומה בטבלה לפי token
    const { data, error } = await supabaseAdmin
      .from("invitations")
      .update({
        invitee_name: name || null,
        email: email || null,
        phone: phone || null,
        coming: coming === true,
        guests: coming === true ? (guests || 1) : 0,
        notes: notes || null,
        confirmed_at: new Date().toISOString()
      })
      .eq("token", token)
      .select()
      .single();

    if (error) throw error;

    return new Response(JSON.stringify({ success: true, invitation: data }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
