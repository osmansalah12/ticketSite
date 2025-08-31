	import { useState } from "react";

const API = import.meta.env.VITE_API_BASE; // from .env

export default function App() {
  const [ticketId, setTicketId] = useState("CONCERT123");
  const [seatId, setSeatId] = useState("A20");
  const [userId, setUserId] = useState("user42");
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);

  async function call(path, payload) {
    setBusy(true); setResult(null);
    try {
      const res = await fetch(`${API}${path}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      setResult({ ok: res.ok, status: res.status, data });
    } catch (e) {
      setResult({ ok: false, status: 0, data: { message: String(e) } });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div style={{ maxWidth: 560, margin: "40px auto", fontFamily: "system-ui" }}>
      <h1>Ticket Demo</h1>

      <label>Ticket ID</label>
      <input value={ticketId} onChange={e=>setTicketId(e.target.value)} style={{width:"100%",padding:8,marginBottom:8}}/>

      <label>Seat ID</label>
      <input value={seatId} onChange={e=>setSeatId(e.target.value)} style={{width:"100%",padding:8,marginBottom:8}}/>

      <label>User ID</label>
      <input value={userId} onChange={e=>setUserId(e.target.value)} style={{width:"100%",padding:8,marginBottom:16}}/>

      <div style={{display:"flex", gap:8, flexWrap:"wrap"}}>
        <button disabled={busy} onClick={()=>call("/reserve",{ticket_id:ticketId, seat_id:seatId, user_id:userId})}>
          Reserve (5 min)
        </button>
        <button disabled={busy} onClick={()=>call("/purchase",{ticket_id:ticketId, seat_id:seatId, user_id:userId})}>
          Purchase
        </button>
        <button disabled={busy} onClick={()=>call("/cancel",{ticket_id:ticketId, seat_id:seatId, user_id:userId})}>
          Cancel hold
        </button>
      </div>

      <pre style={{background:"#111",color:"#0f0",padding:12,marginTop:16,whiteSpace:"pre-wrap"}}>
        {result ? JSON.stringify(result, null, 2) : "→ results will show here"}
      </pre>
    </div>
  );
}

