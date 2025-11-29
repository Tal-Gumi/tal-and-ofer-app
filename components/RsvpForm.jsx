"use client";

import { useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function RsvpForm() {
  const [name, setName] = useState("");
  const [guests, setGuests] = useState(1);
  const [coming, setComing] = useState("yes");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  async function submitForm() {
    setLoading(true);

    const { error } = await supabase.from("invitations").insert([
      {
        name,
        guests: coming === "yes" ? guests : 0,
        coming,
        notes
      }
    ]);

    setLoading(false);

    if (!error) router.push("/success");
    else alert("שגיאה בשליחה");
  }

  return (
    <div style={{
      maxWidth: "500px",
      margin: "auto",
      background: "#fff",
      padding: "25px",
      borderRadius: "16px",
      boxShadow: "0 0 12px rgba(0,0,0,0.1)"
    }}>
      <h2>אישור הגעה</h2>

      <label>שם מלא</label>
      <input value={name} onChange={e => setName(e.target.value)} />

      <label>האם אתם מגיעים?</label>
      <select value={coming} onChange={e => setComing(e.target.value)}>
        <option value="yes">מגיעים</option>
        <option value="no">לא מגיעים</option>
      </select>

      {coming === "yes" && (
        <>
          <label>כמה מגיעים?</label>
          <input type="number" min={1} value={guests}
            onChange={e => setGuests(e.target.value)} />
        </>
      )}

      <label>הערות</label>
      <textarea value={notes} onChange={e => setNotes(e.target.value)} />

      <button onClick={submitForm} disabled={loading}>
        {loading ? "שולח..." : "שליחה"}
      </button>
    </div>
  );
}
