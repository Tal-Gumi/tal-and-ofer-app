"use client";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

export default function RsvpForm() {
  const params = useSearchParams();
  const token = params.get("token") ?? "";

  const [name, setName] = useState("");
  const [coming, setComing] = useState("yes");
  const [guests, setGuests] = useState(1);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // אפשר לקרוא ל־/api/invite?token= לטעון נתונים קודמים
    async function load() {
      if (!token) return;
      const res = await fetch(`/api/invite?token=${token}`);
      const json = await res.json();
      if (json.found && json.invitation) {
        const inv = json.invitation;
        setName(inv.invitee_name ?? "");
        if (inv.coming === true) setComing("yes");
        else if (inv.coming === false) setComing("no");
        setGuests(inv.guests || 1);
        setNotes(inv.notes || "");
      }
    }
    load();
  }, [token]);

  async function submitForm() {
    setLoading(true);
    const payload = {
      token,
      name,
      coming: coming === "yes",
      guests: Number(guests),
      notes
    };
    const res = await fetch("/api/rsvp", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload)
    });
    const json = await res.json();
    setLoading(false);
    if (json.success) {
      window.location.href = "/success";
    } else {
      alert("שגיאה: " + (json.error || "unknown"));
    }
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
