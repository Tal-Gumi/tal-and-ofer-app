import Link from "next/link";

export default function InviteCard() {
  return (
    <div style={{
      maxWidth: "480px",
      margin: "auto",
      padding: "30px",
      borderRadius: "18px",
      background: "#fff",
      boxShadow: "0 0 20px rgba(0,0,0,0.08)",
      textAlign: "center"
    }}>
      <h1 style={{ fontSize: "32px", marginBottom: "10px" }}>טל & עופר</h1>
      <p style={{ fontSize: "20px", marginBottom: "5px" }}>31 במרץ 2026</p>
      <p style={{ color: "#777", marginBottom: "30px" }}>
        אנחנו מתרגשים ומזמינים אתכם להיות חלק מהיום המיוחד שלנו 💛
      </p>

      <Link href="/rsvp">
        <button style={{
          width: "100%",
          padding: "14px",
          background: "#222",
          color: "white",
          border: "none",
          borderRadius: "10px",
          fontSize: "18px",
          cursor: "pointer"
        }}>
          לאישור הגעה
        </button>
      </Link>
    </div>
  );
}
