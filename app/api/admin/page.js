// app/admin/page.js
import React from "react";

async function fetchInvitations() {
  const secret = process.env.ADMIN_SECRET;
  const res = await fetch(`${process.env.NEXT_PUBLIC_VERCEL_URL ? process.env.NEXT_PUBLIC_VERCEL_URL : ""}/api/admin/list?secret=${secret}`, {
    // חשוב: קריאה מהשרת לשרת. אם מפתחות לא מאפשרים, אפשר להריץ ישירות supabaseAdmin כאן.
    cache: "no-store"
  });
  if (!res.ok) {
    return { error: true, message: await res.text() };
  }
  const json = await res.json();
  return json;
}

export default async function AdminPage() {
  const json = await fetchInvitations();
  if (json.error) {
    return <div>שגיאה: {json.message || JSON.stringify(json)}</div>;
  }
  const rows = json.data ?? [];
  const totalConfirmed = rows.filter(r => r.coming).reduce((s, r) => s + (r.guests || 0), 0);

  return (
    <main style={{ padding: 40 }}>
      <h1>Dashboard — רשימת אורחים</h1>
      <p>מספר מאשרים (סה"כ מוזמנים שמגיעים): {totalConfirmed}</p>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Token</th><th>שם</th><th>מגיע?</th><th>אורחים</th><th>notes</th><th>confirmed_at</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.id}>
              <td style={{ padding: 8 }}>{r.token}</td>
              <td style={{ padding: 8 }}>{r.invitee_name ?? "-"}</td>
              <td style={{ padding: 8 }}>{r.coming === true ? "כן" : (r.coming === false ? "לא" : "-")}</td>
              <td style={{ padding: 8 }}>{r.guests}</td>
              <td style={{ padding: 8 }}>{r.notes}</td>
              <td style={{ padding: 8 }}>{r.confirmed_at ? new Date(r.confirmed_at).toLocaleString("he-IL") : "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
